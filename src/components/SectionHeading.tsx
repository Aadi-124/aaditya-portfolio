import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Props = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  /** 'split' puts the heading in a left column on desktop; 'stack' puts it above wide content. */
  layout?: 'split' | 'stack';
  children: ReactNode;
};

/** Shared wrapper for every content section: anchor, heading, optional intro, then the content. */
export function Section({ id, eyebrow, title, intro, layout = 'split', children }: Props) {
  const split = layout === 'split';
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex min-h-[100svh] items-center border-t border-line/10 pb-16 pt-24 sm:pb-20">
      <div className={`wrap w-full ${split ? 'grid gap-10 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-16' : ''}`}>
        <Reveal className={split ? 'lg:sticky lg:top-24 lg:self-start' : 'mb-10 max-w-2xl sm:mb-14'}>
          {eyebrow && <p className="mono-label mb-3">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-muted">{intro}</p>}
        </Reveal>
        <div className={split ? '' : 'min-w-0'}>{children}</div>
      </div>
    </section>
  );
}
