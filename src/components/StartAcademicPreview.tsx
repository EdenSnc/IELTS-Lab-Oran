'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { landing } from '@/lib/landing-copy';
import type { Locale } from '@/lib/seo';

export default function StartAcademicPreview({ locale }: { locale: Locale }) {
  const t = landing[locale];
  const router = useRouter();
  const opening = useRef(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function start() {
    if (opening.current) return;
    opening.current = true;
    setBusy(true);
    setFailed(false);
    try {
      const response = await fetch('/api/academic-preview', { method: 'POST' });
      const result = await response.json();
      if (['ONBOARDING_INCOMPLETE', 'POLICY_ACCEPTANCE_REQUIRED'].includes(result.error)) {
        router.push(`/${locale}/account/onboarding?preview=1`);
        return;
      }
      if (!response.ok || !/^[a-f0-9-]{36}$/i.test(result.id)) throw new Error();
      router.push(`/sim/attempt/${result.id}?locale=${locale}`);
    } catch {
      opening.current = false;
      setFailed(true);
      setBusy(false);
    }
  }

  return (
    <div className="home-hero-actions">
      <button className="home-button" type="button" onClick={start} disabled={busy}>{busy ? t.preparing : failed ? t.retry : t.start}</button>
      {failed && <p role="alert">{t.unavailable}</p>}
    </div>
  );
}
