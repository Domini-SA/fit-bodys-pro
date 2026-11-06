import type { ReactNode } from 'react';

import type { Marker } from '@/shared/content';

import { cn } from '../cn';
import { ModuleMarker } from './Plate';

export function ContentRow({
  marker,
  title,
  sub,
  action,
  className,
}: {
  marker: Marker;
  title: string;
  sub: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group/row flex items-center gap-4 border-b border-rule py-3 md:gap-5',
        action && 'py-3.5',
        className,
      )}
    >
      <ModuleMarker
        marker={marker}
        className="transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-overshoot) group-hover/row:scale-y-125"
      />
      <div className="min-w-0 flex-1 transition-transform duration-(--motion-duration-fast) ease-(--motion-ease-out) group-hover/row:translate-x-1">
        <h3 className="text-body-m font-semibold">{title}</h3>
        <p className="text-body-s text-muted">{sub}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
