'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { readActiveUtms } from '@/lib/acquisition/utm-client';
import { formatCohortBlock, type CohortBlock } from '@/lib/leads/cohort-time-blocks';
import { directLeadSchema } from '@/lib/leads/direct-intake';
import { oranToday } from '@/lib/leads/application';
import { shortIntake } from '@/lib/short-intake-copy';
import type { Locale } from '@/lib/seo';

const formats = ['group', 'private'] as const;
const skills = ['writing', 'speaking', 'listening', 'reading', 'all'];
type Format = typeof formats[number];

export default function ShortApplicationForm({ locale, whatsappUrl }: { locale: Locale; whatsappUrl: string }) {
  const t = shortIntake[locale];
  const [format, setFormat] = useState<Format>('group');
  const [blocks, setBlocks] = useState<CohortBlock[]>([]);
  const [revision, setRevision] = useState(0);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState<Format>();
  const [message, setMessage] = useState<'phone' | 'changed' | 'failed'>();
  const running = useRef(false);
  const receipt = useRef<HTMLDivElement>(null);
  const last = useRef<{ fingerprint: string; id: string }>(undefined);

  useEffect(() => {
    const readHash = () => {
      if (location.hash === '#private-lessons') setFormat('private');
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  useEffect(() => {
    const signal = new AbortController();
    void fetch('/api/cohort/time-blocks', { cache: 'no-store', signal: signal.signal })
      .then(async response => {
        if (!response.ok) return;
        const result = await response.json() as { blocks?: CohortBlock[] };
        if (!signal.signal.aborted && Array.isArray(result.blocks)) setBlocks(result.blocks);
      })
      .catch(() => { /* A time preference is optional. */ });
    return () => signal.abort();
  }, [revision]);

  useEffect(() => { if (saved) receipt.current?.focus(); }, [saved]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (running.current) return;
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? '').trim() || null;
    const utm = readActiveUtms();
    const formName = format === 'private' ? 'IELTS Lab Oran Private Lesson Request' : 'IELTS Lab Oran Application';
    const payload = {
      phone: value('phone'), fullName: value('fullName'), formName, source: 'cohort_waitlist',
      utmSource: utm.utm_source, utmMedium: utm.utm_medium, utmCampaign: utm.utm_campaign,
      utmContent: utm.utm_content, scanId: utm.il_scan,
      application: {
        schemaVersion: 5, format, locale,
        timeBlockId: format === 'group' ? value('timeBlockId') : null,
        skillFocus: format === 'private' ? value('skillFocus') : null,
        examDate: format === 'private' ? value('examDate') : null,
        attribution: { utmContent: utm.utm_content },
      },
    };
    const fingerprint = JSON.stringify(payload);
    if (last.current?.fingerprint !== fingerprint) last.current = { fingerprint, id: crypto.randomUUID() };
    const data = directLeadSchema.safeParse({ ...payload, submissionId: last.current.id });
    if (!data.success) {
      setMessage(data.error.issues.some(item => item.path[0] === 'phone') ? 'phone' : 'failed');
      return;
    }
    running.current = true;
    setPending(true);
    setMessage(undefined);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data.data), signal: AbortSignal.timeout(12_000),
      });
      const result = await response.json() as { success?: boolean; error?: string };
      if (result.error === 'COHORT_TIMETABLE_CHANGED') {
        setMessage('changed');
        setBlocks([]);
        setRevision(previous => previous + 1);
      } else if (response.ok && result.success === true) {
        setSaved(format);
      } else {
        setMessage('failed');
      }
    } catch {
      setMessage('failed');
    } finally {
      running.current = false;
      setPending(false);
    }
  }

  if (saved) return (
    <div className="direct-receipt" ref={receipt} tabIndex={-1} role="status">
      <p>{saved === 'private' ? t.successPrivate : t.success}</p>
      <a className="home-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
    </div>
  );

  return (
    <form className="direct-form" onSubmit={submit} aria-labelledby="direct-intake-title">
      <fieldset className="direct-formats" disabled={pending}>
        <legend>{t.format}</legend>
        {formats.map(value => (
          <label key={value}>
            <input type="radio" name="format" checked={format === value} onChange={() => { setFormat(value); setMessage(undefined); }} />
            {t[value]}
          </label>
        ))}
      </fieldset>
      <div className="direct-fields">
        <label>{t.name}<input name="fullName" autoComplete="name" minLength={2} maxLength={120} required /></label>
        <label>{t.phone}<input name="phone" dir="ltr" type="tel" inputMode="tel" autoComplete="tel" maxLength={32} required
          aria-invalid={message === 'phone'} aria-describedby={message === 'phone' ? 'application-feedback' : undefined} /></label>
      </div>
      {format === 'group' && blocks.length > 0 && (
        <label>{t.time}
          <select name="timeBlockId" defaultValue="">
            <option value="">{t.any}</option>
            {blocks.map(block => {
              const slot = formatCohortBlock(block, locale);
              return <option key={block.id} value={block.id}>{`${slot.days} · \u2066${slot.time}\u2069`}</option>;
            })}
          </select>
        </label>
      )}
      {format === 'private' && (
        <details>
          <summary>{t.optional}</summary>
          <div className="direct-fields">
            <label>{t.skill}
              <select name="skillFocus" defaultValue="">
                <option value="">{t.choose}</option>
                {skills.map((skill, index) => <option key={skill} value={skill}>{t.skills[index]}</option>)}
              </select>
            </label>
            <label>{t.exam}<input name="examDate" type="date" min={oranToday()} /></label>
          </div>
        </details>
      )}
      {message && <p id="application-feedback" role="alert">{message === 'phone' ? t.invalid : message === 'changed' ? t.changed : t.failure}</p>}
      <div className="direct-form-actions">
        <button className="home-button" type="submit" disabled={pending}>{pending ? t.sending : format === 'private' ? t.sendPrivate : t.submit}</button>
        <a className="home-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
      </div>
    </form>
  );
}
