import { Section } from '../components/SectionHeading';
import { Timeline } from '../components/Timeline';
import { sections } from '../data/data';

export function Experience() {
  const s = sections.experience;
  return (
    <Section id="experience" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <Timeline
        entries={s.items.map((e, i) => ({
          key: `${e.company}-${i}`,
          date: e.dates,
          title: e.role ?? e.company,
          subtitle: [e.role ? e.company : undefined, e.location].filter(Boolean).join(' · ') || undefined,
          note: e.note,
          body: e.bullets.length > 0 && (
            <ul className="mt-4 space-y-2.5 text-ink/90">
              {e.bullets.map((b) => (
                <li key={b} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />{b}</li>
              ))}
            </ul>
          ),
        }))}
      />
    </Section>
  );
}
