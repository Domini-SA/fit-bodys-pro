import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';

import { nav } from '@/shared/content';
import { ButtonLink, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(path);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12));

  // Fecha o menu ao trocar de página (ajuste de estado durante o render, sem efeito).
  if (openedAt !== path) {
    setOpenedAt(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const href = (h: string) => (onHome ? h : `/${h}`);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 bg-bg transition-shadow duration-(--motion-duration-base)',
        scrolled && 'shadow-[0_1px_0_var(--color-rule)]',
      )}
    >
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
      >
        {nav.skip}
      </a>
      <div
        className={cn(
          container,
          'flex items-center justify-between gap-6 transition-[padding] duration-(--motion-duration-base) ease-(--motion-ease-out)',
          scrolled ? 'py-2' : 'py-3 md:py-5',
        )}
      >
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-[1.375rem] leading-none uppercase md:text-[1.75rem]"
          aria-label={`${nav.brand} — home`}
        >
          {nav.brand}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={href(l.href)}
                  className="relative inline-flex min-h-11 items-center text-body-s after:absolute after:bottom-2 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-(--motion-duration-fast) hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {path !== '/checkout' && (
            <ButtonLink href="/checkout" size="sm" className="hidden md:inline-flex">
              {nav.cta}
            </ButtonLink>
          )}
          <button
            type="button"
            className="inline-flex min-h-11 items-center px-1 text-body-s font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? nav.close : nav.menu}
          </button>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Sections"
            className="overflow-hidden border-t border-rule bg-bg lg:hidden"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: duration.base, ease: easing.out }}
          >
            <ul className={cn(container, 'py-3')}>
              {nav.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={href(l.href)}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-rule text-body-m font-semibold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 pb-2 md:hidden">
                <ButtonLink href="/checkout" className="w-full">
                  {nav.cta}
                </ButtonLink>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
