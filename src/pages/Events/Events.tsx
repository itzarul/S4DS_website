export function Events() {
  return (
    <section className="min-h-screen bg-[#08090B] text-white px-6 py-24 md:px-16">
      <p className="font-mono text-sm tracking-[0.3em] text-cyan-400">S4DS / ARCHIVE</p>
      <h1 className="mt-5 text-5xl md:text-7xl font-bold">Our Events</h1>
      <p className="mt-5 max-w-xl text-white/60">
        Explore the events, ideas, and experiences that bring our community together.
      </p>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <a href="/events/analytrix.html"
          className="group border border-white/20 p-8 md:p-10 hover:border-cyan-400 transition-colors">
          <p className="font-mono text-xs tracking-widest text-cyan-400">01 / TECHNICAL</p>
          <h2 className="mt-8 text-3xl md:text-4xl font-bold">Analytrix</h2>
          <p className="mt-4 text-white/60">Explore our Data Science and AI event archive.</p>
          <p className="mt-10 font-mono text-sm group-hover:text-cyan-400">EXPLORE EVENT ↗</p>
        </a>

        <a href="/events/alumni.html"
          className="group border border-white/20 p-8 md:p-10 hover:border-cyan-400 transition-colors">
          <p className="font-mono text-xs tracking-widest text-cyan-400">02 / COMMUNITY</p>
          <h2 className="mt-8 text-3xl md:text-4xl font-bold">Alumni Connect</h2>
          <p className="mt-4 text-white/60">Discover our alumni events and community experiences.</p>
          <p className="mt-10 font-mono text-sm group-hover:text-cyan-400">EXPLORE EVENT ↗</p>
        </a>

        <a href="/zephyr.html"
          className="group border border-white/20 p-8 md:p-10 hover:border-cyan-400 transition-colors md:col-span-2">
          <p className="font-mono text-xs tracking-widest text-cyan-400">03 / FEST</p>
          <h2 className="mt-8 text-3xl md:text-4xl font-bold">Zephyr 2025 — Cosmic Gateway</h2>
          <p className="mt-4 text-white/60">
            58 events across Workshops, Technical, Fun, E-Gaming &amp; Mini arenas — worth ₹1.5L+ in
            prizes. Dive into the full catalog.
          </p>
          <p className="mt-10 font-mono text-sm group-hover:text-cyan-400">ENTER THE GATEWAY ↗</p>
        </a>
      </div>
    </section>
  );
}
