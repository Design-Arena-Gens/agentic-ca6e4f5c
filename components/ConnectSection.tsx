'use client';

import { useMemo } from 'react';
import { RideShowcase } from '@/lib/types';

interface ConnectSectionProps {
  rides: RideShowcase[];
}

function buildMatchSummary(rides: RideShowcase[]) {
  return rides.slice(0, 6).map((ride) => ({
    id: ride.id,
    title: ride.title,
    type: ride.type,
    owner: ride.owner,
    contact: ride.contact
  }));
}

export function ConnectSection({ rides }: ConnectSectionProps) {
  const quickMatches = useMemo(() => buildMatchSummary(rides), [rides]);

  return (
    <section
      id="connect"
      className="glow-border container-gradient relative overflow-hidden rounded-3xl p-8 shadow-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-neon/20" />
      <div className="relative space-y-8">
        <header className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Find Your Squad</p>
          <h2 className="font-display text-3xl uppercase tracking-[0.2em] text-white md:text-4xl">
            Link Up With Similar Builds
          </h2>
          <p className="max-w-3xl text-sm text-white/70">
            Tired of scrolling through random feeds? GearGrid filters builds by vibe, power level, and use case.
            Reach out directly and build a crew that actually runs.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {quickMatches.map((match) => (
            <div key={match.id} className="rounded-2xl border border-white/10 bg-black/50 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">{match.type}</p>
              <h3 className="font-display text-xl uppercase tracking-[0.2em] text-white">{match.title}</h3>
              <p className="text-sm text-white/70">Pilot: {match.owner}</p>
              {match.contact ? (
                <p className="mt-2 text-xs uppercase tracking-[0.35em] text-neon">Connect: {match.contact}</p>
              ) : (
                <p className="mt-2 text-xs uppercase tracking-[0.35em] text-white/40">
                  Contact: Drop a comment on their build card.
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-white/70">
          <h3 className="font-display text-lg uppercase tracking-[0.3em] text-white">Crew Finder</h3>
          <p className="mt-2">
            DM @geargridhq on Instagram with your build link to get added to curated ride-along groups. We match by
            chassis, powerband, and preferred runs.
          </p>
        </div>
      </div>
    </section>
  );
}
