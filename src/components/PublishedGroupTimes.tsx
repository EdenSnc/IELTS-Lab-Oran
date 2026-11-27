'use client';

import { useEffect, useState } from 'react';
import { formatCohortBlock, type CohortBlock } from '@/lib/leads/cohort-time-blocks';
import { landing } from '@/lib/landing-copy';
import type { Locale } from '@/lib/seo';

export default function PublishedGroupTimes({ locale }: { locale: Locale }) {
  const [blocks, setBlocks] = useState<CohortBlock[] | null>();
  const t = landing[locale];

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setBlocks(null);
    }, 10_000);
    void fetch('/api/cohort/time-blocks', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const data = await response.json() as { blocks?: CohortBlock[] };
        if (!Array.isArray(data.blocks)) throw new Error();
        setBlocks(data.blocks);
      })
      .catch(() => {
        if (!controller.signal.aborted) setBlocks(null);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return (
    <>
      <div className="home-option-status" role="status">
        {blocks?.length ? (
          <>
            <p>{t.publishedTimes}</p>
            <ul>
              {blocks.slice(0, 2).map((block) => {
                const slot = formatCohortBlock(block, locale);
                return <li key={block.id}>{slot.days} <bdi dir="ltr">{slot.time}</bdi></li>;
              })}
            </ul>
          </>
        ) : <p>{blocks === undefined ? t.timesLoading : blocks === null ? t.timesUnavailable : t.noTimes}</p>}
      </div>
      <a className="home-option-action" href="#intake">
        {blocks?.length === 0 ? t.interestAction : t.groupAction}<span aria-hidden="true">↓</span>
      </a>
    </>
  );
}
