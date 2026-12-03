import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { nav, person, resume, ui } from '../data/data';

type Props = { theme: 'light' | 'dark'; onToggleTheme: () => void };

export function Navbar({ theme, onToggleTheme }: Props) {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const targets = nav.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const dark = theme === 'dark';
  const iconBtn = 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/15 text-ink hover:border-accent hover:text-accent';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${scrolled || open ? 'border-b border-line/10 bg-bg/85 backdrop-blur-md' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#home" className="font-display text-2xl leading-none" onClick={() => setOpen(false)}>
          {person.shortName}<span className="text-accent">.</span>
        </a>

        <nav aria-label={ui('primaryNavLabel', 'Primary')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`rounded-full px-3 py-2 text-sm transition-colors hover:text-ink ${active === n.id ? 'text-ink' : 'text-muted'}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {resume && (
            <a href={resume.url} className="btn btn-secondary btn-sm hidden sm:inline-flex" {...(resume.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}>
              <FileText size={14} aria-hidden="true" />{resume.navLabel}
            </a>
          )}
          <button type="button" onClick={onToggleTheme} className={iconBtn} aria-label={dark ? ui('themeToLight', 'Switch to light theme') : ui('themeToDark', 'Switch to dark theme')}>
            {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`${iconBtn} md:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui('closeMenu', 'Close menu') : ui('openMenu', 'Open menu')}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={ui('primaryNavLabel', 'Primary')} className="wrap pb-6 md:hidden">
          <ul className="grid">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-t border-line/10 py-3 font-display text-2xl">{n.label}</a>
              </li>
            ))}
            {resume && (
              <li>
                <a href={resume.url} onClick={() => setOpen(false)} className="block border-t border-line/10 py-3 font-display text-2xl text-accent" {...(resume.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}>
                  {resume.navLabel}
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
