import { Reveal } from '../components/Reveal';
import { Section } from '../components/SectionHeading';
import { ProjectCard, ProjectLinks, Stack, StatusLine } from '../components/ProjectCard';
import { sections, type ProjectItem } from '../data/data';

const s = sections.projects;

function CaseStudy({ project }: { project: ProjectItem }) {
  const sideItems = project.highlights;
  return (
    <article className="panel lift overflow-hidden" aria-labelledby={`p-${project.slug}`}>
      {project.image && (
        <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" className="aspect-[21/9] w-full object-cover" />
      )}
      <div className="p-6 sm:p-10">
        {s.featuredLabel && <p className="mono-label mb-4 text-accent">{s.featuredLabel}</p>}
        <StatusLine kind={project.kind} status={project.status} />
        <h3 id={`p-${project.slug}`} className="mt-3 text-5xl leading-none sm:text-6xl">{project.title}</h3>
        {project.summary && <p className="mt-5 max-w-2xl text-lg text-muted">{project.summary}</p>}

        {(project.problem || project.built || sideItems.length > 0) && (
          <div className={`mt-10 grid gap-8 border-t border-line/10 pt-8 ${sideItems.length > 0 && (project.problem || project.built) ? 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14' : ''}`}>
            {(project.problem || project.built) && (
              <div className="space-y-6">
                {project.problem && (
                  <div>
                    <h4 className="mono-label mb-2">{s.problemLabel}</h4>
                    <p className="leading-relaxed">{project.problem}</p>
                  </div>
                )}
                {project.built && (
                  <div>
                    <h4 className="mono-label mb-2">{s.builtLabel}</h4>
                    <p className="leading-relaxed">{project.built}</p>
                  </div>
                )}
              </div>
            )}
            {sideItems.length > 0 && (
              <div>
                <h4 className="mono-label mb-3">{s.highlightsLabel}</h4>
                <ul className="space-y-3">
                  {sideItems.map((h) => (
                    <li key={h} className="flex gap-3 border-l-2 border-accent/60 pl-4">{h}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {(project.stack.length > 0 || project.links.length > 0) && (
          <div className="mt-10 flex flex-col gap-6 border-t border-line/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
            {project.stack.length > 0 && (
              <div>
                <h4 className="mono-label mb-2">{s.stackLabel}</h4>
                <Stack items={project.stack} />
              </div>
            )}
            <ProjectLinks links={project.links} title={project.title} size="md" />
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" layout="stack" eyebrow={s.eyebrow} title={s.title!} intro={s.intro}>
      <div className="space-y-6">
        {s.featured && <Reveal><CaseStudy project={s.featured} /></Reveal>}
        {s.rest.length > 0 && (
          <ul className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr))]">
            {s.rest.map((p, i) => (
              <li key={p.slug}><Reveal delay={i * 0.06} className="h-full"><ProjectCard project={p} /></Reveal></li>
            ))}
          </ul>
        )}
        {s.footnote && (
          <p className="pt-2 text-sm text-muted">
            {s.footnote}{' '}
            {s.footnoteLink && (
              <a className="text-link" href={s.footnoteLink.url} target="_blank" rel="noreferrer">{s.footnoteLink.label}</a>
            )}
          </p>
        )}
      </div>
    </Section>
  );
}
