import { ArrowUp } from 'lucide-react';
import { footer, socials } from '../data/data';
import { SocialIcon } from './Icon';

export function Footer() {
  return (
    <footer className="border-t border-line/10 py-10">
      <div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        {footer.text && <p className="text-sm text-muted">{footer.text}</p>}
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a key={s.url} href={s.url} aria-label={s.label} {...(s.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}
               className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-muted hover:border-accent hover:text-accent">
              <SocialIcon name={s.icon} size={17} />
            </a>
          ))}
          <a href="#home" aria-label={footer.backToTop} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-muted hover:border-accent hover:text-accent">
            <ArrowUp size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
