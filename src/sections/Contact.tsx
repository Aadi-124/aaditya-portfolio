import { ArrowUpRight, FileText } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/SectionHeading';
import { SocialIcon } from '../components/Icon';
import { person, resume, sections, socials } from '../data/data';

export function Contact() {
  const s = sections.contact;
  // The email already appears as the large link, so don't repeat it in the social list.
  const elsewhere = socials.filter((x) => !(s.email && x.url === `mailto:${s.email}`));
  return (
    <Section id="contact" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <Reveal>
        {s.email && (
          <a href={`mailto:${s.email}`} className="group inline-flex flex-wrap items-center gap-3 font-display text-[1.7rem] leading-tight underline decoration-accent/50 decoration-1 underline-offset-8 hover:decoration-accent sm:text-5xl">
            <span className="break-all">{s.email}</span>
            <ArrowUpRight aria-hidden="true" className="shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={32} />
            <span className="sr-only">{s.emailLabel}</span>
          </a>
        )}
        <dl className="mt-12 grid gap-8 border-t border-line/10 pt-8 sm:grid-cols-2">
          {person.location && (
            <div>
              <dt className="mono-label">{s.locationLabel}</dt>
              <dd className="mt-2">{person.location}</dd>
            </div>
          )}
          {elsewhere.length > 0 && (
            <div>
              <dt className="mono-label">{s.elsewhereLabel}</dt>
              <dd className="mt-2">
                <ul className="space-y-2">
                  {elsewhere.map((x) => (
                    <li key={x.url}>
                      <a className="text-link gap-2" href={x.url} {...(x.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                        <SocialIcon name={x.icon} size={16} />{x.display}
                        <span className="sr-only"> ({x.label}{x.url.startsWith('mailto:') ? '' : ', opens in a new tab'})</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
        {resume && (
          <a href={resume.url} className="btn btn-secondary mt-10" {...(resume.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}>
            <FileText size={15} aria-hidden="true" />{resume.label}
          </a>
        )}
      </Reveal>
    </Section>
  );
}
