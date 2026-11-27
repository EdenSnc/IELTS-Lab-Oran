'use client';

import { useRef, useState } from 'react';
import type { Locale } from '@/lib/seo';

const copy = {
  en: { title: 'Contact IELTSLab', messenger: 'Open Messenger', whatsapp: 'Open WhatsApp' },
  fr: { title: 'Contacter IELTSLab', messenger: 'Ouvrir Messenger', whatsapp: 'Ouvrir WhatsApp' },
  ar: { title: 'تواصل مع IELTSLab', messenger: 'افتح Messenger', whatsapp: 'افتح واتساب' },
};

export default function HomeContactBubble({ locale, whatsappUrl }: { locale: Locale; whatsappUrl: string }) {
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <aside className="home-contact" onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <button className="home-contact-trigger" ref={trigger} type="button" aria-label={t.title}
        aria-expanded={open} aria-controls="home-contact-links" onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3-.5L4 21l1.3-3.8A8.5 8.5 0 1 1 20.5 11.5Z" />
          <path d="M8 13.5 11.1 10l2 2 2.9-3" />
        </svg>
      </button>
      <div className="home-contact-links" id="home-contact-links" hidden={!open}>
        <a className="home-link" href="https://m.me/61591282143384" target="_blank" rel="noopener noreferrer">{t.messenger}<span aria-hidden="true">↗</span></a>
        <a className="home-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.whatsapp}<span aria-hidden="true">↗</span></a>
      </div>
    </aside>
  );
}
