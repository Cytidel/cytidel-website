// Shared FAQ data, in three groups.
//
// - homeFaqs (platform + AI agents) is what the homepage shows, with matching
//   FAQPage JSON-LD.
// - faqs (all three groups) is the full list on /faq, also used for its
//   FAQPage JSON-LD. /faq renders each group under its own heading.
//
// Single source of truth: edit here, both surfaces stay in sync.

export interface FAQ {
  question: string;
  answer: string;
}

// The platform: from the Dec 2026 homepage copy draft.
export const platformFaqs: FAQ[] = [
  {
    question: 'What does Exposure Intelligence Operating System mean?',
    answer:
      'Cytidel connects vulnerability, threat-actor and supplier intelligence in one platform. Start with the priorities your security team needs to investigate, and build a more connected foundation for security and risk decisions as your use expands.',
  },
  {
    question: 'Does Cytidel replace our scanner?',
    answer:
      'Cytidel works alongside your scanner. It adds exploitation evidence, attacker context and supplier signals to help your team assess what deserves attention.',
  },
  {
    question: 'Do you need access inside our network?',
    answer:
      'You can use Cytidel’s external intelligence without deploying an agent inside your network. To assess your own backlog, you provide the relevant scanner output; supplier monitoring uses the supplier names you choose.',
  },
  {
    question: 'What does supplier monitoring actually tell us?',
    answer:
      'It flags relevant security reporting and ransomware leak-site claims for named suppliers, with sources for follow-up. A report about a supplier is a reason to investigate; it does not by itself confirm that your organisation is compromised.',
  },
];

// AI agents and outcomes: three answers from product, then the draft's
// approval question last.
export const agentFaqs: FAQ[] = [
  {
    question: "What do Cytidel's AI agents do?",
    answer:
      'They do the research an analyst would otherwise do by hand. Agents read the open web for early signs of a threat, look for independent sources that back it up, and build a timeline as the story develops. Every finding shows its sources and how well corroborated it is, so your team can check the reasoning.',
  },
  {
    question: 'What does “defenders get the outcome” mean in practice?',
    answer:
      'It means Cytidel follows a risk through to the fix. With Microsoft Defender connected, Cytidel checks your devices when an alert fires and shows which ones are affected. When the ServiceNow ticket is resolved, it checks those devices again and writes the result on the ticket. If the fix did not hold, the alert goes back to the top of your list.',
  },
  {
    question: 'Which tools does Cytidel connect to?',
    answer:
      "Alerts go to email, Microsoft Teams, Slack or a webhook. Device checks use Microsoft Defender, and fix confirmation uses ServiceNow. None of this is required: Cytidel's intelligence works without any connection, and connecting your tools adds the checks on your own devices.",
  },
  {
    question: 'Does the platform act without our approval?',
    answer:
      'Your team owns the response. Cytidel supplies intelligence and context; your people approve action, implement changes and verify the outcome.',
  },
];

// Getting started: the original /faq list, unchanged.
export const gettingStartedFaqs: FAQ[] = [
  {
    question: 'We already have Tenable / Qualys. Why do we need Cytidel?',
    answer:
      "Tenable and Qualys tell you what's vulnerable inside your environment. Cytidel tells you what's being exploited outside it — across thousands of sources including attacker forums, exploit repositories, social media, and threat actor campaigns. Your scanner shows you the backlog, once it has the signature. We tell you when a new zero-day drops, when exploit code appears in the wild, and when a vulnerability in your stack comes under active exploitation — often before your scanner can even see it. We work alongside the stack you already have, not instead of it.",
  },
  {
    question: "How does Cytidel's risk rating compare to Tenable VPR or Qualys TruRisk?",
    answer:
      "Tenable VPR and Qualys TruRisk prioritise within your scanned environment. Cytidel's risk rating tells you what attackers are doing with vulnerabilities right now — informed by exploitation evidence, proof-of-concept availability, threat actor activity, and live signals. Different purposes, and they work well together.",
  },
  {
    question: 'What data do we need to share?',
    answer:
      'None. Cytidel does not require access to your internal environment. Our intelligence engine is built on external data sources. Integration with your scanner or ticketing system is available when you are ready — but it is not a prerequisite.',
  },
  {
    question: 'How quickly can we get started?',
    answer:
      'Most teams are operational within 24 hours. Account creation takes minutes. We recommend starting with a demo so we can configure onboarding around your environment — the technology stack you care about and the suppliers you need to monitor.',
  },
  {
    question: 'We do not have the resource for another tool.',
    answer:
      "Cytidel doesn't add to the manual intelligence workload — it replaces it. Teams report saving 20+ hours per analyst per week on manual research and report production. The capacity comes back to your team for incident response, threat hunting, and the work that needs a human.",
  },
  {
    question: 'How is pricing structured?',
    answer:
      "Pricing is based on organisation size, not seat count. Every plan includes unlimited access for your security team. We will walk you through pricing on a call — bring your environment and the suppliers you need to monitor, and we'll show you what it looks like for you.",
  },
  {
    question: 'How do you track threat actors?',
    answer:
      "Cytidel's threat actor intelligence maps every known adversary to the CVEs in their arsenal, with full TTP context, alias tracking, and campaign history. When a threat actor starts targeting software you depend on, you know — with the evidence and the context to act. The full module is called Villain Vault, and the best way to see it work is in a demo.",
  },
  {
    question: 'Are you ISO 27001 certified?',
    answer:
      "Yes. Cytidel is ISO 27001:2022 certified. We've also designed the platform to support customers going through their own ISO 27001 assessments — automating intelligence gathering and mapping scans against current threat activity.",
  },
  {
    question: "We are an MSSP. Can we use Cytidel's intelligence?",
    answer:
      'Yes. Our OEM programme is live and already integrated with a partner product in market. We also have an MSSP programme available. Reach out to our partnerships team directly — these are strategic conversations that deserve a dedicated discussion.',
  },
];

// What the homepage shows (eight questions).
export const homeFaqs: FAQ[] = [...platformFaqs, ...agentFaqs];

// Everything, in page order. /faq uses this for its JSON-LD.
export const faqs: FAQ[] = [...platformFaqs, ...agentFaqs, ...gettingStartedFaqs];
