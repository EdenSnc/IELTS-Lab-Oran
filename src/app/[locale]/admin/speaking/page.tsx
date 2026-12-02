import ExaminerDashboard from '@/components/speaking/ExaminerDashboard';
import { requireStaffPageAal2 } from '@/lib/auth/staff-page';
import { CANONICAL_ORIGIN } from '@/lib/seo';

export const metadata = { metadataBase: new URL(CANONICAL_ORIGIN), title: 'Speaking | IELTS Lab Oran', robots: { index: false, follow: false } };

export default async function AdminSpeakingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await requireStaffPageAal2(['ADMIN'], `/${locale}/admin/speaking`);
  return <ExaminerDashboard embedded />;
}
