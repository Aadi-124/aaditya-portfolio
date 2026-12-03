// Loads src/data/portfolio.json and cleans it once, so components never have to
// check for blanks. Anything null, whitespace-only, empty or placeholder-looking
// comes out as undefined / an empty array and the matching UI is simply not rendered.
import raw from './portfolio.json';
import type { PortfolioData, SectionId } from './types';

const data: PortfolioData = raw;

const PLACEHOLDER = /^(todo|tbd|placeholder|lorem ipsum|your[- ]|insert |change me|xxx)/i;

export function text(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const t = value.trim();
  return t && !PLACEHOLDER.test(t) ? t : undefined;
}

/** Links must be http(s), mailto, tel, a #anchor or a site-relative path. */
export function link(value: unknown): string | undefined {
  const t = text(value);
  if (!t || t === '#' || /example\.(com|org)/i.test(t)) return undefined;
  return /^(https?:|mailto:|tel:|#|\/(?!\/))/i.test(t) ? t : undefined;
}

const texts = (list: unknown): string[] =>
  Array.isArray(list) ? list.map(text).filter((t): t is string => !!t) : [];

const items = <T, R>(list: T[] | undefined, clean: (item: T) => R | undefined): R[] =>
  (Array.isArray(list) ? list : []).map(clean).filter((r): r is R => r !== undefined);

const image = (img?: { src?: string | null; alt?: string | null }) => {
  const src = link(img?.src);
  return src ? { src, alt: text(img?.alt) ?? '' } : undefined;
};

function copy(section: { navLabel?: string | null; eyebrow?: string | null; title?: string | null; intro?: string | null } | undefined) {
  const title = text(section?.title);
  return {
    title,
    eyebrow: text(section?.eyebrow),
    intro: text(section?.intro),
    navLabel: text(section?.navLabel) ?? title,
  };
}

// ---------- people & site ----------
const p = data.person ?? {};
const name = text(p.name) ?? 'Portfolio';

export const site = {
  title: text(data.site?.title) ?? name,
  description: text(data.site?.description),
  url: link(data.site?.url),
  socialImage: link(data.site?.socialImage),
  socialImageAlt: text(data.site?.socialImageAlt),
  language: text(data.site?.language) ?? 'en',
  themeColor: {
    light: text(data.site?.themeColor?.light) ?? '#F6F3EC',
    dark: text(data.site?.themeColor?.dark) ?? '#0A0D14',
  },
};

export const person = {
  name,
  shortName: text(p.shortName) ?? name,
  role: text(p.role),
  headline: text(p.headline),
  intro: text(p.intro),
  location: text(p.location),
  availability: text(p.availability),
  image: image(p.image),
};

const resumeUrl = link(data.resume?.url);
export const resume = resumeUrl
  ? {
      url: resumeUrl,
      label: text(data.resume?.label) ?? 'Résumé',
      navLabel: text(data.resume?.navLabel) ?? text(data.resume?.label) ?? 'Résumé',
      download: data.resume?.download !== false && !/^https?:/i.test(resumeUrl),
    }
  : undefined;

export const socials = items(data.socials, (s) => {
  const url = link(s.url);
  const label = text(s.label);
  return url && label ? { label, url, icon: text(s.icon) ?? 'link', display: text(s.display) ?? label } : undefined;
});

export const ui = (key: string, fallback: string) => text(data.ui?.[key]) ?? fallback;

export const footer = { text: text(data.footer?.text), backToTop: text(data.footer?.backToTop) ?? 'Back to top' };

// ---------- hero ----------
export const hero = {
  visible: data.hero?.visible !== false,
  eyebrow: text(data.hero?.eyebrow),
  actions: items(data.hero?.actions, (a) => {
    const label = text(a.label);
    if (!label) return undefined;
    const style = text(a.style) ?? 'secondary';
    if (text(a.type) === 'resume') return resume ? { label, href: resume.url, style, download: resume.download } : undefined;
    const href = link(a.href);
    return href ? { label, href, style, download: false } : undefined;
  }),
};

// ---------- sections ----------
const about = {
  ...copy(data.about),
  paragraphs: texts(data.about?.paragraphs),
  facts: items(data.about?.facts, (f) => {
    const label = text(f.label), value = text(f.value);
    return label && value ? { label, value } : undefined;
  }),
};

const pr = data.projects ?? {};
const projectList = items(pr.items, (x) => {
  const title = text(x.title);
  const summary = text(x.summary), problem = text(x.problem), built = text(x.built);
  if (!title || !(summary || problem || built)) return undefined;
  return {
    slug: text(x.slug) ?? title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title, summary, problem, built,
    kind: text(x.kind),
    status: text(x.status),
    featured: x.featured === true,
    highlights: texts(x.highlights),
    stack: texts(x.stack),
    image: image(x.image),
    links: items(x.links, (l) => {
      const url = link(l.url), label = text(l.label);
      return url && label ? { type: text(l.type) ?? 'link', label, url } : undefined;
    }),
  };
});
export type ProjectItem = (typeof projectList)[number];
const featured = projectList.find((x) => x.featured);
const projects = {
  ...copy(pr),
  featuredLabel: text(pr.featuredLabel),
  problemLabel: text(pr.problemLabel) ?? 'What it solves',
  builtLabel: text(pr.builtLabel) ?? 'What I built',
  highlightsLabel: text(pr.highlightsLabel) ?? 'Highlights',
  stackLabel: text(pr.stackLabel) ?? 'Stack',
  footnote: text(pr.footnote),
  footnoteLink: link(pr.footnoteLink?.url) ? { url: link(pr.footnoteLink?.url)!, label: text(pr.footnoteLink?.label) ?? 'Link' } : undefined,
  featured,
  rest: projectList.filter((x) => x !== featured),
};

const skills = {
  ...copy(data.skills),
  groups: items(data.skills?.groups, (g) => {
    const n = text(g.name), list = texts(g.items);
    return n && list.length ? { name: n, items: list } : undefined;
  }),
};

const experience = {
  ...copy(data.experience),
  items: items(data.experience?.items, (e) => {
    const role = text(e.role), company = text(e.company);
    if (!role && !company) return undefined;
    return { role, company, location: text(e.location), dates: text(e.dates), note: text(e.note), bullets: texts(e.bullets) };
  }),
};

const education = {
  ...copy(data.education),
  items: items(data.education?.items, (e) => {
    const degree = text(e.degree), institution = text(e.institution);
    if (!degree && !institution) return undefined;
    return { degree, institution, location: text(e.location), dates: text(e.dates), result: text(e.result) };
  }),
};

const achievements = {
  ...copy(data.achievements),
  items: items(data.achievements?.items, (a) => {
    const title = text(a.title);
    return title ? { title, metric: text(a.metric), detail: text(a.detail) } : undefined;
  }),
};

const certifications = {
  ...copy(data.certifications),
  items: items(data.certifications?.items, (c) => {
    const title = text(c.title);
    return title ? { title, issuer: text(c.issuer), date: text(c.date), url: link(c.url) } : undefined;
  }),
};

const leadership = {
  ...copy(data.leadership),
  items: items(data.leadership?.items, (l) => {
    const role = text(l.role), organization = text(l.organization);
    if (!role && !organization) return undefined;
    return { role, organization, institution: text(l.institution), dates: text(l.dates), details: text(l.details) };
  }),
};

const contactEmail = text(data.contact?.email);
const contact = {
  ...copy(data.contact),
  email: contactEmail,
  emailLabel: text(data.contact?.emailLabel) ?? 'Email me',
  locationLabel: text(data.contact?.locationLabel) ?? 'Location',
  elsewhereLabel: text(data.contact?.elsewhereLabel) ?? 'Elsewhere',
};

export const sections = { about, projects, skills, experience, education, achievements, certifications, leadership, contact };

const hasContent: Record<SectionId, boolean> = {
  about: about.paragraphs.length > 0 || about.facts.length > 0,
  projects: projectList.length > 0,
  skills: skills.groups.length > 0,
  experience: experience.items.length > 0,
  education: education.items.length > 0,
  achievements: achievements.items.length > 0,
  certifications: certifications.items.length > 0,
  leadership: leadership.items.length > 0,
  contact: !!contactEmail || socials.length > 0,
};

const allIds = Object.keys(sections) as SectionId[];
// Only ids listed in `order` appear, in that order. If `order` is missing, use the default order.
const listed = texts(data.order);
const ordered = (listed.length ? listed : allIds).filter((id, i, a) => a.indexOf(id) === i);

/** Section ids in page order, with hidden/empty sections removed. Drives both the page and the nav. */
export const visibleSections: SectionId[] = ordered.filter(
  (id): id is SectionId =>
    (allIds as string[]).includes(id) &&
    (data[id as SectionId] as { visible?: boolean } | undefined)?.visible !== false &&
    hasContent[id as SectionId] &&
    !!sections[id as SectionId].title,
);

export const nav = visibleSections.map((id) => ({ id, label: sections[id].navLabel! }));
