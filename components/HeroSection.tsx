import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-black/50 p-10 shadow-xl md:p-16">
      <div className="absolute inset-0 -rotate-2 bg-[radial-gradient(circle_at_top,_rgba(0,228,255,0.35),_transparent_55%)]" />
      <div className="absolute inset-0 rotate-3 bg-[radial-gradient(circle_at_bottom,_rgba(255,77,79,0.25),_transparent_55%)]" />

      <div className="relative flex flex-col gap-8">
        <header className="max-w-4xl space-y-5">
          <p className="text-xs uppercase tracking-[0.5em] text-white/50">The Pit Lane For The Driven</p>
          <h1 className="font-display text-4xl uppercase tracking-[0.2em] text-white sm:text-5xl lg:text-6xl">
            GearGrid
          </h1>
          <p className="text-lg text-white/80 sm:text-xl">
            Showcase your build, document every mod, and line up with crews who chase the same rush. GearGrid is a
            digital garage built by gearheads for gearheads.
          </p>
        </header>

        <div className="flex flex-wrap gap-4">
          <Link
            href="#share-your-build"
            className="rounded-full bg-accent px-8 py-3 text-xs uppercase tracking-[0.4em] text-black transition hover:shadow-lg hover:shadow-accent/40"
          >
            Share Your Build
          </Link>
          <Link
            href="#meetups"
            className="rounded-full border border-white/20 px-8 py-3 text-xs uppercase tracking-[0.4em] text-white transition hover:border-neon hover:text-neon"
          >
            Find A Meetup
          </Link>
        </div>

        <dl className="grid gap-6 text-sm text-white/60 sm:grid-cols-3">
          <div>
            <dt className="text-xs uppercase tracking-[0.4em] text-white/40">Live Builds</dt>
            <dd className="font-display text-3xl uppercase tracking-[0.2em] text-white">250+</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.4em] text-white/40">Meetup Spots Logged</dt>
            <dd className="font-display text-3xl uppercase tracking-[0.2em] text-white">120</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.4em] text-white/40">Active Crews</dt>
            <dd className="font-display text-3xl uppercase tracking-[0.2em] text-white">65</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
