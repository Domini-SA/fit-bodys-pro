import type { ReactNode } from 'react';

import { cn } from '../cn';
import { Reveal } from './Reveal';

type Tone = 'bg' | 'surface' | 'ink';

const tones: Record<Tone, string> = {
  bg: 'bg-bg',
  surface: 'bg-surface',
  ink: 'bg-ink text-on-ink',
};

export const container = 'mx-auto w-full max-w-[90rem] px-4 md:px-8 lg:px-16';

export function Section({
  id,
  tone = 'bg',
  title,
  intro,
  children,
  className,
}: {
  id?: string;
  tone?: Tone;
  title?: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(tones[tone], 'py-16 md:py-24', className)}
      aria-labelledby={id && title ? `${id}-title` : undefined}
    >
      <div className={container}>
        {title && (
          <Reveal as="h2" id={id ? `${id}-title` : undefined} className="max-w-[72rem] display text-display-l">
            {title}
          </Reveal>
        )}
        {intro && (
          <Reveal as="p" i={1} className="mt-4 max-w-[48rem] text-body-l text-muted">
            {intro}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
