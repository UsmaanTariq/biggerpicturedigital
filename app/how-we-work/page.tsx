import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How We Work | Bigger Picture Digital",
  description:
    "A transparent breakdown of how Bigger Picture Digital runs content shoots, builds analytics dashboards, and reports performance for Sheffield restaurants and accommodation businesses.",
};

const phases = [
  {
    number: "01",
    title: "Discovery Call",
    duration: "Week 1",
    summary:
      "Before we film anything we need to understand your business properly.",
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
    summary:
      "We build a content calendar before we pick up a camera.",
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
    summary:
      "We come to your venue, film, and handle everything from direction to editing.",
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
    summary:
      "Content goes out on a consistent schedule, not whenever someone remembers.",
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
    summary:
      "You get a live Looker Studio dashboard — not a PDF, not a screenshot.",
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
    summary:
      "We sit down (or jump on a call) and go through the numbers together.",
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
    <div className="site-shell site-shell-modern">
      <main className="modern-main">
        <section className="page-hero page-hero-modern">
          <div className="container">
            <p className="eyebrow">Transparent by design</p>
            <h1>
              How we build
              <br />
              <span className="h1-accent">consistent social growth</span>
            </h1>
            <p className="lead">
              No black boxes and no generic monthly reports. This is the exact
              operating model we run with every client from onboarding to
              optimization.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="eyebrow">The process</p>
            <h2>Six phases, one accountable workflow</h2>
            <p className="section-copy">
              Every client goes through this system regardless of size. This is
              how we keep quality high and outcomes predictable.
            </p>

            <div className="phase-grid-modern">
              {phases.map((phase) => (
                <article key={phase.number} className="phase-card">
                  <div className="phase-meta">
                    <span className="phase-number">{phase.number}</span>
                    <span className="phase-duration">{phase.duration}</span>
                  </div>
                  <div className="phase-body">
                    <h3>{phase.title}</h3>
                    <p className="phase-summary">{phase.summary}</p>
                    <ul className="phase-detail">
                      {phase.detail.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <p className="eyebrow">Tools & stack</p>
            <h2>Lean tools that keep execution fast</h2>
            <p className="section-copy">
              Every tool is selected for speed, transparency, and clean
              collaboration with your team.
            </p>
            <div className="tools-grid">
              {tools.map((tool) => (
                <article key={tool.name} className="tool-card">
                  <p className="tool-role">{tool.role}</p>
                  <h3>{tool.name}</h3>
                  <p>{tool.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container faq-container">
            <div>
              <p className="eyebrow">Common questions</p>
              <h2>Answers before we start</h2>
              <p className="section-copy">
                If anything is unclear, we would rather answer it early than
                leave you guessing.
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
          <div className="container cta-box">
            <p className="eyebrow eyebrow-light">Sheffield-based · no obligation</p>
            <h2>Ready to run this system for your venue?</h2>
            <p>
              Book a free 30-minute session and we will map your first 30-day
              content sprint together.
            </p>
            <Link href="/#contact" className="btn btn-white">
              Book Discovery Call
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
