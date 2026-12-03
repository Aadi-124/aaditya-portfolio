// Education (timeline), Achievements (metric tiles), Certifications and Leadership (cards).
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { sections } from '../data/data';

export function Education() {
  const s = sections.education;
  return (
    <Section id="education" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <Timeline
        entries={s.items.map((e, i) => ({
          key: `${e.institution}-${i}`,
          date: e.dates,
          title: e.degree ?? e.institution,
          subtitle: [e.degree ? e.institution : undefined, e.location].filter(Boolean).join(' · ') || undefined,
          note: e.result,
        }))}
      />
    </Section>
  );
}

export function Achievements() {
  const s = sections.achievements;
  return (
    <Section id="achievements" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <ul className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr))]">
        {s.items.map((a, i) => (
          <li key={a.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <div className="panel lift h-full p-6">
                {a.metric && <p className="font-display text-6xl leading-none text-accent">{a.metric}</p>}
                <h3 className={`font-sans text-base font-medium ${a.metric ? 'mt-5' : ''}`}>{a.title}</h3>
                {a.detail && <p className="mt-1 text-sm text-muted">{a.detail}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Certifications() {
  const s = sections.certifications;
  return (
    <Section id="certifications" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <ul className="divide-y divide-line/10 border-y border-line/10">
        {s.items.map((c) => (
          <li key={c.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
            <div>
              <h3 className="font-sans text-base font-medium">
                {c.url ? (
                  <a className="text-link" href={c.url} target="_blank" rel="noreferrer">{c.title}<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                ) : c.title}
              </h3>
              {c.issuer && <p className="text-sm text-muted">{c.issuer}</p>}
            </div>
            {c.date && <p className="mono-label">{c.date}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Leadership() {
  const s = sections.leadership;
  return (
    <Section id="leadership" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <ul className="grid gap-4">
        {s.items.map((l, i) => (
          <li key={`${l.organization}-${i}`}>
            <Reveal delay={i * 0.06}>
              <div className="panel lift p-6 sm:p-8">
                {l.dates && <p className="mono-label mb-2">{l.dates}</p>}
                <h3 className="text-3xl leading-tight">{l.role ?? l.organization}</h3>
                {(l.role ? l.organization : undefined) && <p className="mt-1 text-ink/80">{l.organization}{l.institution ? ` · ${l.institution}` : ''}</p>}
                {!l.role && l.institution && <p className="mt-1 text-ink/80">{l.institution}</p>}
                {l.details && <p className="mt-4 text-muted">{l.details}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
