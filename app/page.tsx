import StatCounter from "./components/StatCounter";
import ContactForm from "./components/ContactForm";

// Shared utility strings
const eyebrow = "block mb-3 uppercase tracking-[0.13em] text-[0.72rem] font-bold text-brand";
const card =
  "border border-[#e4e9f5] rounded-2xl p-[22px] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] transition-[transform,box-shadow,border-color] duration-[220ms] hover:-translate-y-[3px] hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)] hover:border-[rgba(67,56,202,0.26)]";

export default function Home() {
  const serviceCards = [
    {
      icon: "↗",
      title: "Short-form content production",
      description:
        "Reels and TikToks filmed at your venue with clear hooks, better pacing, and stronger calls to action.",
    },
    {
      icon: "◎",
      title: "Monthly strategy and planning",
      description:
        "A practical plan built around your offers, local events, and seasonal moments so the feed never goes quiet.",
    },
    {
      icon: "▦",
      title: "Live analytics dashboard",
      description:
        "Real-time Looker Studio reporting for reach, engagement, visits, enquiries, and follower growth in one place.",
    },
    {
      icon: "⟳",
      title: "Growth review and iteration",
      description:
        "Monthly review sessions focused on what worked, what underperformed, and the next actions to compound results.",
    },
  ];

  const stats = [
    { value: "2.4M+", label: "Views generated for local brands" },
    { value: "180+", label: "Videos produced in the past year" },
    { value: "42%", label: "Average increase in profile visits" },
    { value: "7", label: "Days from shoot to published content" },
  ];

  const sectors = [
    {
      name: "Restaurants & Cafés",
      desc: "Hero dish storytelling, atmosphere-driven edits, and booking-focused creative.",
    },
    {
      name: "Takeaways",
      desc: "Fast offer-led campaigns that turn local reach into frequent, repeat orders.",
    },
    {
      name: "Student Accommodation",
      desc: "Move-in season campaigns and student-focused content that lifts enquiry volume.",
    },
  ];

  const testimonials = [
    {
      quote:
        "Within 6 weeks our Instagram bookings doubled. The live dashboard alone is worth the investment — I can see exactly what's working without waiting for a monthly report.",
      name: "Sarah M.",
      venue: "The Kitchen · Sheffield S10",
    },
    {
      quote:
        "We went from posting sporadically to having a consistent, professional presence. TikTok hit 5k followers in under 90 days. I didn't think it would move that fast.",
      name: "James T.",
      venue: "NQ64 Eats · Sheffield S2",
    },
    {
      quote:
        "The monthly reviews are what sets them apart. We always know where the numbers stand and what we're doing next. No fluff, no filler — just clear decisions based on data.",
      name: "Aisha B.",
      venue: "Urban Arc · Sheffield S1",
    },
  ];

  const workflow = [
    {
      step: "01",
      title: "Discovery and positioning",
      desc: "We define your best angles, key priorities, and target outcomes before any filming starts.",
    },
    {
      step: "02",
      title: "Plan and production",
      desc: "We create a monthly content map, film in your venue, and edit ready-to-publish assets.",
    },
    {
      step: "03",
      title: "Publish and optimize",
      desc: "Content goes live with structured testing, then we optimize based on real performance data.",
    },
  ];

  const logos = ["Sewa", "The Kitchen", "Urban Arc", "Forge & Larder", "Brew & Wrap"];

  return (
    <div className="min-h-screen site-bg">
      <main className="pt-6">

        {/* Hero */}
        <section className="pt-[26px] pb-[38px]">
          <div className="container">
            <div
              className="relative pt-16 px-5 pb-20 rounded-[22px] sm:pt-24 sm:px-10 sm:pb-32 sm:rounded-[30px] border border-[#e4e9f5] overflow-hidden text-center shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
              style={{
                background:
                  "radial-gradient(760px 360px at 50% 30%, rgba(67, 56, 202, 0.09), transparent 72%), #ffffff",
              }}
            >
              <p className={eyebrow}>Sheffield content partner</p>
              <h1
                className="mx-auto max-w-[18ch] sm:max-w-[15ch]"
                style={{
                  background: "linear-gradient(135deg, #0f172a 20%, #4338ca 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Content to grow. Data to prove it.
              </h1>
              <p className="mx-auto mt-5 text-muted max-w-[62ch] leading-[1.75]">
                We build content systems for restaurants, takeaways, and student
                accommodation brands that want consistent visibility and
                measurable outcomes — not random posts and vague reports.
              </p>
              <div className="mt-[30px] flex gap-2.5 justify-center flex-wrap relative z-[3]">
                <a href="#contact" className="btn">Request Strategy Call</a>
                <a href="/how-we-work" className="btn btn-ghost">Explore Our Process</a>
              </div>
              {/* Floating labels — hidden below 1200px */}
              <div className="hidden xl:inline-flex absolute z-[2] h-[38px] rounded-full border border-[#e4e9f5] bg-white/95 shadow-[0_10px_28px_rgba(15,23,42,0.08)] items-center px-3.5 text-[0.78rem] font-semibold text-gray-800 pointer-events-none left-[7%] top-[22%]">
                Digital marketing
              </div>
              <div className="hidden xl:inline-flex absolute z-[2] h-[38px] rounded-full border border-[#e4e9f5] bg-white/95 shadow-[0_10px_28px_rgba(15,23,42,0.08)] items-center px-3.5 text-[0.78rem] font-semibold text-gray-800 pointer-events-none right-[7%] top-[22%]">
                Creative + analytics
              </div>
              <div className="hidden xl:inline-flex absolute z-[2] h-[38px] rounded-full border border-[#e4e9f5] bg-white/95 shadow-[0_10px_28px_rgba(15,23,42,0.08)] items-center px-3.5 text-[0.78rem] font-semibold text-gray-800 pointer-events-none left-1/2 -translate-x-1/2 bottom-[9%]">
                Sheffield-based team
              </div>
            </div>
          </div>
        </section>

        {/* Stats — dark strip */}
        <section
          className="py-12"
          style={{ background: "linear-gradient(135deg, #111827 0%, #1b1f3b 100%)" }}
        >
          <div className="container grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <StatCounter key={s.label} value={s.value} label={s.label} dark />
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="py-16 sm:py-[86px] section-alt" id="services">
          <div className="container">
            <p className={eyebrow}>What we do</p>
            <h2>Built to make social content actually drive business</h2>
            <p className="text-muted leading-[1.75] max-w-[67ch]">
              This is not random posting. We combine strategy, production, and
              measurement into one operating system that keeps your brand visible
              and moving in the right direction.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {serviceCards.map((c) => (
                <article
                  key={c.title}
                  className={card}
                  style={{ borderTop: "3px solid #4338ca" }}
                >
                  <div className="w-[42px] h-[42px] rounded-xl bg-brand/10 text-brand text-lg flex items-center justify-center mb-3.5">
                    {c.icon}
                  </div>
                  <h3 className="mb-2">{c.title}</h3>
                  <p className="text-muted text-[0.9rem] leading-[1.7]">{c.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sectors */}
        <section className="py-16 sm:py-[86px]">
          <div className="container">
            <p className={eyebrow}>Sectors</p>
            <h2>Specialist focus in food and accommodation</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {sectors.map((s) => (
                <article
                  key={s.name}
                  className={card}
                  style={{ borderLeft: "4px solid #4338ca" }}
                >
                  <h3 className="mb-2">{s.name}</h3>
                  <p className="text-muted text-[0.9rem] leading-[1.7]">{s.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 sm:py-[86px] section-alt">
          <div className="container">
            <p className={eyebrow}>Client results</p>
            <h2>What venues say after working with us</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonials.map((t) => (
                <article
                  key={t.name}
                  className="border border-[#e4e9f5] rounded-[20px] p-[26px] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex flex-col gap-3.5 transition-[transform,box-shadow] duration-[220ms] hover:-translate-y-[3px] hover:shadow-[0_22px_48px_rgba(15,23,42,0.14)]"
                >
                  <p className="text-amber-400 text-[0.82rem] tracking-[2px]">★★★★★</p>
                  <p className="text-[2.6rem] leading-none text-brand/25 font-serif -mb-1.5">&ldquo;</p>
                  <p className="text-[0.93rem] leading-[1.72] text-ink flex-1">{t.quote}</p>
                  <div className="border-t border-[#e4e9f5] pt-3.5">
                    <p className="font-bold text-[0.88rem] mb-[3px]">{t.name}</p>
                    <p className="text-[0.8rem] text-muted">{t.venue}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-16 sm:py-[86px]">
          <div className="container">
            <p className={eyebrow}>Trusted by</p>
            <h2>Local brands we have helped scale visibility</h2>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {logos.map((logo) => (
                <span
                  key={logo}
                  className="inline-flex items-center h-10 rounded-full border border-[#e4e9f5] bg-white px-4 text-[0.85rem] font-semibold text-gray-800 transition-[border-color,box-shadow] duration-[180ms] hover:border-[rgba(67,56,202,0.3)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)]"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section className="py-16 sm:py-[86px] section-alt">
          <div className="container">
            <p className={eyebrow}>Our workflow</p>
            <h2>Simple execution, clear accountability</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {workflow.map((item) => (
                <article key={item.step} className={card}>
                  <div className="w-9 h-9 rounded-full bg-brand/[0.12] text-brand text-[0.78rem] font-extrabold tracking-[0.05em] inline-flex items-center justify-center mb-3">
                    {item.step}
                  </div>
                  <h3 className="mb-2">{item.title}</h3>
                  <p className="text-muted text-[0.9rem] leading-[1.7]">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 sm:py-[86px]">
          <div className="container">
            <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[0_22px_48px_rgba(15,23,42,0.14)]">
              <div
                className="px-8 py-11 sm:px-12 sm:py-14 flex flex-col justify-center"
                style={{ background: "linear-gradient(145deg, #111827 0%, #1b1f3b 100%)" }}
              >
                <p className="block mb-3 uppercase tracking-[0.13em] text-[0.72rem] font-bold text-white/70">
                  No obligation
                </p>
                <h2 className="text-white mt-2 mb-4 max-w-[18ch]">
                  Ready to turn social into a growth channel?
                </h2>
                <p className="text-[#b4bfd8] text-[0.94rem] leading-[1.75] max-w-[46ch] mb-6">
                  Tell us where your brand is today and what you want to achieve.
                  We will map a practical content plan you can act on immediately.
                </p>
                <div className="flex flex-col gap-2">
                  <span className="text-[0.82rem] font-semibold text-white/65">✓ Free 30-min strategy call</span>
                  <span className="text-[0.82rem] font-semibold text-white/65">✓ No long-term contracts</span>
                  <span className="text-[0.82rem] font-semibold text-white/65">✓ Sheffield-based team</span>
                </div>
              </div>
              <div className="p-8 sm:p-12 bg-white">
                <ContactForm />
              </div>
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
