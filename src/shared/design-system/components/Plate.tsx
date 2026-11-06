import type { Marker, Weight } from '@/shared/content';

import { cn } from '../cn';

// Cor nunca é a única pista: toda anilha visível vem com número + legenda.
export const plateClass: Record<Weight, string> = {
  25: 'bg-primary',
  20: 'bg-blue',
  15: 'bg-yellow',
  10: 'bg-green',
  5: 'bg-plate-white border border-rule',
};

/** Proporções do frame do Figma: altura relativa à anilha de 25 e largura relativa entre elas. */
export const plateShape: Record<Weight, { h: number; w: number }> = {
  25: { h: 1, w: 1 },
  20: { h: 1, w: 0.86 },
  15: { h: 0.86, w: 0.72 },
  10: { h: 0.74, w: 0.62 },
  5: { h: 0.62, w: 0.5 },
};

export function Plate({ w, className, style }: { w: Weight; className?: string; style?: React.CSSProperties }) {
  return <span aria-hidden className={cn('block rounded-plate', plateClass[w], className)} style={style} />;
}

export const markerClass: Record<Marker, string> = {
  ...plateClass,
  5: 'bg-plate-white border border-steel',
  steel: 'bg-steel',
  ink: 'bg-ink',
};

export function ModuleMarker({ marker, className }: { marker: Marker; className?: string }) {
  return <span aria-hidden className={cn('block h-8 w-2 shrink-0 rounded-sm', markerClass[marker], className)} />;
}
