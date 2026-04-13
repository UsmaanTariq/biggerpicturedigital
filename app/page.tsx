import StatCounter from "./components/StatCounter";
import ContactForm from "./components/ContactForm";

export default function Home() {
  const serviceCards = [
    {
      title: "Short-form content production",
      description:
        "Reels and TikToks filmed at your venue with clear hooks, better pacing, and stronger calls to action.",
    },
    {
      title: "Monthly strategy and planning",
      description:
        "A practical plan built around your offers, local events, and seasonal moments so the feed never goes quiet.",
    },
    {
      title: "Live analytics dashboard",
      description:
        "Real-time Looker Studio reporting for reach, engagement, visits, enquiries, and follower growth in one place.",
    },
    {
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
    <div className="site-shell site-shell-modern">
      <main className="modern-main">

        {/* Hero */}
        <section className="modern-hero">
          <div className="container">
            <div className="hero-frame">
              <p className="eyebrow">Sheffield content partner</p>
              <h1>
                Your venue.
                <br />
                Our digital <span className="h1-accent">growth engine.</span>
              </h1>
              <p className="lead">
                We build content systems for restaurants, takeaways, and student
                accommodation brands that want consistent visibility and
                measurable outcomes — not random posts and vague reports.
              </p>
              <div className="hero-actions">
                <a href="#contact" className="btn">
                  Request Strategy Call
                </a>
                <a href="/how-we-work" className="btn btn-ghost">
                  Explore Our Process
                </a>
              </div>
              <div className="hero-float hero-float-left">Digital marketing</div>
              <div className="hero-float hero-float-right">Creative + analytics</div>
              <div className="hero-float hero-float-bottom">Sheffield-based team</div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="section modern-stat-section">
          <div className="container stat-grid">
            {stats.map((s) => (
              <StatCounter key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="section section-alt" id="services">
          <div className="container">
            <p className="eyebrow">What we do</p>
            <h2>Built to make social content actually drive business</h2>
            <p className="section-copy">
              This is not random posting. We combine strategy, production, and
              measurement into one operating system that keeps your brand visible
              and moving in the right direction.
            </p>
            <div className="modern-card-grid">
              {serviceCards.map((card) => (
                <article key={card.title} className="modern-card">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sectors */}
        <section className="section">
          <div className="container">
            <p className="eyebrow">Sectors</p>
            <h2>Specialist focus in food and accommodation</h2>
            <div className="vertical-grid">
              {sectors.map((sector) => (
                <article key={sector.name} className="vertical-card">
                  <h3>{sector.name}</h3>
                  <p>{sector.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section section-alt">
          <div className="container">
            <p className="eyebrow">Client results</p>
            <h2>What venues say after working with us</h2>
            <div className="testimonial-grid">
              {testimonials.map((t) => (
                <article key={t.name} className="testimonial-card">
                  <p className="testimonial-mark">&ldquo;</p>
                  <p className="testimonial-quote">{t.quote}</p>
                  <div className="testimonial-author">
                    <p className="testimonial-name">{t.name}</p>
                    <p className="testimonial-venue">{t.venue}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="section">
          <div className="container">
            <p className="eyebrow">Trusted by</p>
            <h2>Local brands we have helped scale visibility</h2>
            <div className="logo-row">
              {logos.map((logo) => (
                <span key={logo} className="logo-pill">
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow */}
        <section className="section section-alt">
          <div className="container">
            <p className="eyebrow">Our workflow</p>
            <h2>Simple execution, clear accountability</h2>
            <div className="workflow-grid">
              {workflow.map((item) => (
                <article key={item.step} className="workflow-card">
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="cta-split">
              <div className="cta-copy-panel">
                <p className="eyebrow eyebrow-light">No obligation</p>
                <h2>Ready to turn social into a growth channel?</h2>
                <p>
                  Tell us where your brand is today and what you want to achieve.
                  We will map a practical content plan you can act on immediately.
                </p>
                <div className="cta-trust">
                  <span>✓ Free 30-min strategy call</span>
                  <span>✓ No long-term contracts</span>
                  <span>✓ Sheffield-based team</span>
                </div>
              </div>
              <div className="cta-form-panel">
                <ContactForm />
              </div>
            </div>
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
