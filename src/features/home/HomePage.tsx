import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { paymentFailed } from '@/shared/content';
import { ButtonLink, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { Hero } from './sections/Hero';
import { Faq, FinalCta, Pricing } from './sections/Offer';
import { Audience, Author, HowItWorks, Inside, License, Problem, Sample } from './sections/Story';

// O provedor devolve o pagamento recusado/cancelado para /?checkout=failed|canceled.
export function HomePage() {
  const { search } = useLocation();
  const failed = ['failed', 'canceled', 'cancelled'].includes(search.get('checkout') ?? '');
  const [dismissed, setDismissed] = useState(false);

  return (
    <main id="content">
      <AnimatePresence>
        {failed && !dismissed && (
          <motion.div
            role="alert"
            className="overflow-hidden border-b-2 border-error bg-surface"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.out }}
          >
            <div className={cn(container, 'flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3')}>
              <p className="text-body-s font-semibold text-error">{paymentFailed.title}</p>
              <div className="flex items-center gap-4">
                <ButtonLink href="/checkout" size="sm">
                  {paymentFailed.retry}
                </ButtonLink>
                <button
                  type="button"
                  className="min-h-11 text-body-s underline underline-offset-4"
                  onClick={() => {
                    setDismissed(true);
                    navigate('/', { replace: true });
                  }}
                >
                  {paymentFailed.dismiss}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Hero />
      <Problem />
      <Inside />
      <Sample />
      <HowItWorks />
      <License />
      <Audience />
      <Author />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  );
}
