import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CANONICAL_ORIGIN } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  robots: { index: false, follow: false },
};
export default function StaffOperationsPage() {
  redirect('/en/admin/operations');
}
