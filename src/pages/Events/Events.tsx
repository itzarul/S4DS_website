export function Events() {
  return (
    <section className="events-page" aria-labelledby="events-title">
      <div className="events-page-inner">
        <p className="events-kicker">{'S4DS PRESENTS'}</p>
        <h1 id="events-title" className="events-title">
          {'EVENTS'}
        </h1>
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
      </div>
    </section>
  );
}
