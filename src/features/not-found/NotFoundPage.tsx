import { notFound } from '@/shared/content';
import { ButtonLink, Eyebrow } from '@/shared/design-system';

export function NotFoundPage() {
  return (
    <main
      id="content"
      className="mx-auto min-h-[calc(100svh-5rem)] w-full max-w-[90rem] px-4 pt-14 pb-20 md:px-8 md:pt-24 lg:px-16"
    >
      <Eyebrow>{notFound.eyebrow}</Eyebrow>
      <h1 className="mt-3 max-w-[44rem] display text-display-l">{notFound.title}</h1>
      <p className="mt-4 text-body-m text-muted">{notFound.body}</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">{notFound.home}</ButtonLink>
        <ButtonLink href="/access" variant="secondary">
          {notFound.library}
        </ButtonLink>
      </div>
    </main>
  );
}
