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
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" d="M12 2C6.48 2 2 6.15 2 11.27c0 2.94 1.48 5.56 3.79 7.26V22l3.36-1.85c.9.25 1.86.38 2.85.38 5.52 0 10-4.15 10-9.26C22 6.15 17.52 2 12 2Zm.99 11.45-2.55-2.72-4.98 2.72 5.48-5.82 2.62 2.72 4.91-2.72-5.48 5.82Z" />
        </svg>
      </button>
      <div className="home-contact-links" id="home-contact-links" hidden={!open}>
        <a className="home-link" href="https://m.me/61591282143384" target="_blank" rel="noopener noreferrer">{t.messenger}<span aria-hidden="true">↗</span></a>
        <a className="home-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.whatsapp}<span aria-hidden="true">↗</span></a>
      </div>
    </aside>
  );
}
