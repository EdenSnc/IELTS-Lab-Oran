import Link from 'next/link';
import { z } from 'zod';
import CohortScheduleAdmin from '@/components/admin/CohortScheduleAdmin';
import { formatCohortBlock } from '@/lib/leads/cohort-time-blocks';
import { codeSchema } from '@/lib/acquisition/validation';
import { requireStaffPageAal2 } from '@/lib/auth/staff-page';
import { storedApplicationSchema } from '@/lib/leads/application';
import ApplicationsInbox, { type InboxItem } from '@/components/admin/ApplicationsInbox';
import { founderDetailsSchema } from '@/lib/admin/application-record';
import prisma from '@/lib/prisma';
import { CANONICAL_ORIGIN } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = { metadataBase: new URL(CANONICAL_ORIGIN), title: 'Applications | IELTS Lab Oran', robots: { index: false, follow: false } };

const pageSize = 25;
const purposeLabels = { higher_education: 'Higher education', immigration: 'Immigration', career: 'Work', other: 'Other' };
const received = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Algiers' });

function readApplication(message: string) {
  try {
    const parsed = storedApplicationSchema.safeParse(JSON.parse(message));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export default async function ApplicationsPage({ params, searchParams }: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ placement?: string; page?: string; view?: string; id?: string; format?: string }>;
}) {
  const { locale } = await params;
  const base = `/${locale}/admin/applications`;
  await requireStaffPageAal2(['ADMIN'], base);
  const query = await searchParams;
  const id = z.uuid().safeParse(query.id).data;
  const code = codeSchema.safeParse(query.placement).data;
  const page = /^\d{1,4}$/.test(query.page ?? '') ? Math.max(1, Number(query.page)) : 1;
  const archived = query.view === 'archived';
  const privateOnly = query.format === 'private';
  const where = id ? { id } : {
    archivedAt: archived ? { not: null } : null,
    AND: [
      ...(code ? [{ message: { contains: `"utmContent":"${code}"` } }] : []),
      ...(privateOnly ? [{ message: { contains: '"format":"private"' } }] : []),
    ],
  };
  const [rows, placements, blocks] = await Promise.all([
    prisma.inquiry.findMany({
      where, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], skip: id ? 0 : (page - 1) * pageSize, take: pageSize + 1,
      select: { id: true, message: true, createdAt: true, archivedAt: true, founderDetails: true, prospect: { select: { name: true, email: true, phone: true } } },
    }),
    prisma.acquisitionPlacement.findMany({ select: { code: true, label: true } }),
    id || archived || privateOnly ? [] : prisma.cohortTimeBlock.findMany({
      where: { supersededAt: null },
      orderBy: [{ published: 'desc' }, { createdAt: 'desc' }],
      select: { id: true, days: true, startMinutes: true, endMinutes: true, published: true },
    }),
  ]);
  const labelByCode = new Map(placements.map((placement) => [placement.code, placement.label]));
  const inbox: InboxItem[] = rows.slice(0, pageSize).map(({ id, message, createdAt, archivedAt, founderDetails, prospect }) => {
    const applicant = readApplication(message);
    const details = founderDetailsSchema.safeParse(founderDetails);
    const override = details.success ? details.data : null;
    const attribution = applicant?.attribution.utmContent;
    const short = applicant?.schemaVersion === 5 ? applicant : null;
    const detailed = applicant?.schemaVersion !== 5 ? applicant : null;
    const isPrivate = applicant?.format === 'private';
    const facts = detailed ? [
      { label: 'Goal', value: `${purposeLabels[detailed.purpose]} · ${detailed.targetCountry} · Band ${detailed.targetBand}` },
      { label: 'English level', value: detailed.englishLevel },
    ] : [];
    const exam = detailed?.bookedExamDate ?? detailed?.targetExamDate;
    if (exam) facts.push({ label: detailed?.bookedExam ? 'Booked exam date' : 'Target exam date', value: exam });
    if (detailed?.recentScore) facts.push({ label: 'Previous IELTS band', value: detailed.recentScore });
    if (detailed) {
      facts.push({ label: 'Priority skills', value: detailed.challengingModules.join(', ') });
      facts.push({ label: 'Found us via', value: detailed.discoverySource.replaceAll('_', ' ') });
    }
    if (applicant?.scheduledBlock) {
      const slot = formatCohortBlock(applicant.scheduledBlock, 'en');
      facts.push({ label: 'Selected class time (Oran)', value: `${slot.days} · ${slot.time}` });
    } else if (detailed?.schemaVersion === 4 && !isPrivate) facts.push({ label: 'Class time', value: 'Awaiting timetable' });
    if (applicant?.format) facts.unshift({ label: 'Request type', value: isPrivate ? 'Private lesson' : 'Group classes' });
    if (short) {
      if (short.skillFocus) facts.push({ label: 'Skill focus', value: short.skillFocus });
      if (short.examDate) facts.push({ label: 'Exam date', value: short.examDate });
      if (!isPrivate && !short.scheduledBlock) facts.push({ label: 'Class time', value: 'To be agreed' });
    }
    if (isPrivate) {
      facts.push({ label: 'Private lesson stage', value: override?.privateLesson?.stage ?? 'Received' });
      if (override?.privateLesson?.confirmedTime) facts.push({ label: 'Confirmed time (Oran)', value: override.privateLesson.confirmedTime.replace('T', ' · ') });
    }
    if (detailed?.universityAdmission != null) facts.push({ label: 'University admission', value: detailed.universityAdmission ? 'Yes' : 'No' });
    return {
      id, privateLesson: isPrivate, received: received.format(createdAt), archived: Boolean(archivedAt),
      poster: attribution ? labelByCode.get(attribution) : undefined,
      notes: detailed?.urgencyAndObstacles ?? (message.startsWith('{') ? undefined : message),
      facts,
      override,
      details: override ?? { name: prospect.name ?? '', phone: prospect.phone, email: prospect.email, notes: '', availability: detailed?.availability ?? null },
    };
  });
  const link = (options: { page?: number; archived?: boolean; code?: string; privateOnly?: boolean }) => {
    const query = new URLSearchParams({
      ...(options.code ? { placement: options.code } : {}),
      ...(options.archived ? { view: 'archived' } : {}),
      ...(options.page ? { page: String(options.page) } : {}),
      ...((options.privateOnly ?? privateOnly) ? { format: 'private' } : {}),
    });
    return query.size ? `${base}?${query}` : base;
  };
  return (
    <div className="max-w-5xl space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight">Applications</h1>
        <nav aria-label="Application status" className="inline-flex rounded-full bg-white p-1 ring-1 ring-gray-200">
          {([false, true] as const).map((view) => (
            <Link key={String(view)} aria-current={archived === view ? 'page' : undefined} href={link({ archived: view, code })}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold ${archived === view ? 'bg-charcoal text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
              {view ? 'Trash' : 'Current'}
            </Link>
          ))}
        </nav>
      </header>
      {!id && (
        <nav aria-label="Lesson type" className="flex gap-4 text-sm font-semibold text-crimson">
          <Link href={link({ archived, code, privateOnly: false })} aria-current={!privateOnly ? 'page' : undefined} className="inline-flex min-h-11 items-center underline">All applications</Link>
          <Link href={link({ archived, code, privateOnly: true })} aria-current={privateOnly ? 'page' : undefined} className="inline-flex min-h-11 items-center underline">Private lessons</Link>
        </nav>
      )}
      {!id && !archived && !privateOnly && <CohortScheduleAdmin blocks={blocks} />}
      {code && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm">
          <span>Poster <strong>{labelByCode.get(code) ?? code}</strong></span>
          <Link href={link({ archived })} className="inline-flex min-h-11 items-center font-semibold text-crimson underline">Clear filter</Link>
        </div>
      )}
      {id && <Link href={base} className="inline-flex min-h-11 items-center text-sm font-semibold text-crimson underline">All applications</Link>}
      <ApplicationsInbox rows={inbox} archived={id ? Boolean(inbox[0]?.archived) : archived} expandedId={id} />
      {!id && (page > 1 || rows.length > pageSize) && (
        <nav className="flex flex-wrap gap-4 text-sm font-semibold text-crimson" aria-label="Application pages">
          {page > 1 && <Link className="inline-flex min-h-11 items-center underline" href={link({page:page-1, archived, code})}>Previous page</Link>}
          {rows.length > pageSize && <Link className="inline-flex min-h-11 items-center underline" href={link({page:page+1, archived, code})}>Next page</Link>}
        </nav>
      )}
    </div>
  );
}
