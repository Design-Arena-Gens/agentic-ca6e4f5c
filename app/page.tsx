'use client';

import { useMemo, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { RideForm } from '@/components/RideForm';
import { RideCard } from '@/components/RideCard';
import { MeetupForm } from '@/components/MeetupForm';
import { MeetupCard } from '@/components/MeetupCard';
import { ConnectSection } from '@/components/ConnectSection';
import { CommunityHighlights } from '@/components/CommunityHighlights';
import { sampleMeetups, sampleRides } from '@/lib/data';
import { MeetupSpot, RideShowcase } from '@/lib/types';

export default function HomePage() {
  const [rides, setRides] = useState<RideShowcase[]>(sampleRides);
  const [meetups, setMeetups] = useState<MeetupSpot[]>(sampleMeetups);

  const featuredRides = useMemo(() => {
    return [...rides].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [rides]);

  const upcomingMeetups = useMemo(() => {
    return [...meetups].sort((a, b) => {
      const first = new Date(`${a.date}T${a.time}`);
      const second = new Date(`${b.date}T${b.time}`);
      return first.getTime() - second.getTime();
    });
  }, [meetups]);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-4 py-8 sm:px-6 lg:px-8">
      <Navigation />
      <HeroSection />
      <CommunityHighlights />

      <section className="space-y-10">
        <RideForm onCreate={(ride) => setRides((prev) => [ride, ...prev])} />

        <div id="garage" className="space-y-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Community Garage</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.2em] text-white md:text-4xl">
              Featured Builds
            </h2>
            <p className="text-sm text-white/70">
              Fresh drops from the GearGrid community. Comment on socials, DM the pilots, or bookmark for inspo.
            </p>
          </div>
          <div className="grid gap-6">
            {featuredRides.map((ride) => (
              <RideCard key={ride.id} ride={ride} />
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-10">
        <MeetupForm onCreate={(spot) => setMeetups((prev) => [spot, ...prev])} />

        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Next Linkups</p>
            <h2 className="font-display text-3xl uppercase tracking-[0.2em] text-white md:text-4xl">
              Upcoming Meetups
            </h2>
            <p className="text-sm text-white/70">
              Verified spots with reliable turnout. Tap through for directions and crew channels.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {upcomingMeetups.map((spot) => (
              <MeetupCard key={spot.id} spot={spot} />
            ))}
          </div>
        </div>
      </section>

      <ConnectSection rides={rides} />

      <footer className="mb-10 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.4em] text-white/40">
        <p>Stay Sharp. Stay Respectful. Keep It Boosted.</p>
        <p>© {new Date().getFullYear()} GearGrid Collective</p>
      </footer>
    </main>
  );
}
