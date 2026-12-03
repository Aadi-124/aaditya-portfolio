import { Reveal } from '../components/Reveal';
import { Section } from '../components/SectionHeading';
import { person, sections } from '../data/data';

export function About() {
  const s = sections.about;
  return (
    <Section id="about" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <div className={person.image ? 'grid gap-8 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-10' : ''}>
        {person.image && (
          <Reveal>
            <div className="relative w-44 sm:w-full">
              <span aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border border-accent/50" />
              <img src={person.image.src} alt={person.image.alt} width={360} height={360} loading="lazy" decoding="async"
                   className="relative aspect-square w-full rounded-2xl object-cover" />
            </div>
          </Reveal>
        )}
        <div>
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink/90">
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          {s.facts.length > 0 && (
            <Reveal delay={0.05}>
              <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line/10 pt-8 sm:grid-cols-2">
                {s.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="mono-label">{f.label}</dt>
                    <dd className="mt-1">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  );
}
