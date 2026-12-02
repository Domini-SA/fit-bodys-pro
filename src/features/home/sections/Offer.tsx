import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import gripImg from '@/assets/photos/barbell-grip-chalk.jpg';
import { cta, faq, finalCta, plates, pricing } from '@/shared/content';
import { ButtonLink, cn, container, FaqItem, Plate, PriceTag, Reveal, Section } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

export function Pricing() {
  return (
    <Section id="price" title={pricing.title}>
      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
        <Reveal i={1} className="md:w-[19rem] md:shrink-0">
          <PriceTag />
        </Reveal>
        <Reveal i={2} className="md:pt-10">
          <ButtonLink href="/checkout" className="w-full sm:w-auto">
            {cta}
          </ButtonLink>
          <p className="mt-4 max-w-[38rem] text-body-m text-muted">{pricing.refund}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" tone="surface" title={faq.title}>
      <Reveal i={1} className="mt-4 max-w-[66rem]">
        {faq.items.map((it, i) => (
          <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </Reveal>
    </Section>
  );
}

export function FinalCta() {
  const reduce = useReducedMotion();
  return (
    <section id="final" aria-labelledby="final-title" className="relative isolate overflow-hidden bg-ink text-on-ink">
      <img
        src={gripImg}
        alt=""
        width={1024}
        height={631}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_40%] opacity-35"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/30" />
      <div className={cn(container, 'py-16 md:py-24')}>
        <div aria-hidden className="flex items-end gap-1.5">
          {plates.map((p, i) => (
            <motion.span
              key={p.w}
              initial={reduce ? false : { x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: duration.plate, ease: easing.overshoot, delay: 0.1 + i * duration.stagger }}
            >
              <Plate w={p.w} className={cn('w-3 border-0', ['h-12', 'h-12', 'h-10', 'h-9', 'h-7'][i])} />
            </motion.span>
          ))}
        </div>
        <h2 id="final-title" className="mt-6 display text-display-l">
          {finalCta.title.map((t, i) => (
            <span key={t} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '105%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: duration.slow, ease: easing.out, delay: 0.2 + i * 0.08 }}
              >
                {t}
              </motion.span>
            </span>
          ))}
        </h2>
        <Reveal i={3} className="mt-8">
          <ButtonLink href="/checkout">{cta}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
