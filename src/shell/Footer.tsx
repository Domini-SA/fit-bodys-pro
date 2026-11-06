import { CONTACT, footer, nav } from '@/shared/content';
import { container } from '@/shared/design-system';
import { Link } from '@/shared/router';

export function Footer() {
  return (
    <footer className="bg-ink text-on-ink">
      <div className={`${container} py-12 md:py-14`}>
        <p className="display text-[1.5rem] leading-none uppercase">{nav.brand}</p>
        <ul className="mt-3 flex flex-wrap items-center gap-x-2 text-body-s">
          {footer.legal.map((l) => (
            <li key={l.href} className="flex items-center gap-2">
              <Link href={l.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {l.label}
              </Link>
              <span aria-hidden>·</span>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${CONTACT}`}
              className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {footer.contact}
            </a>
          </li>
        </ul>
        <p className="mt-2 max-w-[52rem] text-body-s text-on-ink/80">{footer.disclaimer}</p>
        <p className="mt-4 text-body-s text-on-ink/80">{footer.copyright}</p>
      </div>
    </footer>
  );
}
