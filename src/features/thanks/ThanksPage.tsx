import { ORDER_KEY } from '@/features/checkout/api';
import { thanks } from '@/shared/content';
import { ButtonLink, Eyebrow, ShortPage } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

function savedOrderId(): string | undefined {
  try {
    return (JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? '{}') as { id?: string }).id;
  } catch {
    return undefined;
  }
}

// Só afirma pagamento quando o provedor devolve a referência (`ref` ou `session_id`). A liberação real vem do webhook.
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const paid = Boolean(ref || search.get('session_id'));
  const id = ref || savedOrderId();
  const email = search.get('email');

  if (!paid) {
    return (
      <ShortPage>
        <div className="max-w-[45rem]">
          <ShortPage.Item>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-3 display text-display-l">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-4 text-body-m text-muted">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <ShortPage>
      <div className="max-w-[45rem]">
        <ShortPage.Item>
          <Eyebrow>{thanks.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-3 display text-display-l">
          {thanks.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-4 text-body-m text-muted">
          <span role="status">{thanks.body(email)}</span>
        </ShortPage.Item>
        {id && (
          <ShortPage.Item as="p" className="mt-2 text-body-s font-semibold tabular-nums">
            {thanks.order(id)}
          </ShortPage.Item>
        )}
        <ShortPage.Item className="mt-7">
          <ButtonLink href="/access">{thanks.cta}</ButtonLink>
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-10 text-heading-s font-semibold">
          {thanks.stepsTitle}
        </ShortPage.Item>
        <ShortPage.Item as="ol" className="mt-4 space-y-3 text-body-m">
          {thanks.steps.map((s, i) => (
            <li key={s} className="flex gap-2">
              <span className="tabular-nums">{i + 1}.</span>
              {s}
            </li>
          ))}
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}
