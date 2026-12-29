import { SERVICES, CONTACT, type Service } from "../data/portfolio";

const ICONS: Record<Service["icon"], React.ReactNode> = {
  web: <svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="20" rx="3" /><path d="M4 12h24M8 9h.01M11 9h.01M13 17l-3 3 3 3M19 17l3 3-3 3" /></svg>,
  android: <svg viewBox="0 0 32 32"><rect x="8" y="3" width="16" height="26" rx="4" /><path d="M8 10h16M13 24h6M12 15h.01M20 15h.01M12 19h8" /></svg>,
  ai: <svg viewBox="0 0 32 32"><rect x="9" y="9" width="14" height="14" rx="3" /><path d="M13 4v5M19 4v5M13 23v5M19 23v5M4 13h5M4 19h5M23 13h5M23 19h5M14 14l4 4M18 14l-4 4" /></svg>,
  lab: <svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="20" rx="3" /><path d="m9 14 3 3-3 3M15 21h5M23 10l-4 6h4l-4 7" /></svg>,
  ui: <svg viewBox="0 0 32 32"><rect x="4" y="5" width="24" height="18" rx="3" /><path d="M4 11h24M12 14l10 4-4 1.6L16.4 24z" /></svg>,
  mvp: <svg viewBox="0 0 32 32"><path d="M16 4 27 10v12L16 28 5 22V10z" /><path d="M5 10l11 6 11-6M16 16v12M21 5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></svg>,
};

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <header className="sec-head services-head reveal">
        <span className="mono sec-index">06 — SERVICES</span>
        <h2 id="services-title">What can I build<br /><em>for you?</em></h2>
        <p className="services-sub">Got an idea? <em>Let's make it exist.</em></p>
        <p className="services-lead">
          Websites, Android apps, AI-powered experiences and custom digital
          products. Whatever you're imagining, let's explore how we can bring
          it to life.
        </p>
      </header>

      <div className="services-grid">
        {SERVICES.map((s) => (
          <article className="service reveal" key={s.id}>
            <span className="service-ghost" aria-hidden="true">{s.index}</span>
            <div className="service-top">
              <span className="service-num mono">{s.kicker}</span>
              <span className="service-icon" aria-hidden="true">{ICONS[s.icon]}</span>
            </div>
            <h3>{s.title}</h3>
            <p className="service-tag">{s.tagline}</p>
            <ul className="service-list">
              {s.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="services-cta reveal">
        <span className="mono services-cta-label">// OPEN FOR PROJECTS</span>
        <h3>You bring the idea.<br /><em>I'll bring the code.</em></h3>
        <p>Have something interesting in mind? Let's talk about it.</p>
        <a
          className="btn btn-solid services-cta-btn"
          href={`mailto:${CONTACT.email}?subject=Let%27s%20build%20something`}
        >
          Let's build something
          <span aria-hidden="true">↗</span>
        </a>
        <p className="services-note mono">
          Services I'm open to taking on. Scope and approach are decided together, before any work starts.
        </p>
      </div>
    </section>
  );
}
