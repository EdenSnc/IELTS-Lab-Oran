'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { COHORT_ARTICLE_PATH } from '@/lib/cohort-launch';

const FloatingWidget = dynamic(() => import('./FloatingWidget'), { ssr: false });

export default function FloatingWidgetClient({ isFull }: { isFull: boolean }) {
  const pathname = usePathname();
  if (/\/mock-test\/?$/u.test(pathname)) return null;
  if (pathname.replace(/^\/(?:en|fr|ar)(?=\/|$)/u, '') === COHORT_ARTICLE_PATH) return null;
  if (/\/(?:auth|account|admin)(?:\/|$)/u.test(pathname)) return null;
  return <FloatingWidget isFull={isFull} />;
}
