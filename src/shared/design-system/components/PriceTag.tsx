import { PRICE, PRICE_A11Y, pricing } from '@/shared/content';

import { cn } from '../cn';

export function PriceTag({ size = 'large', className }: { size?: 'large' | 'compact'; className?: string }) {
  if (size === 'compact') {
    return (
      <div className={cn('flex items-baseline gap-3', className)}>
        <span className="display text-display-m" aria-label={PRICE_A11Y}>
          {PRICE}
        </span>
        <span className="text-body-s text-muted">{pricing.tagSub}</span>
      </div>
    );
  }
  return (
    <div className={cn('rounded-sm border-2 border-ink bg-surface px-6 py-7 md:px-7', className)}>
      <p className="label text-muted">{pricing.tagLabel}</p>
      <p className="mt-2 display text-price" aria-label={PRICE_A11Y}>
        {PRICE}
      </p>
      <p className="mt-3 text-body-s text-muted">{pricing.tagSub}</p>
    </div>
  );
}
