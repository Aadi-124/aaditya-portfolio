import { Reveal } from '../components/Reveal';
import { Section } from '../components/SectionHeading';
import { sections } from '../data/data';

export function Skills() {
  const s = sections.skills;
  return (
    <Section id="skills" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {s.groups.map((g, i) => (
          <Reveal key={g.name} delay={(i % 2) * 0.05}>
            <h3 className="mono-label border-b border-line/15 pb-3 text-ink">{g.name}</h3>
            <ul className="mt-4 space-y-2">
              {g.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
