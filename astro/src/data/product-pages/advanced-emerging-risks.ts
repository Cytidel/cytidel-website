import type { ProductPageContent } from './types';

const sub =
  'AI is changing the pace of discovery and attack. Cytidel is developing AI-assisted analysis to help your team assess emerging signals earlier, focus investigation and keep people in control of what happens next.';

export const content: ProductPageContent = {
  seo: { title: 'Advanced Emerging Risks · Cytidel', description: sub },
  hero: {
    eyebrow: 'Advanced Emerging Risks',
    headline: ['The next signal cannot wait', 'for the next review.'],
    sub,
    primaryCta: { label: 'Talk to us', href: '/book-a-demo', location: 'Hero' },
    secondaryCta: { label: 'See the approach', href: '#how-it-works', location: 'Hero' },
  },
  problem: {
    headline: 'More findings. The same hours to make the call.',
    intro:
      'Faster discovery increases the pressure on teams to decide what matters. More information alone does not resolve that decision. The next step is analysis that helps people investigate earlier, with enough context to challenge the result.',
    points: [
      {
        title: 'Discovery can outpace assessment.',
        body: 'As new findings arrive, the investigation queue grows. Teams need help deciding where to look next.',
      },
      {
        title: 'Early signals are incomplete.',
        body: 'An emerging pattern is not proof of exploitation. Useful analysis needs to make that distinction clear.',
      },
      {
        title: 'Accountability stays with your team.',
        body: 'Security leaders still have to explain the priority. A model output should support that judgement, not bypass it.',
      },
    ],
  },
  how: {
    headline: 'From a rumour to something you can act on.',
    steps: [
      {
        title: 'Scout wide.',
        body: 'Agents read the open web around the clock for signs of a threat taking shape: security news, researcher write-ups, vendor posts and social chatter. Often there is no CVE yet.',
      },
      {
        title: 'Go deeper.',
        body: 'When something looks real, the agents look for more sources, check them against each other and build a timeline as the story develops.',
      },
      {
        title: 'Show how sure we are.',
        body: 'Each risk carries an evidence stage: rumoured, corroborated or confirmed. You see the sources behind it, and whether the vendor is in your inventory.',
      },
      {
        title: 'Give you something to act on.',
        body: 'You get the indicators to block or hunt for, such as IP addresses and domains. Your team decides what happens next.',
      },
    ],
    notes: [
      { label: 'What you provide', body: 'The vendors and products you run. There is nothing to install.' },
      {
        label: 'What the agents analyse',
        body: 'Public reporting on vulnerabilities with no CVE yet, CVEs that are suddenly being exploited or widely discussed, and malicious software packages.',
      },
      {
        label: 'What you get back',
        body: 'A risk with its evidence stage, sources and timeline, whether you run the affected product, and the indicators to act on.',
      },
    ],
    example: {
      label: 'An example',
      body: "A researcher posts about a login bypass in a VPN appliance. There is no CVE. Cytidel's agents pick it up and record it as rumoured. Two days later a second researcher reproduces it and exploit code appears, so the risk moves to corroborated and your team sees that you run the appliance. When the vendor publishes an advisory the risk is confirmed, and it lists the IP addresses seen scanning for the flaw.",
    },
  },
  value: {
    headline: 'Give your team more room to act.',
    intro: 'Advanced Emerging Risks is being developed around three business outcomes.',
    outcomeLabel: 'The goal',
    rows: [
      {
        title: 'Start the investigation before the escalation.',
        today: 'Developing threats compete with an already full investigation queue.',
        outcome:
          'Surface signals worth investigating earlier, giving your team more time to assess their relevance before an urgent escalation.',
      },
      {
        title: 'Reserve expert time for expert judgement.',
        today: 'Analysts spend valuable time connecting changing signals manually.',
        outcome:
          'Use AI-assisted analysis to support that work, leaving more capacity to challenge findings and decide what matters.',
      },
      {
        title: 'Give people a clearer basis for action.',
        today: 'An analytical result can create another question about what to trust.',
        outcome:
          'Distinguish evidence, inference and uncertainty so your team can assess the reasoning before approving action.',
      },
    ],
  },
  why: {
    headline: 'Built on intelligence about attacker behaviour.',
    body: 'Cytidel’s Threat Actor Intelligence connects adversaries with the vulnerabilities and products they target. That foundation informs the development of Advanced Emerging Risks: AI-assisted analysis with attacker context at its core.',
    chips: ['ISO 27001:2022 certified', 'EU-hosted SaaS'],
  },
  questions: {
    headline: 'Five questions to bring to the conversation',
    items: [
      'Which decisions would benefit from earlier analysis?',
      'What evidence would your team need to trust a finding?',
      'How should observed facts and inferences be distinguished?',
      'Who approves action, and who verifies the outcome?',
      'What data and model controls would your organisation require?',
    ],
    cta: { label: 'Talk to us', href: '/book-a-demo', location: 'Questions' },
  },
  faqs: {
    headline: 'Frequently asked questions',
    items: [
      {
        question: 'What is Advanced Emerging Risks?',
        answer:
          'It is Cytidel’s developing AI-assisted extension for assessing emerging risk. The direction is to help security teams identify signals worth investigating earlier, with people accountable for the decisions that follow.',
      },
      {
        question: 'How does it differ from Emerging Risks?',
        answer:
          'Emerging Risks uses vulnerability intelligence, exploitation signals and threat-actor context to support current priorities. Advanced Emerging Risks is the developing extension focused on using AI-assisted analysis to help assess what may deserve investigation next.',
      },
      {
        question: 'Is it available today?',
        answer:
          'Contact Cytidel to discuss the current development stage and which capabilities can be demonstrated. Availability and scope will be confirmed for your enquiry.',
      },
      {
        question: 'Will it act without our approval?',
        answer:
          'The intended model keeps people responsible for decisions and action. It is not a promise of autonomous remediation.',
      },
      {
        question: 'What counts as an emerging risk?',
        answer:
          'A threat that is still taking shape. That can be a vulnerability being discussed before it has a CVE, a CVE that is suddenly being exploited or widely discussed, or a malicious software package.',
      },
      {
        question: 'Where do the agents look?',
        answer:
          'Security news, researcher write-ups, vendor advisories, code repositories and social channels. They start wide, then go deeper on anything that looks real, looking for independent sources that confirm or contradict it.',
      },
      {
        question: 'How do we know how much to trust a risk?',
        answer:
          'Every risk carries an evidence stage: rumoured, corroborated or confirmed. You can see the sources behind it and a timeline of what changed, and the stage moves as new evidence arrives.',
      },
      {
        question: 'What can we do with an emerging risk?',
        answer:
          'Each risk shows whether the vendor is in your inventory, and gives you the indicators to act on, such as IP addresses and domains to block or hunt for. Your team decides what to do with them.',
      },
    ],
  },
  closing: {
    headline: 'What would earlier insight change for your team?',
    body: 'Bring the decisions that take too long today. Talk to Cytidel about Advanced Emerging Risks and the evidence your team would need to act with confidence.',
    primaryCta: { label: 'Talk to us', href: '/book-a-demo', location: 'Closing' },
    secondaryCta: { label: 'See Emerging Risks', href: '/emerging-risks', location: 'Closing' },
  },
};
