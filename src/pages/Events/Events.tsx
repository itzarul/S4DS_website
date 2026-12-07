export function Events() {
  return (
    <section className="events-page" aria-labelledby="events-title">
      <div className="events-page-inner">
        <p className="events-kicker">{'S4DS PRESENTS'}</p>
        <h1 id="events-title" className="events-title">
          {'EVENTS'}
        </h1>
        <div className="events-grid">
          <a
            className="event-card"
            href="/clash-of-prompts.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Clash of Prompts — open the event page in a new tab"
          >
            <span className="event-card-badge">{'FEATURED EVENT'}</span>
            <span className="event-card-title">{'CLASH OF PROMPTS'}</span>
            <span className="event-card-meta">{'7 AUGUST 2026 // SEMINAR HALL-03, TCET'}</span>
            <span className="event-card-cta">{'ENTER THE ARENA'}</span>
          </a>
          <a
            className="event-card"
            href="/alumni-connect.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Alumni Connect — open the event page in a new tab"
          >
            <span className="event-card-badge">{'ALUMNI SERIES'}</span>
            <span className="event-card-title">{'ALUMNI CONNECT'}</span>
            <span className="event-card-meta">{'REAL EXPERIENCES // VALUABLE GUIDANCE'}</span>
            <span className="event-card-cta">{'MEET THE ALUMNI'}</span>
          </a>
          <a
            className="event-card"
            href="/zephyr.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Zephyr 2025 — open the event page in a new tab"
          >
            <span className="event-card-badge">{'ANNUAL FEST'}</span>
            <span className="event-card-title">{'ZEPHYR 2025'}</span>
            <span className="event-card-meta">{"COSMIC GATEWAY // TCET'S TECH FEST"}</span>
            <span className="event-card-cta">{'ENTER THE GATEWAY'}</span>
          </a>
          <a
            className="event-card"
            href="/analytrix.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Analytrix — open the event page in a new tab"
          >
            <span className="event-card-badge">{'DATA & AI'}</span>
            <span className="event-card-title">{'ANALYTRIX'}</span>
            <span className="event-card-meta">{'DATA SCIENCE // AI EVENT'}</span>
            <span className="event-card-cta">{'EXPLORE ANALYTRIX'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
