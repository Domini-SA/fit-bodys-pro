import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';

import { checkout, plates, PRICE_USD, PRODUCT } from '@/shared/content';
import { Button, cn, Plate } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

// O cartão é digitado na página hospedada do provedor; o retorno é /thanks?ref=….
export function CheckoutPage() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const ref = useMemo(() => newOrderRef(), []);
  const reduce = useReducedMotion();

  const pay = async () => {
    if (sending) return;
    setSending(true);
    setError('');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setError(checkout.error);
      setSending(false);
    }
  };

  return (
    <main id="content" className="min-h-[calc(100svh-4rem)] bg-ink px-4 pt-8 pb-20 md:px-8 md:pt-16">
      <div className="mx-auto max-w-[30rem]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-body-s text-on-ink/80 underline-offset-4 hover:text-on-ink hover:underline"
        >
          {checkout.back}
        </Link>

        <motion.div
          className="mt-3 rounded-sm bg-surface px-5 py-6 md:px-6 md:py-7"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.base, ease: easing.out }}
        >
          <h1 className="label text-[0.75rem] text-muted">{checkout.brand}</h1>
          <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-rule pb-4">
            <p className="text-body-m font-semibold">{PRODUCT}</p>
            <p className="text-heading-s font-semibold whitespace-nowrap">{PRICE_USD}</p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span aria-hidden className="flex items-end gap-0.5">
              {plates.map((p, i) => (
                <Plate
                  key={p.w}
                  w={p.w}
                  className={cn('w-1.5 rounded-[2px]', ['h-6', 'h-6', 'h-5', 'h-4', 'h-3.5'][i])}
                />
              ))}
            </span>
            <p className="text-body-s text-muted">{checkout.includes}</p>
          </div>
          <p className="mt-4 text-body-s text-muted">
            {checkout.order} <span className="font-semibold text-ink tabular-nums">{ref}</span>
          </p>
          <p className="mt-3 text-body-m">{checkout.body}</p>

          <AnimatePresence>
            {error && (
              <motion.p
                role="alert"
                className="mt-5 overflow-hidden border-2 border-error bg-bg px-4 py-3 text-body-s text-error"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.base, ease: easing.out }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <Button
            onClick={pay}
            disabled={sending}
            aria-busy={sending}
            className={cn('mt-5 w-full', sending && 'disabled:bg-disabled-bg disabled:text-ink')}
          >
            {sending ? (
              <>
                <motion.span
                  aria-hidden
                  className="size-4 rounded-full border-2 border-ink/25 border-t-ink"
                  animate={reduce ? undefined : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                />
                {/* Texto além do spinner: com reduced motion o spinner fica parado. */}
                <span role="status">{checkout.opening}</span>
              </>
            ) : (
              checkout.pay
            )}
          </Button>

          <p className="mt-4 text-body-s text-muted">
            {checkout.terms[0]}
            <Link href="/legal/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[1]}
            </Link>
            {checkout.terms[2]}
            <Link href="/legal/refund" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[3]}
            </Link>
            {checkout.terms[4]}
          </p>
          <p className="mt-2 text-body-s text-muted">{checkout.note}</p>
        </motion.div>
      </div>
    </main>
  );
}
