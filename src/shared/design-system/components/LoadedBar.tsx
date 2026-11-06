import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import { plates as kitPlates, type Weight } from '@/shared/content';
import { duration, easing, HERO, plateLanded, plateTransition } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { plateClass, plateShape } from './Plate';

// O tamanho vem de `--h` (altura da anilha de 25) na className.
export function LoadedBar({
  trigger = 'load',
  start = HERO.plateDelay,
  numbers = false,
  active,
  collarAt = '30%',
  className,
}: {
  trigger?: 'load' | 'view';
  start?: number;
  numbers?: boolean;
  active?: Weight | null;
  collarAt?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const reduce = useReducedMotion();
  const play = trigger === 'load' || inView;
  const loaded = reduce || play;
  const delayBase = trigger === 'view' ? 0.05 : start;

  // "Thud" sincronizado: a cada anilha que encaixa, a barra desce 2 px e volta em 120 ms.
  const lands = kitPlates.map((_, i) => plateLanded(i, delayBase));
  const total = (lands.at(-1) ?? 0) + 0.12;
  const y: number[] = [0];
  const times: number[] = [0];
  lands.forEach((t) => {
    y.push(0, 2, 0);
    times.push(t / total, (t + 0.04) / total, (t + 0.12) / total);
  });

  return (
    <div ref={ref} className={cn('relative w-full [--h:12rem]', className)} style={{ height: 'calc(var(--h) * 1.18)' }}>
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={!reduce && play ? { y } : { y: 0 }}
        transition={{ duration: total, times, ease: 'easeOut' }}
      >
        <span aria-hidden className="absolute inset-x-0 top-1/2 h-[calc(var(--h)*0.035)] -translate-y-1/2 bg-steel" />
        <motion.span
          aria-hidden
          className="absolute top-1/2 right-[2%] h-[calc(var(--h)*0.09)] origin-left -translate-y-1/2 bg-sleeve"
          style={{ left: collarAt }}
          initial={reduce ? false : { scaleX: 0.6, opacity: 0 }}
          animate={play ? { scaleX: 1, opacity: 1 } : undefined}
          transition={{ duration: HERO.barDuration, ease: easing.out }}
        />
        <div
          className="absolute top-1/2 flex -translate-y-1/2 items-center gap-[calc(var(--h)*0.02)]"
          style={{ left: collarAt }}
        >
          <span aria-hidden className="h-[calc(var(--h)*0.2)] w-[calc(var(--h)*0.05)] rounded-[2px] bg-ink" />
          {kitPlates.map((p, i) => {
            const s = plateShape[p.w];
            return (
              <motion.span
                key={p.w}
                aria-hidden
                className="relative block"
                initial={reduce ? false : { x: '520%', opacity: 0 }}
                animate={loaded ? { x: 0, opacity: 1 } : undefined}
                transition={plateTransition(i, delayBase)}
              >
                <span
                  className={cn(
                    'block rounded-plate transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-thud)',
                    plateClass[p.w],
                    active === p.w && '-translate-y-1.5',
                  )}
                  style={{ height: `calc(var(--h) * ${s.h})`, width: `calc(var(--h) * 0.16 * ${s.w})` }}
                />
                {numbers && (
                  <motion.span
                    className="absolute top-full left-1/2 mt-1 -translate-x-1/2 text-[0.625rem] font-semibold tabular-nums md:mt-1.5 md:text-data"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={loaded ? { opacity: 1 } : undefined}
                    transition={{ duration: duration.fast, delay: plateLanded(i, delayBase) - 0.1 }}
                  >
                    {p.w}
                  </motion.span>
                )}
              </motion.span>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
