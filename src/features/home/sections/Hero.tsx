import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import { cta, hero, plates, PRICE_A11Y, stickyBar, type Weight } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, LoadedBar, plateClass } from '@/shared/design-system';
import { duration, easing, HERO, plateLanded } from '@/shared/motion/tokens';

const CTA_AT = plateLanded(plates.length - 1) - 0.1;

// Texto e CTA ficam no HTML desde o primeiro paint (LCP); a barra é melhoria progressiva.
export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Weight | null>(null);

  // Cada linha do headline sobe de dentro de uma máscara (transform só, sem CLS).
  const line = (i: number) => ({
    initial: reduce ? false : ({ y: '105%' } as const),
    animate: { y: 0 },
    transition: {
      duration: reduce ? duration.reduced : HERO.headlineDuration,
      ease: easing.out,
      delay: reduce ? 0 : HERO.headlineDelay + i * HERO.headlineStagger,
    },
  });
  const after = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 8 } as const),
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? duration.reduced : HERO.ctaDuration,
      ease: easing.thud,
      delay: reduce ? 0 : delay,
    },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-bg chalk-dust">
      <div
        className={cn(
          container,
          'grid gap-y-8 pt-6 pb-0 md:pt-12 md:pb-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-x-8 lg:pt-10 lg:pb-14',
        )}
      >
        <div>
          <Eyebrow>
            <span className="hidden sm:inline">{hero.eyebrow.join(' · ')}</span>
            <span className="sm:hidden">{hero.eyebrowShort.join(' · ')}</span>
          </Eyebrow>
          <h1 id="hero-title" className="mt-3 display text-display-xl uppercase">
            {hero.title.map((t, i) => (
              <span key={t} className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" {...line(i)}>
                  {t}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-5 max-w-[34rem] text-body-l" {...after(plateLanded(1) - 0.2)}>
            <span className="hidden md:inline">{hero.body}</span>
            <span className="md:hidden">{hero.bodyShort}</span>
          </motion.p>
          <motion.div className="mt-8 hidden flex-wrap items-center gap-x-14 gap-y-4 md:flex" {...after(CTA_AT)}>
            <ButtonLink href="/checkout">{cta}</ButtonLink>
            <p className="text-body-s text-muted">
              {hero.meta[0]}
              <br />
              {hero.meta[1]}
            </p>
          </motion.div>
        </div>

        <div className="lg:pt-10">
          <p className="text-[0.8125rem] font-semibold md:hidden">
            {plates.map((p) => `${p.w} ${p.module}`).join(' · ')}
          </p>
          <div role="img" aria-label={hero.barLabel} className="-mx-4 mt-2 md:mx-0 lg:-mr-16">
            <LoadedBar active={active} collarAt="22%" className="[--h:10.5rem] md:[--h:15rem] lg:[--h:22rem]" />
          </div>
          <ul className="mt-2 hidden space-y-1 md:ml-[22%] md:block" aria-label="Modules">
            {plates.map((p, i) => (
              <motion.li
                key={p.w}
                className="flex items-center gap-2.5 text-body-s font-medium"
                onMouseEnter={() => setActive(p.w)}
                onMouseLeave={() => setActive(null)}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.24, ease: easing.thud, delay: reduce ? 0 : plateLanded(i) - 0.12 }}
              >
                <span aria-hidden className={cn('size-3.5 shrink-0 rounded-[2px]', plateClass[p.w])} />
                <span className={cn('underline-offset-4', active === p.w && 'underline')}>
                  {p.w} · {p.legend}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile: CTA no primeiro viewport; a sticky bar assume quando o hero sai da tela. */}
      <div className="bg-ink text-on-ink md:hidden">
        <div className={cn(container, 'flex items-center justify-between gap-4 py-2.5')}>
          <p className="display text-[1.75rem] leading-none" aria-label={PRICE_A11Y}>
            {stickyBar.price}
          </p>
          <ButtonLink href="/checkout" className="min-h-12 px-8">
            {stickyBar.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
