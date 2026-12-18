import type { ProductPageContent } from './types';

const sub =
  'A vulnerability becomes a business priority when you can explain why it matters. Cytidel connects emerging exploitation signals with attacker context, helping your team focus on investigation and remediation effort where it is needed.';

export const content: ProductPageContent = {
  seo: { title: 'Emerging Risks · Cytidel', description: sub },
  hero: {
    eyebrow: 'Emerging Risks',
    headline: ['See the signal.', 'Set the priority.'],
    sub,
    primaryCta: { label: 'See it on your own CVE backlog', href: '#how-it-works', location: 'Hero' },
    secondaryCta: { label: 'Request a demo', href: '/book-a-demo', location: 'Hero' },
    visualCaption: 'The evidence behind the priority.',
  },
  problem: {
    headline: 'The backlog grows. Your team’s time does not.',
    intro:
      'A severity score is the starting point. It does not show the full picture of exploit availability, attacker activity, and relevance to your technology. Cytidel brings that context into the investigation, so priorities have a reason behind them.',
    points: [
      {
        title: 'Severity is not the whole story.',
        body: 'Two vulnerabilities with similar scores can have different exploitation evidence. Your team needs that context before committing time.',
      },
      {
        title: 'Signals arrive in different places.',
        body: 'Advisories, exploit publications and attacker reporting rarely arrive as one useful answer. Connecting them by hand takes time away from action.',
      },
      {
        title: 'Priorities need to move.',
        body: 'New evidence can change what deserves attention. A backlog needs current intelligence as well as an initial score.',
      },
    ],
  },
  how: {
    headline: 'Your backlog. The attacker context it’s missing.',
    steps: [
      {
        title: 'Start with what you run.',
        body: 'Bring your scanner findings into Bulk Analyser or identify the products you depend on. Focus the intelligence on the technology your team is responsible for.',
      },
      {
        title: 'See what changes the priority.',
        body: 'Cytidel brings together exploitation evidence, exploit availability and known threat-actor associations. Risk Ratings help your team assess which findings deserve attention beyond their severity score.',
      },
      {
        title: 'Give the team a reason to act.',
        body: 'Use Smart Alerts and reports to share the finding and its supporting intelligence. Give the people investigating or remediating it the context behind the priority.',
      },
      {
        title: 'Confirm the fix.',
        body: 'Connect Microsoft Defender and ServiceNow. Cytidel checks your devices when an alert fires, and checks them again when the ticket is resolved, so you know the fix reached every device.',
      },
    ],
    notes: [
      { label: 'What you provide', body: 'Your scanner output, or the list of products you run.' },
      {
        label: 'What Cytidel adds',
        body: 'Exploitation evidence, exploit availability, known threat-actor associations and a Risk Rating for each finding.',
      },
      {
        label: 'What you get back',
        body: 'A ranked list with the evidence behind each priority, and an alert when that evidence changes.',
      },
    ],
    example: {
      label: 'An example',
      body: 'A team imports last quarter’s scan, with hundreds of findings rated critical. Cytidel shows which are being exploited now, which have public exploit code, and which are used by groups that target their sector. A Smart Alert tells the team when a new one appears on a product they run.',
    },
  },
  value: {
    headline: 'Put your security capacity where it counts.',
    outcomeLabel: 'With Cytidel',
    rows: [
      {
        title: 'Spend less time rebuilding the investigation.',
        today: 'Analysts search across sources to establish why a finding matters.',
        outcome:
          'Exploitation evidence and attacker context come together, reducing the research needed before your team can assess a finding.',
      },
      {
        title: 'Make remediation effort easier to justify.',
        today: 'Engineering and IT receive another priority competing for their time.',
        outcome: 'The request comes with supporting intelligence, helping teams weigh security work against other demands.',
      },
      {
        title: 'Explain what changed—and why you acted.',
        today: 'A new priority can mean rebuilding the explanation for leadership.',
        outcome:
          'Alerts and reports carry the supporting intelligence, so your team can show what changed and why it deserves attention.',
      },
    ],
  },
  why: {
    headline: 'See the actor behind the activity.',
    body: 'Threat Actor Intelligence, powered by Villain Vault, connects adversaries with the vulnerabilities and products they target. Together with Spotlight and Risk Ratings, it gives your team more context for deciding what matters now.',
    quote: {
      text: 'Cytidel has enhanced the efficiency of our security operations by 95%. It is like having an extra team member dedicated to vulnerability intelligence.',
      cite: '— Threat Intelligence Manager, An Post',
    },
    chips: ['ISO 27001:2022 certified', 'EU-hosted SaaS'],
  },
  questions: {
    headline: 'Five questions your security leadership should ask',
    items: [
      'Which of our priorities have current exploitation evidence?',
      'Where does attacker behaviour change the priority?',
      'How much analyst time goes into rebuilding the same context?',
      'How quickly do new signals reach the people who act?',
      'Can we explain why this finding matters now?',
    ],
    cta: { label: 'Bring these questions to your demo', href: '/book-a-demo', location: 'Questions' },
  },
  faqs: {
    headline: 'Frequently asked questions',
    items: [
      {
        question: 'What is Emerging Risks?',
        answer:
          'Emerging Risks brings vulnerability intelligence, exploitation signals and threat-actor context into security prioritisation. It helps teams assess what deserves attention as new evidence appears.',
      },
      {
        question: 'How is it different from a severity score?',
        answer:
          'Severity describes the characteristics and potential impact of a vulnerability. Cytidel adds evidence such as exploit availability, observed exploitation and known threat-actor associations to help your team assess the priority.',
      },
      {
        question: 'Does every finding have a named threat actor?',
        answer:
          'No. Actor association is one signal among several. A finding can warrant attention because of exploitation evidence or exploit availability even when no actor has been identified.',
      },
      {
        question: 'How does it fit with our scanner?',
        answer:
          'Keep using your scanner to identify vulnerabilities in your environment. Bulk Analyser adds Cytidel intelligence to scanner output, helping your team assess the findings with more context.',
      },
      {
        question: 'Can Cytidel tell us whether we are exposed?',
        answer:
          'Yes, when Microsoft Defender is connected. When an alert fires on a vulnerability, Cytidel checks your devices and shows which ones are affected. It checks again after each import, so the picture stays current. These checks only read from Defender. They do not change anything on your devices.',
      },
      {
        question: 'How do we know a fix worked?',
        answer:
          'When the ServiceNow ticket for a vulnerability is resolved, Cytidel checks your devices again and writes the result on the ticket. If the vulnerability is still there, or comes back later, the alert returns to the top of your list.',
      },
      {
        question: 'Do we have to connect our tools?',
        answer:
          'No. Risk Ratings, Smart Alerts and Bulk Analyser work from external intelligence and the products you tell us you run. Connecting Defender and ServiceNow adds the device check and the fix confirmation.',
      },
    ],
  },
  closing: {
    headline: 'Make your next priority easier to defend.',
    body: 'Bring the technology or backlog your team is working on. See how exploitation evidence and attacker context can change the investigation.',
    primaryCta: { label: 'See it on your own CVE backlog', href: '#how-it-works', location: 'Closing' },
    secondaryCta: { label: 'Request a demo', href: '/book-a-demo', location: 'Closing' },
  },
};
