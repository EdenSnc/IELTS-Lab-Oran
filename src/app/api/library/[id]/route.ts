import { open, realpath } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { fetchPrivateAsset } from '@/lib/content/private-asset-storage';
import manifest from '@/lib/library/storage-manifest.json';
import { BOOK_STORAGE_BUCKET, bookLibraryAvailable, books, localBookRoot } from '@/lib/library/catalog';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
const headers = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex',
  'X-Content-Type-Options': 'nosniff',
  Vary: 'Cookie',
};

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const root = localBookRoot();
  const { id } = await params;
  const book = books.find((entry) => entry.id === id);
  if (!bookLibraryAvailable() || !book) return new Response(null, { status: 404, headers });

  if (!book.isPublic) {
    const client = await createSupabaseServerClient();
    const { data: { user }, error } = await client.auth.getUser();
    if (error || !user) return new Response(null, { status: 401, headers });
  }

  const downloadHeaders = {
    ...headers,
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'attachment; filename="' + book.title.replaceAll(' ', '-') + '.pdf"',
  };
  if (!root) {
    const entry = manifest[book.id as keyof typeof manifest];
    if (!entry) return new Response(null, { status: 404, headers });
    try {
      const first = await fetchPrivateAsset(entry.parts[0].key, null, BOOK_STORAGE_BUCKET);
      const stream = Readable.from(remoteDownload(entry.parts, first));
      return new Response(Readable.toWeb(stream) as ReadableStream<Uint8Array>, {
        headers: { ...downloadHeaders, 'Content-Length': String(entry.bytes) },
      });
    } catch {
      return new Response(null, { status: 503, headers });
    }
  }

  try {
    const directory = await realpath(root);
    const target = await realpath(path.join(directory, book.relativePath));
    const relative = path.relative(directory, target);
    if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
      return new Response(null, { status: 404, headers });
    }
    const file = await open(target, 'r');
    try {
      const details = await file.stat();
      const signature = Buffer.alloc(5);
      const { bytesRead } = await file.read(signature, 0, signature.length, 0);
      if (!details.isFile() || bytesRead !== 5 || signature.toString('ascii') !== '%PDF-') {
        await file.close();
        return new Response(null, { status: 404, headers });
      }

      return new Response(Readable.toWeb(file.createReadStream({ start: 0 })) as ReadableStream<Uint8Array>, {
        headers: {
          ...headers,
          'Content-Type': 'application/pdf',
          'Content-Length': String(details.size),
          'Content-Disposition': 'attachment; filename="' + book.title.replaceAll(' ', '-') + '.pdf"',
        },
      });
    } catch (error) {
      await file.close();
      throw error;
    }
  } catch {
    return new Response(null, { status: 404, headers });
  }
}


async function* remoteDownload(parts: readonly { key: string; bytes: number }[], first: Response) {
  for (const [index, part] of parts.entries()) {
    const response = index === 0 ? first : await fetchPrivateAsset(part.key, null, BOOK_STORAGE_BUCKET);
    const reader = response.body?.getReader();
    if (!reader) throw new Error('Missing book data');
    try {
      let bytes = 0;
      for (;;) {
        const result = await reader.read();
        if (result.done) break;
        bytes += result.value.byteLength;
        if (bytes > part.bytes) throw new Error('Unexpected book part length');
        yield result.value;
      }
      if (bytes !== part.bytes) throw new Error('Incomplete book part');
    } finally {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
  }
}
