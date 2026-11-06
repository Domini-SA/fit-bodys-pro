import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos.
export const duration = {
  fast: 0.16, // hover, foco, estados de campo
  base: 0.3, // abrir FAQ, sticky bar, estados do checkout
  slow: 0.5, // entradas de seção, /thanks
  plate: 0.42, // cada anilha encaixando
  stagger: 0.18, // intervalo entre anilhas
  reduced: 0.15, // substitui tudo com prefers-reduced-motion
} as const;

export const easing = {
  out: [0.2, 0.8, 0.2, 1],
  overshoot: [0.34, 1.56, 0.64, 1],
  thud: 'easeOut',
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/*
 * Storyboard do hero (05 · "Carregando a barra"):
 * t=0 barra vazia → 150 ms headline sobe linha a linha (stagger 60) → 250 ms anilha 25 encaixa com overshoot
 * → anilhas seguintes a cada 180 ms, a barra faz "thud" de 2 px a cada encaixe → CTA depois da última (≈1,5 s).
 */
export const HERO = {
  barDuration: 0.4,
  headlineDelay: 0.15,
  headlineDuration: 0.5,
  headlineStagger: 0.06,
  plateDelay: 0.25,
  ctaDuration: 0.3,
} as const;

/** Momento em que a anilha i (0 = 25 kg) termina de encaixar. */
export const plateLanded = (i: number, start: number = HERO.plateDelay) =>
  start + i * duration.stagger + duration.plate;

export const plateTransition = (i: number, start: number = HERO.plateDelay): Transition => ({
  duration: duration.plate,
  ease: easing.overshoot,
  delay: start + i * duration.stagger,
  opacity: { duration: 0.12, delay: start + i * duration.stagger },
});

export const rowVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  shown: (i: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: duration.slow, ease: easing.overshoot, delay: i * 0.12 },
  }),
};

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.out, delay: i * 0.07 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.out } },
  exit: { opacity: 0, transition: { duration: duration.reduced, ease: easing.linear } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.out } },
};

export const libraryList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.04 } },
};
export const libraryItem: Variants = {
  hidden: { opacity: 0, y: 6 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.fast, ease: easing.out } },
};
