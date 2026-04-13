import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How We Work | Bigger Picture Digital",
  description:
    "A transparent breakdown of how Bigger Picture Digital runs content shoots, builds analytics dashboards, and reports performance for Sheffield restaurants and accommodation businesses.",
};

const eyebrow = "block mb-3 uppercase tracking-[0.13em] text-[0.72rem] font-bold text-brand";

const phases = [
  {
    number: "01",
    title: "Discovery Call",
    duration: "Week 1",
    summary: "Before we film anything we need to understand your business properly.",
    detail: [
      "We ask about your busiest services, seasonal peaks, what sets you apart, and who your ideal customer is.",
      "We audit your existing social presence — what has worked, what has flopped, and what your competitors are doing locally.",
      "We set clear goals together: follower growth, reach targets, enquiry volume, or something specific to your venue.",
      "You leave the call with a clear picture of what the first 30 days will look like.",
    ],
  },
  {
    number: "02",
    title: "Content Planning",
    duration: "Week 1–2",
    summary: "We build a content calendar before we pick up a camera.",
    detail: [
      "A monthly calendar mapped to your menu, offers, events, and the Sheffield calendar (student move-in, Freshers, Christmas market season, etc.).",
      "Hook frameworks for each content type — food reveals, behind-the-scenes, staff stories, offer announcements.",
      "Platform decisions: what goes on Instagram Reels, what goes on TikTok, and whether both make sense for your audience right now.",
      "Shot list for the first shoot so no time is wasted on the day.",
    ],
  },
  {
    number: "03",
    title: "Content Shoot",
    duration: "Monthly (or fortnightly)",
    summary: "We come to your venue, film, and handle everything from direction to editing.",
    detail: [
      "Shoot takes place at your venue — no studio hire, no logistics headache on your side.",
      "Filmed on iPhone 17 with gimbal stabilisation, LED lighting, and wireless audio for clean, professional results.",
      "Multiple pieces filmed per session: hero content, evergreen clips, and reactive material for fast-turnaround posts.",
      "Edited in CapCut with captions, sound, and branding applied — ready to post without you touching anything.",
    ],
  },
  {
    number: "04",
    title: "Publishing & Community",
    duration: "Ongoing weekly",
    summary: "Content goes out on a consistent schedule, not whenever someone remembers.",
    detail: [
      "Posts scheduled at optimal times for your audience based on your existing insight data.",
      "Captions written with engagement and discoverability in mind — not just filler text.",
      "Hashtag and location tagging strategy specific to Sheffield and your venue type.",
      "Replies and comment engagement handled so your page looks active and approachable.",
    ],
  },
  {
    number: "05",
    title: "Analytics & Dashboard",
    duration: "Live from day one",
    summary: "You get a live Looker Studio dashboard — not a PDF, not a screenshot.",
    detail: [
      "Dashboard built in Google Looker Studio, connected to your Instagram and TikTok accounts.",
      "Tracks reach, impressions, profile visits, follower change, saves, shares, and link taps — week by week.",
      "Always accessible via a private link. Share it with your business partner, your manager, or anyone who needs visibility.",
      "Updated automatically so the numbers you see are always current.",
    ],
  },
  {
    number: "06",
    title: "Monthly Growth Review",
    duration: "End of each month",
    summary: "We sit down (or jump on a call) and go through the numbers together.",
    detail: [
      "Walk through the dashboard: what grew, what didn't, and what the data says to change.",
      "Identify the highest-performing content so we make more of what's working.",
      "Adjust the next month's content plan based on results, not assumptions.",
      "You always know exactly where your social presence stands and what the plan is next.",
    ],
  },
];

const tools = [
  {
    name: "iPhone 17 + DJI OM 6",
    role: "Filming",
    desc: "Stabilised, high-resolution video without the bulk or cost of a camera crew.",
  },
  {
    name: "CapCut",
    role: "Editing",
    desc: "Fast, polished short-form edits with captions, sound design, and branding baked in.",
  },
  {
    name: "Google Looker Studio",
    role: "Analytics",
    desc: "Live dashboards that pull directly from your social accounts — no manual data entry.",
  },
  {
    name: "Notion",
    role: "Project Management",
    desc: "Your content calendar, shoot plan, and monthly review notes all in one shared workspace.",
  },
];

const faqs = [
  {
    q: "Do I need to be present for the shoot?",
    a: "Not necessarily. We can work independently once we know the space. Some clients prefer to be involved — that's fine too. We adapt to whatever works for your venue and schedule.",
  },
  {
    q: "How long before I see results?",
    a: "Reach and engagement data is visible from the first week. Meaningful follower growth and enquiry uplift typically show within 60–90 days of consistent posting. We'll be honest with you about what's realistic.",
  },
  {
    q: "What if I want to post things myself too?",
    a: "Absolutely encouraged. We handle the planned content so you never have a dead week, but anything spontaneous you want to post on top of that is always a good thing.",
  },
  {
    q: "Is there a minimum contract length?",
    a: "We work on monthly rolling agreements. No long-term lock-in. We'd rather earn your business month to month by showing results.",
  },
  {
    q: "Can I see the dashboard before signing up?",
    a: "Yes — we can show you a live example dashboard during the discovery call so you know exactly what you'll be getting.",
  },
];

export default function HowWeWork() {
  return (
    <div className="min-h-screen site-bg">
      <main className="pt-6">

        {/* Page hero */}
        <section className="pt-[68px] pb-10">
          <div className="container">
            <p className={eyebrow}>Transparent by design</p>
            <h1>
              How we build
              <br />
              <span className="text-accent">consistent social growth</span>
            </h1>
            <p className="mt-5 text-muted max-w-[56ch] leading-[1.75]">
              No black boxes and no generic monthly reports. This is the exact
              operating model we run with every client from onboarding to
              optimization.
            </p>
          </div>
        </section>

        {/* Roadmap */}
        <section className="py-16 sm:py-[86px]">
          <div className="container">
            <p className={eyebrow}>The process</p>
            <h2>Six phases, one accountable workflow</h2>
            <p className="text-muted leading-[1.75] max-w-[67ch]">
              Every client goes through this system regardless of size. This is
              how we keep quality high and outcomes predictable.
            </p>

            <div className="mt-12 flex flex-col">
              {phases.map((phase, i) => (
                <div key={phase.number} className="flex gap-5 mb-3.5 last:mb-0">
                  {/* Node: dot + connector line */}
                  <div className="flex flex-col items-center shrink-0 pt-[18px]">
                    <div
                      className="w-10 h-10 rounded-full text-white text-[0.74rem] font-extrabold tracking-[0.02em] flex items-center justify-center shrink-0 shadow-[0_0_0_5px_rgba(67,56,202,0.14)] relative z-[1]"
                      style={{ background: "linear-gradient(135deg, #4338ca 0%, #312e81 100%)" }}
                    >
                      {phase.number}
                    </div>
                    {i < phases.length - 1 && (
                      <div
                        className="w-[2px] flex-1 min-h-[14px] mt-1.5"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(67,56,202,0.3), rgba(67,56,202,0.06))",
                        }}
                      />
                    )}
                  </div>

                  {/* Body card */}
                  <div className="flex-1 border border-[#e4e9f5] rounded-2xl p-5 sm:px-6 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-[220ms] hover:border-[rgba(67,56,202,0.26)] hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)]">
                    <span className="inline-flex items-center h-[22px] rounded-full px-2.5 bg-brand/[0.08] text-brand text-[0.68rem] font-bold tracking-[0.08em] uppercase mb-2.5">
                      {phase.duration}
                    </span>
                    <h3 className="mb-1.5 text-[1.05rem]">{phase.title}</h3>
                    <p className="text-muted text-[0.9rem] leading-[1.7] mb-3.5">{phase.summary}</p>
                    <ul className="p-0 list-none flex flex-col gap-[7px]">
                      {phase.detail.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-[0.84rem] text-muted leading-[1.55]">
                          <span className="text-brand text-[0.75rem] font-bold shrink-0 mt-[1px]">→</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="py-16 sm:py-[86px] section-alt">
          <div className="container">
            <p className={eyebrow}>Tools &amp; stack</p>
            <h2>Lean tools that keep execution fast</h2>
            <p className="text-muted leading-[1.75] max-w-[67ch]">
              Every tool is selected for speed, transparency, and clean
              collaboration with your team.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {tools.map((tool) => (
                <article
                  key={tool.name}
                  className="border border-[#e4e9f5] rounded-2xl p-[22px] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-[transform,box-shadow,border-color] duration-[220ms] hover:-translate-y-[3px] hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)] hover:border-[rgba(67,56,202,0.26)]"
                >
                  <p className="block mb-1.5 uppercase tracking-[0.09em] text-[0.68rem] font-bold text-brand">
                    {tool.role}
                  </p>
                  <h3 className="mb-2">{tool.name}</h3>
                  <p className="text-muted text-[0.9rem] leading-[1.7]">{tool.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-[86px]">
          <div className="container grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-9 items-start">
            <div>
              <p className={eyebrow}>Common questions</p>
              <h2>Answers before we start</h2>
              <p className="text-muted leading-[1.75] max-w-[67ch]">
                If anything is unclear, we would rather answer it early than
                leave you guessing.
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
                Sheffield-based · no obligation
              </p>
              <h2 className="text-white mx-auto max-w-[22ch]">
                Ready to run this system for your venue?
              </h2>
              <p className="mx-auto mb-6 max-w-[52ch] text-[#b4bfd8] leading-[1.75]">
                Book a free 30-minute session and we will map your first 30-day
                content sprint together.
              </p>
              <Link href="/#contact" className="btn btn-white">
                Book Discovery Call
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
