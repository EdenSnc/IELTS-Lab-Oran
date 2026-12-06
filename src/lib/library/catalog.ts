import 'server-only';
import path from 'node:path';
import { PUBLIC_BOOK_ID } from './paths';

const groups = {
  academic: { name: 'Academic', folder: '01_academic_books_11_to_20', first: 11, last: 20 },
  general: { name: 'General Training', folder: '02_general_training_books_11_to_19', first: 11, last: 19 },
} as const;

export const books = Object.entries(groups).flatMap(([group, { name, folder, first, last }]) =>
  Array.from({ length: last - first + 1 }, (_, index) => {
    const edition = first + index;
    const id = 'cambridge-' + edition + '-' + group;
    const filename = 'Cambridge_IELTS_' + edition + '_' + name.replace(' ', '_') + '.pdf';
    return {
      id,
      group,
      title: 'Cambridge IELTS ' + edition + ' ' + name,
      relativePath: path.join(folder, filename),
      isPublic: id === PUBLIC_BOOK_ID,
    };
  }),
);

export function localBookRoot() {
  const root = process.env.IELTS_BOOK_LIBRARY_ROOT;
  return process.env.IELTSLAB_LOCAL_PREVIEW === '1' && root && path.isAbsolute(root) ? root : null;
}


export const BOOK_STORAGE_BUCKET = 'ielts-book-library-v1';

export function bookLibraryAvailable() {
  return Boolean(localBookRoot() || (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY));
}
