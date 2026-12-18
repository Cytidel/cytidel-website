export interface Cta { label: string; href: string; /** third part of data-analytics, e.g. "Hero" */ location?: string }

export interface ProductPageContent {
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    /** one entry per line of the headline */
    headline: string[];
    sub: string;
    primaryCta: Cta;
    secondaryCta?: Cta;
    /** optional caption under the hero visual */
    visualCaption?: string;
  };
  problem: { headline: string; intro?: string; points: { title: string; body: string }[] };
  how: {
    headline: string;
    steps: { title: string; body: string }[];          // 3 or 4 steps; numbered 01.. by the template
    /** short labelled lines under the steps, e.g. "What you receive" */
    notes?: { label: string; body: string }[];
    /** one worked example, shown as a distinct block */
    example?: { label: string; body: string };
  };
  value: {
    headline: string;
    intro?: string;
    /** heading of the second column: "With Cytidel" or "The goal" */
    outcomeLabel: string;
    rows: { title: string; today: string; outcome: string }[];
  };
  why: { headline: string; body: string; quote?: { text: string; cite: string }; chips: string[] };
  questions: { headline: string; items: string[]; cta?: Cta };
  faqs: { headline: string; items: { question: string; answer: string }[] };
  closing: { headline: string; body: string; primaryCta: Cta; secondaryCta?: Cta };
}
