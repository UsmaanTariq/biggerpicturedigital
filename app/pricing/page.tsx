import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing | Bigger Picture Digital",
  description:
    "Simple, transparent pricing for Sheffield restaurants, takeaways, and accommodation brands. Monthly rolling agreements, no setup fees, no long-term lock-in.",
};

const plans = [
  {
    name: "Starter",
    price: "£497",
    per: "/ month",
    summary:
      "For venues that want consistent social content without committing to a full management system.",
    features: [
      "1 content shoot per month",
      "8 short-form videos (Reels / TikToks)",
      "Monthly content calendar",
      "Caption and hashtag strategy",
      "Monthly analytics summary",
    ],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Growth",
    price: "£897",
    per: "/ month",
    summary:
      "The complete operating system — strategy, production, live analytics, and monthly growth reviews.",
    features: [
      "2 content shoots per month",
      "16 short-form videos (Reels / TikToks)",
      "Full monthly content calendar",
      "Live Looker Studio dashboard",
      "Monthly growth review call",
      "Community management",
      "Caption and hashtag strategy",
    ],
    cta: "Most popular",
    highlight: true,
  },
  {
    name: "Scale",
    price: "£1,497",
    per: "/ month",
    summary:
      "High-volume content for brands ready to dominate their local market across multiple platforms.",
    features: [
      "4 content shoots per month",
      "30+ short-form videos",
      "Full calendar + reactive content",
      "Live dashboard with weekly reviews",
      "Full community management",
      "Paid social strategy (Meta / TikTok ads)",
      "Dedicated account lead",
    ],
    cta: "Book a call",
    highlight: false,
  },
];

const faqs = [
  {
    q: "Are there any setup fees?",
    a: "No. What you see is what you pay from month one. We absorb the onboarding cost because we are confident in the results we deliver.",
  },
  {
    q: "Can I change plan after starting?",
    a: "Yes — upgrade or downgrade at any monthly renewal point. We will adjust your next invoice accordingly, no admin fees.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "All plans are monthly rolling. No minimum term, no exit fee. We would rather keep your business month to month by showing results.",
  },
  {
    q: "Do you work outside Sheffield?",
    a: "Content shoots are currently Sheffield-based. Analytics, strategy, and planning can be delivered remotely anywhere in the UK.",
  },
];

export default function Pricing() {
  return (
    <div className="site-shell site-shell-modern">
      <main className="modern-main">

        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">Transparent pricing</p>
            <h1>
              Simple plans,
              <br />
              <span className="h1-accent">no surprises.</span>
            </h1>
            <p className="lead">
              Monthly rolling agreements. No setup fees. No lock-in. You stay
              because the results keep improving — not because a contract forces
              you to.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="pricing-grid">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`pricing-card${plan.highlight ? " pricing-card-highlight" : ""}`}
                >
                  <p className="pricing-name">{plan.name}</p>
                  <div className="pricing-price">
                    <span className="pricing-amount">{plan.price}</span>
                    <span className="pricing-per">{plan.per}</span>
                  </div>
                  <p className="pricing-summary">{plan.summary}</p>
                  <ul className="pricing-features">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Link
                    href="/#contact"
                    className={`btn${plan.highlight ? "" : " btn-ghost"}`}
                  >
                    {plan.cta}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container faq-container">
            <div>
              <p className="eyebrow">Pricing FAQs</p>
              <h2>Questions about cost</h2>
              <p className="section-copy">
                Everything you need to know before committing to anything.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <article key={faq.q} className="faq-item">
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta">
          <div className="container cta-box-simple">
            <p className="eyebrow eyebrow-light">Still not sure?</p>
            <h2>Not sure which plan fits your venue?</h2>
            <p>
              Book a free 30-minute call and we will map the right setup for your
              venue size, goals, and budget. No sales pitch.
            </p>
            <Link href="/#contact" className="btn btn-white">
              Book a Free Call
            </Link>
          </div>
        </section>

        <footer className="site-footer">
          <div className="container footer-inner">
            <span className="brand">Bigger Picture Digital</span>
            <span className="footer-copy">
              Sheffield, UK · Content strategy and analytics
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
}
