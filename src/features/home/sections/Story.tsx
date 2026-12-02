import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';

import kettlebellsImg from '@/assets/photos/kettlebells-row.jpg';
import loadedBarbellImg from '@/assets/photos/loaded-barbell.jpg';
import platesImg from '@/assets/photos/plates-closeup.jpg';
import trainerImg from '@/assets/photos/trainer-from-behind.jpg';
import { audience, author, how, inside, license, problem, sample } from '@/shared/content';
import { cn, ContentRow, LoadedBar, Plate, Reveal, Section } from '@/shared/design-system';
import { duration, easing, revealVariants, rowVariants } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

export function Problem() {
  return (
    <Section
      id="problem"
      tone="surface"
      title={problem.title.map((t) => (
        <span key={t} className="block">
          {t}
        </span>
      ))}
    >
      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
        {problem.items.map((it, i) => (
          <Reveal key={it.title} i={i + 1}>
            <h3 className="text-heading-s font-semibold">{it.title}</h3>
            <p className="mt-2 text-body-m text-muted">{it.body}</p>
          </Reveal>
        ))}
      </div>
      <Reveal i={4} className="mt-12 md:mt-16">
        <img
          src={kettlebellsImg}
          alt="A row of worn iron kettlebells lined up on a gym floor"
          width={1024}
          height={683}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full rounded-sm object-cover object-[75%_50%] md:aspect-[3/1]"
        />
      </Reveal>
    </Section>
  );
}

export function Inside() {
  return (
    <Section id="inside" title={inside.title}>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start lg:gap-16">
        <div className="order-2 lg:order-1">
          <ul>
            {inside.items.map((it, i) => (
              <motion.li
                key={it.title}
                variants={rowVariants}
                custom={i}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.6 }}
              >
                <ContentRow marker={it.marker} title={it.title} sub={it.sub} />
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="order-1 lg:order-2 lg:pt-2">
          <LoadedBar trigger="view" numbers collarAt="38%" className="[--h:6.5rem] md:[--h:9rem] lg:[--h:10.5rem]" />
          <Reveal i={2} className="mt-8 hidden md:block">
            <img
              src={platesImg}
              alt="Stacked iron weight plates of 10, 2.5 and 1.25 kg"
              width={1024}
              height={768}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full rounded-sm object-cover"
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function Sample() {
  const [tab, setTab] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const current = sample.tabs[tab] ?? sample.tabs[0]!;

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = sample.tabs.length - 1;
    const next =
      e.key === 'ArrowRight' ? (tab === last ? 0 : tab + 1) : e.key === 'ArrowLeft' ? (tab === 0 ? last : tab - 1) : -1;
    if (e.key === 'Home' || e.key === 'End' || next >= 0) {
      e.preventDefault();
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? last : next;
      setTab(to);
      refs.current[to]?.focus();
    }
  };

  return (
    <Section id="sample" tone="surface" title={sample.title}>
      <Reveal i={1} className="mt-6">
        <div role="tablist" aria-label={sample.tabsLabel} className="flex flex-wrap gap-2">
          {sample.tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === i}
              aria-controls={`panel-${t.id}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={onKey}
              className={cn(
                'inline-flex min-h-11 items-center gap-2.5 rounded-sm border px-4 text-body-s font-semibold transition-colors duration-(--motion-duration-fast)',
                tab === i ? 'border-ink bg-ink text-on-ink' : 'border-rule bg-surface hover:border-ink',
              )}
            >
              <Plate w={t.w} className="h-4 w-1.5 rounded-[2px]" />
              {t.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        tabIndex={0}
        className="mt-6 focus-visible:outline-offset-4"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? duration.reduced : duration.base, ease: easing.out }}
          >
            <p className="text-body-m text-muted">{current.caption}</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[20rem] border-2 border-ink text-left text-data">
                <caption className="sr-only">{current.caption}</caption>
                <thead className="bg-ink text-on-ink">
                  <tr>
                    {current.head.map((h) => (
                      <th key={h} scope="col" className="px-2 py-2.5 label text-[0.75rem] md:px-4 md:py-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {current.rows.map((r, i) => (
                    <motion.tr
                      key={r[0]}
                      className={cn(i % 2 ? 'bg-bg' : 'bg-surface')}
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: duration.fast, delay: reduce ? 0 : 0.08 + i * 0.05 }}
                    >
                      {r.map((c, j) => (
                        <td
                          key={j}
                          className={cn(
                            'px-2 py-2.5 align-top text-[0.875rem] md:px-4 md:py-3 md:text-data',
                            j === 0 ? 'font-semibold' : 'tabular-nums',
                          )}
                        >
                          {c}
                        </td>
                      ))}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-body-s text-muted">{current.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}

export function HowItWorks() {
  const reduce = useReducedMotion();
  return (
    <Section id="how" title={how.title} intro={how.intro}>
      <div className="relative mt-10">
        <motion.span
          aria-hidden
          className="absolute top-7 right-0 left-0 hidden h-1 origin-left bg-steel md:block"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: easing.out }}
        />
        <ol className="relative grid gap-6 md:grid-cols-5 md:gap-5">
          {how.days.map((d, i) => (
            <motion.li
              key={d.day}
              className="flex gap-4 md:block"
              variants={revealVariants}
              custom={i}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="flex h-14 w-10 shrink-0 items-center md:w-auto">
                <motion.span
                  className="block origin-center"
                  initial={reduce ? false : { scaleY: 0.2, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: duration.plate, ease: easing.overshoot, delay: 0.3 + i * 0.12 }}
                >
                  <Plate w={d.w} className="h-14 w-4" />
                </motion.span>
              </div>
              <div>
                <p className="label text-primary-text md:mt-4">{d.day}</p>
                <h3 className="mt-1 text-heading-s font-semibold">{d.title}</h3>
                <p className="mt-1 text-body-s text-muted">{d.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
      <Reveal i={2} className="mt-12 md:mt-16">
        <img
          src={loadedBarbellImg}
          alt="A loaded barbell on the gym floor, a client warming up in the background"
          width={1024}
          height={683}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-sm object-cover object-[70%_50%] md:aspect-[21/9]"
        />
      </Reveal>
    </Section>
  );
}

export function License() {
  return (
    <Section id="license" tone="surface" title={license.title} intro={license.body}>
      <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
        <Reveal i={1}>
          <ul className="space-y-2.5">
            {license.yes.map((t) => (
              <li key={t} className="flex gap-3 text-body-m">
                <span aria-hidden className="font-semibold text-success">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal i={2}>
          <ul className="space-y-2.5">
            {license.no.map((t) => (
              <li key={t} className="flex gap-3 text-body-m text-muted">
                <span aria-hidden className="font-semibold text-error">
                  ×
                </span>
                {t}
              </li>
            ))}
          </ul>
          <Link
            href="/legal/license"
            className="mt-6 inline-flex min-h-11 items-center text-body-s font-semibold text-blue underline underline-offset-4"
          >
            {license.link} →
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}

export function Audience() {
  const col = (title: string, items: string[], yes: boolean, i: number) => (
    <Reveal i={i}>
      <p className={cn('label', yes ? 'text-ink' : 'text-primary-text')}>{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-body-m">
            <span aria-hidden className="w-4 shrink-0 font-semibold">
              {yes ? '✓' : '×'}
            </span>
            <span>
              <span className="sr-only">{yes ? 'Yes: ' : 'No: '}</span>
              {t}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
  return (
    <Section id="audience" title={audience.title}>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)]">
        {col(audience.yes.title, audience.yes.items, true, 1)}
        {col(audience.no.title, audience.no.items, false, 2)}
        <Reveal i={3} className="md:col-span-2 lg:col-span-1">
          <img
            src={trainerImg}
            alt="A personal trainer, seen from behind, watching over a busy gym floor"
            width={1024}
            height={645}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full rounded-sm object-cover object-top lg:aspect-[4/5]"
          />
        </Reveal>
      </div>
    </Section>
  );
}

// Sem foto de banco: o quadro tracejado fica até existir uma foto real do autor.
export function Author() {
  return (
    <Section id="author" tone="surface" title={author.title}>
      <div className="mt-8 grid gap-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
        <Reveal i={1}>
          <div className="grid aspect-square w-40 place-items-center border-2 border-dashed border-rule bg-bg p-4 text-center text-body-s text-muted sm:w-48">
            {author.photo}
          </div>
        </Reveal>
        <Reveal i={2}>
          <h3 className="text-heading-s font-semibold text-primary-text">{author.name}</h3>
          <p className="mt-1 text-body-s font-semibold">{author.role}</p>
          <p className="mt-3 max-w-[44rem] text-body-m text-muted">{author.bio}</p>
        </Reveal>
      </div>
    </Section>
  );
}
