import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing | Bigger Picture Digital",
  description:
    "Simple, transparent pricing for Sheffield restaurants, takeaways, and accommodation brands. Monthly rolling agreements, no setup fees, no long-term lock-in.",
};

const eyebrow = "block mb-3 uppercase tracking-[0.13em] text-[0.72rem] font-bold text-brand";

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
    <div className="min-h-screen site-bg">
      <main className="pt-6">

        {/* Page hero */}
        <section className="pt-[68px] pb-10">
          <div className="container">
            <p className={eyebrow}>Transparent pricing</p>
            <h1>
              Simple plans,
              <br />
              <span className="text-accent">no surprises.</span>
            </h1>
            <p className="mt-5 text-muted max-w-[56ch] leading-[1.75]">
              Monthly rolling agreements. No setup fees. No lock-in. You stay
              because the results keep improving — not because a contract forces
              you to.
            </p>
          </div>
        </section>

        {/* Pricing cards */}
        <section className="py-16 sm:py-[86px]">
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start max-w-[480px] sm:max-w-none mx-auto">
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`border rounded-[22px] p-[30px] bg-white flex flex-col gap-5 transition-[transform,box-shadow] duration-[220ms] hover:-translate-y-1 ${
                    plan.highlight
                      ? "border-brand shadow-[0_0_0_1px_#4338ca,0_22px_48px_rgba(15,23,42,0.14)] [background:linear-gradient(180deg,rgba(67,56,202,0.04)_0%,#ffffff_50%)]"
                      : "border-[#e4e9f5] shadow-[0_10px_28px_rgba(15,23,42,0.08)] hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-brand">
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[2.6rem] font-extrabold tracking-[-0.04em] text-ink leading-none">
                      {plan.price}
                    </span>
                    <span className="text-[0.9rem] text-muted">{plan.per}</span>
                  </div>
                  <p className="text-[0.9rem] text-muted leading-[1.65]">{plan.summary}</p>
                  <ul className="p-0 list-none flex flex-col gap-2.5 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[0.88rem] text-ink leading-[1.5]">
                        <span className="shrink-0 w-[18px] h-[18px] rounded-full bg-brand/10 text-brand text-[0.62rem] font-black flex items-center justify-center mt-[1px]">
                          ✓
                        </span>
                        {f}
                      </li>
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

        {/* FAQ */}
        <section className="py-16 sm:py-[86px] section-alt">
          <div className="container grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-9 items-start">
            <div>
              <p className={eyebrow}>Pricing FAQs</p>
              <h2>Questions about cost</h2>
              <p className="text-muted leading-[1.75] max-w-[67ch]">
                Everything you need to know before committing to anything.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {faqs.map((faq) => (
                <article
                  key={faq.q}
                  className="border border-[#e4e9f5] rounded-[14px] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-[border-color] duration-200 hover:border-[rgba(67,56,202,0.24)]"
                >
                  <h3 className="mb-2">{faq.q}</h3>
                  <p className="text-muted text-[0.9rem] leading-[1.7]">{faq.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-[86px]">
          <div className="container">
            <div
              className="rounded-3xl px-10 py-16 text-center shadow-[0_22px_48px_rgba(15,23,42,0.14)]"
              style={{ background: "linear-gradient(145deg, #111827 0%, #151a2e 100%)" }}
            >
              <p className="inline-flex items-center justify-center mb-3.5 px-3 py-1.5 rounded-full bg-white/10 uppercase tracking-[0.13em] text-[0.72rem] font-bold text-white/70">
                Still not sure?
              </p>
              <h2 className="text-white mx-auto max-w-[22ch]">
                Not sure which plan fits your venue?
              </h2>
              <p className="mx-auto mb-6 max-w-[52ch] text-[#b4bfd8] leading-[1.75]">
                Book a free 30-minute call and we will map the right setup for your
                venue size, goals, and budget. No sales pitch.
              </p>
              <Link href="/#contact" className="btn btn-white">
                Book a Free Call
              </Link>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#e4e9f5] py-7">
          <div className="container flex items-center justify-between gap-3.5 flex-wrap">
            <span className="font-bold text-[0.92rem]">Bigger Picture Digital</span>
            <span className="text-muted text-[0.82rem]">Sheffield, UK · Content strategy and analytics</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
