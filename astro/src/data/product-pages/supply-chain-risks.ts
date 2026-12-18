import type { ProductPageContent } from './types';

const sub =
  'Keep watch on the suppliers your business depends on. Supplier Breach Monitoring brings reported incidents and supporting evidence to your team, so you can start the right conversation sooner.';

export const content: ProductPageContent = {
  seo: { title: 'Supply Chain Risks · Cytidel', description: sub },
  hero: {
    eyebrow: 'Supply Chain Risks',
    headline: ['Their breach.', 'Your business on the line.'],
    sub,
    primaryCta: { label: 'Request a demo', href: '/book-a-demo', location: 'Hero' },
    secondaryCta: { label: 'Check your coverage', href: '/supplier-monitoring-assessment', location: 'Hero' },
  },
  problem: {
    headline: 'Your next disruption may start outside your business.',
    intro: 'A supplier relationship creates dependency. Knowing what changed helps your team decide what deserves attention.',
    points: [
      { title: 'Between assessments', body: 'The risk conversation cannot stop when the questionnaire is complete.' },
      { title: 'Across teams', body: 'Procurement, security and service owners need a shared starting point.' },
      { title: 'Under pressure', body: 'An incident is the wrong time to begin assembling the facts.' },
    ],
  },
  how: {
    headline: 'A watchlist. A signal. Evidence to act on.',
    steps: [
      { title: 'Choose your suppliers', body: 'Add or upload supplier names, include aliases and set priorities.' },
      { title: 'Match the reports', body: 'Cytidel matches security reporting and ransomware leak-site claims to your list.' },
      { title: 'Get the evidence', body: 'Receive alerts with source evidence and available attacker context through your chosen channels.' },
    ],
    notes: [
      {
        label: 'What you receive',
        body: 'A supplier watchlist and incident alerts with the source behind each finding. Your team investigates and decides the response.',
      },
    ],
  },
  value: {
    headline: 'Spend less time searching. Start the right conversation.',
    outcomeLabel: 'With Cytidel',
    rows: [
      { title: 'Earlier follow-up', today: 'Awareness depends on disclosure.', outcome: 'Reported signals give you another way to start follow-up.' },
      { title: 'Less repetitive checking', today: 'People check sources individually.', outcome: 'Monitoring brings relevant reports together.' },
      { title: 'A clearer handover', today: 'Teams exchange headlines.', outcome: 'The source travels with the alert.' },
    ],
  },
  why: {
    headline: 'Put the supplier incident in context.',
    body: 'Cytidel connects supplier signals with Threat Actor Intelligence. Give your team more context for the questions that follow.',
    chips: ['ISO 27001:2022 certified', 'EU-hosted SaaS'],
  },
  questions: {
    headline: 'Where does your supplier oversight stop?',
    items: [
      'Which dependencies would interrupt our service?',
      'Who owns the first follow-up?',
      'What evidence would change our response?',
      'Who needs to know when a supplier is named?',
      'Can we explain the decision afterwards?',
    ],
    cta: { label: 'Check your coverage', href: '/supplier-monitoring-assessment', location: 'Questions' },
  },
  faqs: {
    headline: 'Frequently asked questions',
    items: [
      { question: 'What does the product monitor?', answer: 'Reported breaches and ransomware claims affecting named suppliers and software vendors.' },
      { question: 'Does an alert confirm we are compromised?', answer: 'No. It flags a report for investigation.' },
      { question: 'Does this replace supplier assessments?', answer: 'No. It adds monitoring between reviews.' },
      { question: 'Where do alerts go?', answer: 'Email, Teams, Slack or a webhook.' },
      {
        question: 'What does an alert contain?',
        answer:
          'The source report, why it was flagged, and the threat actor where one is named. It also lists the software mentioned in the report and tells you whether you use that software too.',
      },
    ],
  },
  closing: {
    headline: 'Start with the suppliers you cannot work without.',
    body: 'Bring your critical supplier list. See what your team would receive and how it could support the next decision.',
    primaryCta: { label: 'Request a demo', href: '/book-a-demo', location: 'Closing' },
    secondaryCta: { label: 'Check your coverage', href: '/supplier-monitoring-assessment', location: 'Closing' },
  },
};
