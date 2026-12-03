import { ArrowUpRight, Github, Play } from 'lucide-react';
import type { ProjectItem } from '../data/data';

export function ProjectLinks({ links, title, size = 'sm' }: { links: ProjectItem['links']; title: string; size?: 'sm' | 'md' }) {
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {links.map((l, i) => {
        const Icon = l.type === 'repo' ? Github : l.type === 'demo' ? Play : ArrowUpRight;
        return (
          <a
            key={l.url + l.label}
            href={l.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${l.label}: ${title} (opens in a new tab)`}
            className={`btn ${i === 0 ? 'btn-primary' : 'btn-secondary'} ${size === 'sm' ? 'btn-sm' : ''}`}
          >
            <Icon size={15} aria-hidden="true" />
            {l.label}
          </a>
        );
      })}
    </div>
  );
}

export function StatusLine({ kind, status }: { kind?: string; status?: string }) {
  if (!kind && !status) return null;
  return (
    <p className="mono-label flex flex-wrap items-center gap-x-3 gap-y-1">
      {kind && <span>{kind}</span>}
      {status && (
        <span className="inline-flex items-center gap-1.5 text-ink">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {status}
        </span>
      )}
    </p>
  );
}

export function Stack({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {items.map((s) => (
        <li key={s} className="tag">{s}</li>
      ))}
    </ul>
  );
}

/** Compact card for the project grid. */
export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="panel lift flex h-full flex-col gap-4 overflow-hidden p-6 sm:p-7" aria-labelledby={`p-${project.slug}`}>
      {project.image && (
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
          className="-mx-6 -mt-6 mb-1 aspect-[16/9] w-[calc(100%+3rem)] max-w-none object-cover sm:-mx-7 sm:-mt-7 sm:w-[calc(100%+3.5rem)]"
        />
      )}
      <StatusLine kind={project.kind} status={project.status} />
      <h3 id={`p-${project.slug}`} className="text-3xl leading-tight">{project.title}</h3>
      {(project.summary ?? project.built) && <p className="text-muted">{project.summary ?? project.built}</p>}
      {project.highlights.length > 0 && (
        <ul className="space-y-1.5 text-sm text-ink/85">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2"><span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" />{h}</li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex flex-col gap-4 pt-2">
        <Stack items={project.stack} />
        <ProjectLinks links={project.links} title={project.title} />
      </div>
    </article>
  );
}
