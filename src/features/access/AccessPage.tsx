import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent } from 'react';

import { access, type LibraryItem } from '@/shared/content';
import { Button, ButtonLink, cn, ContentRow, ShortPage } from '@/shared/design-system';
import { duration, easing, libraryItem, libraryList } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'empty' | 'library';

/**
 * Estados de demonstração por URL: ?token=demo (link válido), ?token=expired, ?order=pending, ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'alex@example.com');
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  // A sessão é relida a cada render: o link mágico pode tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'empty';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.reduced } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && <Sent email={sentTo} onBack={() => setSentTo(null)} />}
        {view === 'expired' && <Expired />}
        {view === 'empty' && <Empty />}
        {view === 'library' && current && (
          <Library
            session={current}
            failDownloads={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function Title() {
  return (
    <ShortPage.Item as="h1" className="display text-display-l">
      {access.title}
    </ShortPage.Item>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <ShortPage>
      <div className="max-w-[30rem]">
        <Title />
        <ShortPage.Item as="p" className="mt-4 text-body-m text-muted">
          {access.signIn.body}
        </ShortPage.Item>
        <ShortPage.Item>
          <form noValidate onSubmit={submit} className="mt-6">
            <label htmlFor={id} className="mb-2 block label text-[0.75rem]">
              {access.signIn.label}
            </label>
            <input
              id={id}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={access.signIn.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-err` : `${id}-note`}
              disabled={sending}
              className={cn(
                'block min-h-12 w-full rounded-sm border bg-surface px-4 text-body-m transition-[border-color,box-shadow] duration-(--motion-duration-fast) placeholder:text-muted focus:border-focus focus:shadow-[0_0_0_1px_var(--color-focus)] focus:outline-none disabled:bg-disabled-bg disabled:text-disabled-text',
                error ? 'border-error shadow-[0_0_0_1px_var(--color-error)]' : 'border-rule',
              )}
            />
            <AnimatePresence>
              {error && (
                <motion.p
                  id={`${id}-err`}
                  className="mt-2 text-body-s text-error"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: duration.fast }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
            <Button type="submit" disabled={sending} aria-busy={sending} className="mt-6 w-full sm:w-auto">
              {sending ? access.signIn.sending : access.signIn.submit}
            </Button>
            <p id={`${id}-note`} className="mt-4 text-body-s text-muted">
              {access.signIn.note}
            </p>
          </form>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Sent({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <ShortPage>
      <div className="max-w-[36rem]">
        <Title />
        <ShortPage.Item as="p" className="mt-6 text-heading-s font-semibold">
          {access.sent.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-2 text-body-m text-muted">
          <span role="status">{access.sent.body(email)}</span>
        </ShortPage.Item>
        <ShortPage.Item className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
          <Button variant="secondary" onClick={onBack}>
            {access.sent.other}
          </Button>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

function Expired() {
  return (
    <ShortPage>
      <div className="max-w-[36rem]">
        <Title />
        <ShortPage.Item as="p" className="mt-6 text-heading-s font-semibold">
          {access.expired.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-2 text-body-m text-muted">
          {access.expired.body}
        </ShortPage.Item>
        <ShortPage.Item className="mt-7">
          <ButtonLink href="/access">{access.expired.cta}</ButtonLink>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

// Demonstração: na primeira verificação (10 s) os arquivos "chegam" e a biblioteca abre.
function Empty() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'alex@example.com');
      navigate('/access', { replace: true });
    }, 10_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <ShortPage>
      <Title />
      <ShortPage.Item className="mt-6 max-w-[52rem] rounded-sm border-2 border-rule bg-surface px-5 py-5 md:px-6">
        <p className="text-heading-s font-semibold">{access.empty.title}</p>
        <p className="mt-1 text-body-s text-muted">{access.empty.body}</p>
        <p className="mt-3 text-body-s text-muted" role="status">
          {access.empty.checking}
        </p>
      </ShortPage.Item>
    </ShortPage>
  );
}

function Library({
  session,
  onSignOut,
  failDownloads,
}: {
  session: Session;
  onSignOut: () => void;
  failDownloads: boolean;
}) {
  return (
    <ShortPage>
      <Title />
      <ShortPage.Item className="mt-3 flex flex-wrap items-center gap-x-3 text-body-s text-muted">
        <span>{access.library.signedIn(session.email)}</span>
        <button type="button" onClick={onSignOut} className="min-h-11 underline underline-offset-4 hover:text-ink">
          {access.library.signOut}
        </button>
      </ShortPage.Item>
      <motion.ul variants={libraryList} className="mt-2 max-w-[52rem]">
        {access.library.items.map((it) => (
          <motion.li key={it.title} variants={libraryItem}>
            <ContentRow
              marker={it.marker}
              title={it.title}
              sub={it.sub}
              action={<Download item={it} fail={failDownloads} />}
            />
          </motion.li>
        ))}
      </motion.ul>
      <ShortPage.Item as="p" className="mt-5 max-w-[52rem] text-body-s text-muted">
        {access.library.changelog}
      </ShortPage.Item>
    </ShortPage>
  );
}

function Download({ item, fail }: { item: LibraryItem; fail: boolean }) {
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready' | 'failed'>('idle');

  function run() {
    if (status === 'preparing') return;
    setStatus('preparing');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'ready'), 1100);
  }

  const text = {
    idle: access.library.download,
    preparing: access.library.preparing,
    ready: access.library.ready,
    failed: access.library.failed,
  }[status];

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={run}
      aria-label={`${access.library.download}: ${item.title}`}
      className={cn(
        'min-w-[7.5rem] px-4',
        status === 'failed' && 'border-error text-error',
        status === 'ready' && 'border-success text-success',
      )}
    >
      <span className="sr-only" aria-live="polite">
        {status !== 'idle' ? text : ''}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-hidden
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: duration.fast, ease: easing.out }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
