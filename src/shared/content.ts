/*
 * Todo o texto do site (en-US, regra do projeto: copy em inglês, USD, só cartão).
 * Itens que o Figma marca como HIPÓTESE / A CONFIRMAR / PROPOSTO receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar.
 */

export const PRICE = '$117'; // FICTÍCIO — preço US$117 (3× o valor base) ainda a confirmar pelo cliente
export const PRICE_USD = '$117 USD';
export const PRICE_A11Y = '117 US dollars';
export const PRODUCT = 'The Coach Kit'; // FICTÍCIO — título proposto
export const BRAND = 'FitBodys Pro';
export const CONTACT = 'hello@fitbodys.pro'; // FICTÍCIO — e-mail de contato
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto
export const UPDATE_MONTHS = 12; // FICTÍCIO — atualizações propostas

export type Weight = 25 | 20 | 15 | 10 | 5;
export type Marker = Weight | 'steel' | 'ink';

export const plates: { w: Weight; module: string; legend: string }[] = [
  { w: 25, module: 'Intake', legend: 'Intake & readiness screen' },
  { w: 20, module: 'Program', legend: '12-week program builder' },
  { w: 15, module: 'Check-in', legend: 'Weekly check-in + dashboard' },
  { w: 10, module: 'Scripts', legend: '30 client message scripts' },
  { w: 5, module: 'Pricing', legend: 'Pricing calculator + videos' },
];

export const nav = {
  brand: BRAND,
  links: [
    { href: '#inside', label: 'What’s inside' },
    { href: '#how', label: 'How it works' },
    { href: '#license', label: 'License' },
    { href: '#faq', label: 'FAQ' },
  ],
  cta: `Get the kit — ${PRICE}`,
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to content',
};

export const cta = `Get the Coach Kit — ${PRICE}`;

export const hero = {
  eyebrow: ['The Coach Kit', 'For personal trainers'],
  eyebrowShort: ['The Coach Kit', 'For trainers'],
  title: ['Stop rebuilding', 'your coaching', 'system every', 'Monday.'],
  body: 'Intake, 12-week programming and weekly check-ins — one kit you pay for once and brand as your own.',
  bodyShort: 'Intake, 12-week programs and check-ins. Pay once, brand it as yours.',
  meta: [`Pay once · ${REFUND_DAYS}-day refund`, 'PDF · Google Sheets · Excel · 3 setup videos'],
  barLabel: 'A barbell loaded with five plates, one for each module of the kit.',
};

export const paymentFailed = {
  title: 'Payment didn’t go through. No charge was made.',
  retry: 'Try again',
  dismiss: 'Dismiss',
};

export const problem = {
  title: ['You know how to train.', 'The admin is what eats your week.'],
  items: [
    {
      title: 'Intake lives in your notes app.',
      body: 'Health history, goals and injuries end up in five places — and you ask the same questions twice.',
    },
    {
      title: 'Programs get rebuilt every block.',
      body: 'You copy last month’s sheet, fix the formulas and hope the progression still makes sense.',
    },
    {
      title: 'Check-ins are scattered.',
      body: 'Texts, voice notes and photos — but no single view of how the client is actually doing.',
    },
  ],
};

export type KitItem = { title: string; sub: string; marker: Marker };

export const inside = {
  title: 'What’s inside the Coach Kit',
  items: [
    { title: 'Coaching System Guide (~60 pages)', sub: 'PDF · onboarding to renewal', marker: 25 },
    { title: 'Client Intake & Readiness Screen', sub: 'Fillable PDF + Google Forms', marker: 25 },
    { title: '12-Week Program Builder', sub: 'Google Sheets + Excel · auto-progression', marker: 20 },
    { title: 'Weekly Check-in + Progress Dashboard', sub: 'Sheets + Forms', marker: 15 },
    { title: '30 Client Message Scripts', sub: 'PDF + Doc · bonus', marker: 10 },
    { title: 'Package Pricing Calculator', sub: 'Google Sheets · bonus', marker: 5 },
    { title: '3 setup videos (5–8 min)', sub: 'Streaming + download · bonus', marker: 5 },
    {
      title: `Commercial licence + ${UPDATE_MONTHS} months of updates`,
      sub: 'Use with your own clients, with your logo',
      marker: 'ink',
    },
  ] satisfies KitItem[],
};

export const sample = {
  title: 'Look inside before you buy',
  tabsLabel: 'Kit preview',
  tabs: [
    {
      id: 'program',
      w: 20 as Weight,
      label: '12-Week Program Builder',
      caption: 'Sample: 12-Week Program Builder — Block 1, Week 2 (illustrative data).',
      head: ['Exercise', 'Sets × reps', 'Load', 'RPE'],
      rows: [
        ['Back squat', '4 × 6', '70% 1RM', '7'],
        ['Romanian deadlift', '3 × 8', '60 kg', '7'],
        ['Split squat', '3 × 10 / leg', '2 × 16 kg', '8'],
        ['Plank', '3 × 40 s', '—', '6'],
      ],
      note: 'Next week’s loads update from the client’s Friday check-in.',
    },
    {
      id: 'intake',
      w: 25 as Weight,
      label: 'Client Intake',
      caption: 'Sample: Client Intake & Readiness Screen — page 2 (illustrative data).',
      head: ['Field', 'Client answer', 'You see', 'Flag'],
      rows: [
        ['Main goal', 'Run a 10K, lose 4 kg', 'Goal + deadline', '—'],
        ['Training age', '2 years, 3×/week', 'Starting block', '—'],
        ['Injuries', 'Left knee, 2024', 'Exercise swaps', 'Review'],
        ['Readiness', '1 “yes” answer', 'Ask for clearance', 'Refer'],
      ],
      note: 'The readiness screen flags answers to follow up on. It does not replace a medical clearance or the official PAR-Q+.',
    },
    {
      id: 'checkin',
      w: 15 as Weight,
      label: 'Check-in Dashboard',
      caption: 'Sample: Weekly Check-in + Progress Dashboard — week 6 (illustrative data).',
      head: ['Metric', 'This week', 'Last week', 'Trend'],
      rows: [
        ['Sessions done', '3 / 3', '2 / 3', '↑'],
        ['Avg. sleep', '7.1 h', '6.4 h', '↑'],
        ['Bodyweight', '78.2 kg', '78.9 kg', '↓'],
        ['Energy (1–5)', '4', '3', '↑'],
      ],
      note: 'The client fills a 2-minute form on Friday; the dashboard updates itself.',
    },
  ],
};

export const how = {
  title: 'One week with the kit',
  intro: 'The same loop for every client, from the first message to the Friday check-in.',
  days: [
    { day: 'Mon', w: 25 as Weight, title: 'Send the intake', body: 'One link. Answers land in one sheet.' },
    { day: 'Tue', w: 20 as Weight, title: 'Build the block', body: 'Pick a template, set the 1RMs, done.' },
    { day: 'Wed', w: 10 as Weight, title: 'Message with scripts', body: 'Welcome, missed session, plateau.' },
    { day: 'Thu', w: 5 as Weight, title: 'Price the package', body: 'Hours, costs, income goal → a price.' },
    { day: 'Fri', w: 15 as Weight, title: 'Read the check-in', body: 'Next week’s loads update on their own.' },
  ],
};

export const license = {
  title: 'Your clients. Your logo.',
  body: 'The commercial licence covers use with your own paying clients. Put your logo on every template; clients never see ours.',
  yes: [
    'Use with all your paying clients',
    'Add your logo and colours',
    'Edit every sheet, form and script',
    `Free updates for ${UPDATE_MONTHS} months`,
  ],
  no: ['Resell or share the kit itself', 'Publish the templates as your product'],
  link: 'Read the full licence',
};

export const audience = {
  title: 'Who it’s for',
  yes: {
    title: 'For you if',
    items: [
      'Independent trainers and online coaches with 1–40 clients',
      'You want one system you own — not another monthly app',
      'You’re fine in Google Sheets or Excel (videos cover the rest)',
      'You want your logo on everything clients see',
    ],
  },
  no: {
    title: 'Not for you if',
    items: [
      'You need a full client app with chat and payments',
      'You’re looking for workout plans to sell as-is',
      'You need medical or physiotherapy forms',
    ],
  },
};

// FICTÍCIO — autor ainda a confirmar. Nome, certificação e bio são placeholders de tom final; sem foto até ter uma real.
export const author = {
  title: 'Who made it',
  name: 'Dana Whitfield, CSCS',
  role: 'Strength coach · 11 years running a 1:1 and online roster',
  bio: 'Dana built this system for her own studio: the intake she sends on day one, the sheet she programs every block in and the Friday form her clients actually fill. The kit is that folder, cleaned up and made editable.',
  photo: 'Author photo — to be provided',
};

export const pricing = {
  title: 'One kit. Pay once.',
  tagLabel: 'One-time payment',
  tagSub: `One-time payment · card only · ${REFUND_DAYS}-day refund`,
  refund: `${REFUND_DAYS}-day refund, no questions asked. If it’s not for you, email us within ${REFUND_DAYS} days for a full refund.`,
};

export const faq = {
  title: 'Questions',
  items: [
    {
      q: 'Can I use it with my paying clients?',
      a: 'Yes. The licence covers use with your own clients, with your logo on every template.',
    },
    {
      q: 'Do I need Excel?',
      a: 'No. Every sheet works in Google Sheets for free. Excel versions are included if you prefer them.',
    },
    {
      q: 'Does the intake replace a medical clearance?',
      a: 'No. The readiness screen helps you spot answers to follow up on. It does not replace a medical clearance or the official PAR-Q+.',
    },
    {
      q: 'How do I get the files?',
      a: 'Right after payment we email you a receipt and a sign-in link to your library. Google Sheets open with “make a copy”; everything else downloads.',
    },
    {
      q: 'What if it’s not for me?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund you in full. No questions asked.`,
    },
  ],
};

export const finalCta = { title: ['Load the bar once.', 'Run every client from it.'] };

export const footer = {
  legal: [
    { href: '/legal/terms', label: 'Terms' },
    { href: '/legal/privacy', label: 'Privacy' },
    { href: '/legal/refund', label: 'Refund policy' },
    { href: '/legal/license', label: 'License' },
  ],
  contact: `Contact: ${CONTACT}`,
  disclaimer:
    'Payments by 2thx · card only · prices in USD. Not medical advice. The kit does not replace a medical clearance or the official PAR-Q+.',
  copyright: '© 2026 fitbodys.pro',
};

export const stickyBar = { price: PRICE, cta: 'Get the kit' };

export const checkout = {
  brand: '2thx · Secure checkout',
  back: '← Back to the kit',
  order: 'Order',
  includes: '7 files · licence · 12 months of updates',
  body: 'You’ll pay on the secure hosted checkout (2thx · Stripe). Card details never pass through this site, and your receipt arrives by email.',
  pay: `Pay ${PRICE}`,
  opening: 'Opening secure checkout…',
  terms: ['By paying you agree to the ', 'terms', ' and the ', 'refund policy', '.'],
  note: 'Card only. Payments processed by 2thx. Prices in USD.',
  error: 'We couldn’t open the secure checkout. No charge was made — please try again in a moment.',
};

export const thanks = {
  eyebrow: 'Order confirmed',
  title: 'Thank you — your kit is ready.',
  body: (email: string | null) =>
    `We sent a receipt and a sign-in link to ${email ?? 'your email'}. The link opens your library; it works for 24 hours and you can ask for a new one anytime.`,
  order: (ref: string) => `Order ${ref}`,
  cta: 'Open your library',
  stepsTitle: 'Next steps',
  steps: [
    'Open the Coaching System Guide (start with chapter 1).',
    'Make a copy of the 12-Week Program Builder in Google Sheets.',
    'Watch setup video 1 (6 min) and send your first intake form.',
  ],
  // Sem a referência devolvida pelo provedor não há como afirmar que houve pagamento (mesma regra do gta-vi).
  none: {
    eyebrow: 'No order found',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, check your email for the receipt — or open your library with the email you used at checkout.',
    cta: 'Back to the kit',
  },
};

export type LibraryItem = { title: string; sub: string; marker: Marker };

export const access = {
  title: 'Your library',
  signIn: {
    body: 'Enter the email you used at checkout and we’ll send you a sign-in link. No password needed.',
    label: 'Email',
    placeholder: 'you@example.com',
    submit: 'Send me a sign-in link',
    sending: 'Sending…',
    error: 'Enter the email you used at checkout.',
    note: 'Link expired? Request a new one here — your purchase is safe.',
  },
  // Mensagem genérica após o envio: nunca revela se um e-mail comprou (critério de aceite do 06).
  sent: {
    title: 'Check your inbox.',
    body: (email: string) =>
      `If ${email} has a purchase, a sign-in link is on its way. Open it on this device to see your library.`,
    demo: 'Open the demo link',
    other: 'Use a different email',
  },
  expired: {
    title: 'That link has expired.',
    body: 'Sign-in links last 24 hours. Ask for a new one — it takes a few seconds and your purchase is safe.',
    cta: 'Send me a new link',
  },
  empty: {
    title: 'Your files are being prepared.',
    body: 'This page refreshes automatically — usually in under a minute. If nothing changes after 10 minutes, reply to your receipt email.',
    checking: 'Checking again in a few seconds…',
  },
  library: {
    signedIn: (email: string) => `Signed in as ${email} · v1.0 · updated 2026-10-31`, // FICTÍCIO — versão e data
    signOut: 'Sign out',
    download: 'Download',
    copy: 'Make a copy',
    preparing: 'Preparing…',
    ready: 'Ready ✓',
    failed: 'Failed — retry',
    items: [
      { title: 'Coaching System Guide', sub: 'PDF · v1.0', marker: 25 },
      { title: 'Client Intake & Readiness Screen', sub: 'PDF + Google Forms copy link', marker: 25 },
      { title: '12-Week Program Builder', sub: 'Google Sheets copy link + Excel', marker: 20 },
      { title: 'Weekly Check-in + Progress Dashboard', sub: 'Sheets + Forms', marker: 15 },
      { title: '30 Client Message Scripts', sub: 'PDF + Doc', marker: 10 },
      { title: 'Package Pricing Calculator', sub: 'Google Sheets copy link', marker: 5 },
      { title: 'Setup videos 1–3', sub: 'MP4 · stream or download', marker: 5 },
    ] satisfies LibraryItem[],
    changelog: `Changelog — v1.0 (2026-10-31): first release. Updates for ${UPDATE_MONTHS} months are free; we email you when a new version is out.`, // FICTÍCIO
  },
};

export const notFound = {
  eyebrow: '404',
  title: 'This page isn’t on the program.',
  body: 'The link may be old or mistyped.',
  home: 'Back to the home page',
  library: 'Go to my library',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated October 31, 2026';

// FICTÍCIO — textos legais-modelo; revisão jurídica e o disclaimer de saúde final ficam com o cliente (09).
export const legal: Record<string, LegalDoc> = {
  '/legal/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: a guide, spreadsheets, forms, scripts and setup videos, delivered through your online library.`,
      },
      {
        h: 'Licence',
        p: 'Your purchase includes the commercial licence described on the License page: use with your own clients, with your own branding.',
      },
      {
        h: 'Not medical advice',
        p: 'The kit is a business and programming tool for qualified fitness professionals. It is not medical advice and does not replace a medical clearance or the official PAR-Q+.',
      },
      {
        h: 'Updates',
        p: `We provide new versions of the kit for ${UPDATE_MONTHS} months after purchase at no extra cost, delivered to the same library.`,
      },
      {
        h: 'Payments',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about these terms: ${CONTACT}.` },
    ],
  },
  '/legal/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and name, to deliver the kit and send your receipt. Card details are handled entirely by our payment processor, 2thx.',
      },
      {
        h: 'No third-party cookies',
        p: 'We count page views and clicks on the buy button with privacy-friendly analytics that do not use third-party cookies.',
      },
      {
        h: 'Your clients’ data',
        p: 'The templates live in your own Google account or computer. We never see what you or your clients type into them.',
      },
      { h: 'Emails', p: 'We send sign-in links, your receipt and kit updates. No newsletters unless you opt in.' },
      { h: 'Your rights', p: `Ask for a copy of your data or for its deletion at any time: ${CONTACT}.` },
    ],
  },
  '/legal/refund': {
    eyebrow: 'Refund policy',
    title: `${REFUND_DAYS}-day refund, no questions asked`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `If the kit isn’t for you, email ${CONTACT} within ${REFUND_DAYS} days of purchase with the email you used at checkout.`,
      },
      { h: 'No forms, no interview', p: 'We don’t ask why. You’ll get a confirmation within two business days.' },
      {
        h: 'Back to your card',
        p: 'The refund goes back to the same card. Depending on your bank, it can take 5–10 business days to appear.',
      },
      { h: 'Access after a refund', p: 'Your library and the commercial licence end once the refund is processed.' },
    ],
  },
  '/legal/license': {
    eyebrow: 'License',
    title: 'Commercial licence',
    updated: UPDATED,
    sections: [
      {
        h: 'Use with your own clients',
        p: 'You may use every template, form, sheet and script with any number of your own paying clients, online or in person.',
      },
      {
        h: 'White-label',
        p: 'You may add your logo, colours and business name, and remove ours, on anything your clients see.',
      },
      {
        h: 'Small studios',
        p: 'One licence covers one coach. Studios with 2–5 trainers need one licence per trainer who uses the kit.',
      },
      {
        h: 'What is not allowed',
        p: 'Reselling, sharing or publishing the kit or its templates as a product of your own, in whole or in part.',
      },
    ],
  },
};
