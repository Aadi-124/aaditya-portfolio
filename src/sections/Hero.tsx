import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { hero, person, socials } from '../data/data';
import { HeroScene } from '../components/HeroScene';
import { SocialIcon } from '../components/Icon';

const styles: Record<string, string> = { primary: 'btn btn-primary', secondary: 'btn btn-secondary', ghost: 'btn btn-ghost' };

export function Hero() {
  const reduceMotion = useReducedMotion();
  // Stagger the text in once on load; reduced-motion users get it immediately.
  const rise = (i: number) =>
    reduceMotion ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, delay: 0.05 + i * 0.07, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="home" aria-label={person.name} className="relative flex min-h-[100svh] items-center overflow-hidden pb-12 pt-24">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="wrap relative grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
        <div className="max-w-[38rem]">
          {hero.eyebrow && <motion.p className="mono-label mb-6" {...rise(0)}>{hero.eyebrow}</motion.p>}
          <motion.h1 className="text-[3.6rem] leading-[0.95] tracking-tight sm:text-[5.5rem] lg:text-[6.25rem]" {...rise(1)}>
            {person.name}
          </motion.h1>
          {person.headline && (
            <motion.p className="mt-5 font-display text-3xl font-medium leading-tight text-accent sm:text-4xl" {...rise(2)}>
              {person.headline}
            </motion.p>
          )}
          {person.intro && <motion.p className="mt-6 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg" {...rise(3)}>{person.intro}</motion.p>}

          {hero.actions.length > 0 && (
            <motion.div className="mt-8 flex flex-wrap items-center gap-3" {...rise(4)}>
              {hero.actions.map((a) => {
                const external = /^https?:/i.test(a.href);
                const Icon = a.href.startsWith('#') ? (a.style === 'primary' ? ArrowDown : ArrowUpRight) : a.download ? FileText : ArrowUpRight;
                return (
                  <a key={a.label + a.href} href={a.href} className={styles[a.style] ?? styles.secondary}
                     {...(a.download ? { download: true } : external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {a.label}
                    {a.style !== 'ghost' && <Icon size={15} aria-hidden="true" />}
                  </a>
                );
              })}
            </motion.div>
          )}

          {(person.location || person.availability || socials.length > 0) && (
            <motion.div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted" {...rise(5)}>
              {person.availability && (
                <span className="inline-flex items-center gap-2 text-ink">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />{person.availability}
                </span>
              )}
              {person.location && <span>{person.location}</span>}
              {socials.map((s) => (
                <a key={s.url} href={s.url} className="inline-flex items-center gap-1.5 hover:text-accent"
                   {...(s.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                  <SocialIcon name={s.icon} size={15} />{s.label}
                  <span className="sr-only">{s.url.startsWith('mailto:') ? '' : ' (opens in a new tab)'}</span>
                </a>
              ))}
            </motion.div>
          )}
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
