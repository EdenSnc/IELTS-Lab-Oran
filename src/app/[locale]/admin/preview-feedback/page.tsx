import prisma from '@/lib/prisma';
import { requireStaffPageAal2 } from '@/lib/auth/staff-page';
import { CANONICAL_ORIGIN } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: 'Mock preview feedback | IELTS Lab Oran',
  robots: { index: false, follow: false },
};

export default async function PreviewFeedbackInbox({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await requireStaffPageAal2(['ADMIN'], `/${locale}/admin/preview-feedback`);
  const reports = await prisma.previewFeedback.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    select: { id: true, createdAt: true, category: true, section: true, question: true, description: true, contact: true },
  });
  return (
    <section className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-semibold">Mock preview feedback</h1>
      {!reports.length && <p className="mt-4">No reports yet.</p>}
      <ul className="mt-6 grid gap-3">
        {reports.map((report) => (
          <li key={report.id} className="break-words rounded-xl border border-black/15 p-4">
            <p className="font-semibold">{report.category} {report.section} {report.question}</p>
            <time className="text-sm text-gray-700" dateTime={report.createdAt.toISOString()}>{report.createdAt.toISOString()}</time>
            <p className="mt-2 whitespace-pre-wrap">{report.description}</p>
            {report.contact && <p className="mt-2 text-sm">{report.contact}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
