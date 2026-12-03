// Shape of src/data/portfolio.json. Every field is optional on purpose:
// blank, null or missing values are treated as "not there" and the UI hides them.
type Text = string | null;

export type SectionId =
  | 'about' | 'projects' | 'skills' | 'experience' | 'education'
  | 'achievements' | 'certifications' | 'leadership' | 'contact';

export type SectionCopy = {
  visible?: boolean;
  navLabel?: Text;
  eyebrow?: Text;
  title?: Text;
  intro?: Text;
};

export type Image = { src?: Text; alt?: Text };
export type Social = { label?: Text; icon?: Text; url?: Text; display?: Text };
export type HeroAction = { label?: Text; type?: Text; href?: Text; style?: Text };
export type ProjectLink = { type?: Text; label?: Text; url?: Text };

export type Project = {
  slug?: Text; title?: Text; kind?: Text; status?: Text; featured?: boolean;
  summary?: Text; problem?: Text; built?: Text;
  highlights?: Text[]; stack?: Text[]; image?: Image; links?: ProjectLink[];
};

export type PortfolioData = {
  site?: {
    title?: Text; description?: Text; url?: Text; socialImage?: Text; socialImageAlt?: Text;
    language?: Text; themeColor?: { light?: Text; dark?: Text };
  };
  person?: {
    name?: Text; shortName?: Text; role?: Text; headline?: Text; intro?: Text;
    location?: Text; availability?: Text; image?: Image;
  };
  resume?: { url?: Text; label?: Text; navLabel?: Text; download?: boolean };
  socials?: Social[];
  ui?: Record<string, Text>;
  order?: Text[];
  hero?: { visible?: boolean; eyebrow?: Text; actions?: HeroAction[] };
  about?: SectionCopy & { paragraphs?: Text[]; facts?: { label?: Text; value?: Text }[] };
  projects?: SectionCopy & {
    featuredLabel?: Text; problemLabel?: Text; builtLabel?: Text; highlightsLabel?: Text; stackLabel?: Text;
    footnote?: Text; footnoteLink?: { label?: Text; url?: Text }; items?: Project[];
  };
  skills?: SectionCopy & { groups?: { name?: Text; items?: Text[] }[] };
  experience?: SectionCopy & {
    items?: { role?: Text; company?: Text; location?: Text; dates?: Text; note?: Text; bullets?: Text[] }[];
  };
  education?: SectionCopy & {
    items?: { degree?: Text; institution?: Text; location?: Text; dates?: Text; result?: Text }[];
  };
  achievements?: SectionCopy & { items?: { metric?: Text; title?: Text; detail?: Text }[] };
  certifications?: SectionCopy & {
    items?: { title?: Text; issuer?: Text; date?: Text; url?: Text }[];
  };
  leadership?: SectionCopy & {
    items?: { role?: Text; organization?: Text; institution?: Text; dates?: Text; details?: Text }[];
  };
  contact?: SectionCopy & {
    email?: Text; emailLabel?: Text; locationLabel?: Text; elsewhereLabel?: Text;
  };
  footer?: { text?: Text; backToTop?: Text };
};
