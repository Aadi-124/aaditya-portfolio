import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

export type TimelineEntry = {
  key: string;
  date?: string;
  title?: string;
  subtitle?: string;
  note?: string;
  body?: ReactNode;
};

/** Dated entries on a vertical line. Used where dates help scanning (experience, education). */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative">
      {entries.map((e, i) => (
        <li key={e.key} className="relative grid gap-x-8 gap-y-1 pb-12 pl-7 last:pb-0 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:pl-9">
          <span aria-hidden="true" className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" />
          {i < entries.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[4px] top-6 w-px bg-line/15" />}
          {e.date && <p className="mono-label pt-1.5 sm:text-right">{e.date}</p>}
          <Reveal className={e.date ? '' : 'sm:col-start-2'}>
            {e.title && <h3 className="text-2xl leading-tight sm:text-3xl">{e.title}</h3>}
            {e.subtitle && <p className="mt-1 text-ink/80">{e.subtitle}</p>}
            {e.note && <p className="mt-1 text-sm text-muted">{e.note}</p>}
            {e.body}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
