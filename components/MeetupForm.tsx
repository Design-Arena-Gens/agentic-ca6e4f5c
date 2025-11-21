'use client';

import { FormEvent, useMemo, useState } from 'react';
import { MeetupSpot } from '@/lib/types';

interface MeetupFormProps {
  onCreate(spot: MeetupSpot): void;
}

type MeetupFormState = Omit<MeetupSpot, 'id'>;

const meetupTypes: { value: MeetupSpot['spotType']; label: string }[] = [
  { value: 'cars-and-coffee', label: 'Cars & Coffee' },
  { value: 'cruise', label: 'Cruise' },
  { value: 'track-day', label: 'Track Day' },
  { value: 'shop-tour', label: 'Shop Tour' }
];

function uniqueId(prefix: string) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

const defaultState: MeetupFormState = {
  title: '',
  spotType: 'cars-and-coffee',
  location: '',
  date: '',
  time: '',
  description: '',
  host: '',
  highlight: '',
  link: ''
};

export function MeetupForm({ onCreate }: MeetupFormProps) {
  const [formState, setFormState] = useState<MeetupFormState>(defaultState);

  const isDisabled = useMemo(() => {
    return !formState.title || !formState.location || !formState.date || !formState.time;
  }, [formState]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isDisabled) return;

    onCreate({
      id: uniqueId('meet'),
      ...formState,
      highlight: formState.highlight || undefined,
      link: formState.link || undefined
    });

    setFormState(defaultState);
  };

  return (
    <form
      id="meetups"
      onSubmit={handleSubmit}
      className="glow-border container-gradient relative overflow-hidden rounded-3xl p-8 shadow-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
      <div className="relative space-y-8">
        <header className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.4em] text-neon">Post a Meetup</p>
          <h2 className="font-display text-3xl uppercase tracking-[0.2em] text-white md:text-4xl">
            Rally the Crew
          </h2>
          <p className="max-w-2xl text-sm text-white/70">
            Share the next hangout, cruise, or track assault. Provide enough detail so anyone can roll up prepared.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Event Title
            <input
              value={formState.title}
              onChange={(event) => setFormState((prev) => ({ ...prev, title: event.target.value }))}
              placeholder="Sunset Tunnel Run"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Host / Crew
            <input
              value={formState.host}
              onChange={(event) => setFormState((prev) => ({ ...prev, host: event.target.value }))}
              placeholder="Your crew or handle"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Meet Type
            <select
              value={formState.spotType}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, spotType: event.target.value as MeetupSpot['spotType'] }))
              }
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white focus:border-neon focus:outline-none"
            >
              {meetupTypes.map((option) => (
                <option key={option.value} value={option.value} className="bg-black text-white">
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Location
            <input
              value={formState.location}
              onChange={(event) => setFormState((prev) => ({ ...prev, location: event.target.value }))}
              placeholder="City, landmark, or address"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Date
            <input
              type="date"
              value={formState.date}
              onChange={(event) => setFormState((prev) => ({ ...prev, date: event.target.value }))}
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white focus:border-neon focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Time
            <input
              type="time"
              value={formState.time}
              onChange={(event) => setFormState((prev) => ({ ...prev, time: event.target.value }))}
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white focus:border-neon focus:outline-none"
            />
          </label>
        </div>

        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
          Details & Expectations
          <textarea
            value={formState.description}
            onChange={(event) => setFormState((prev) => ({ ...prev, description: event.target.value }))}
            placeholder="Staging location, pace, rules, recommended setups"
            rows={4}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
          />
        </label>

        <div className="grid gap-6 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Highlight
            <input
              value={formState.highlight}
              onChange={(event) => setFormState((prev) => ({ ...prev, highlight: event.target.value }))}
              placeholder="Special guest, feature wall, requirements"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Link / RSVP
            <input
              value={formState.link}
              onChange={(event) => setFormState((prev) => ({ ...prev, link: event.target.value }))}
              placeholder="Discord, IG, or registration URL"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">
            Let the community know where to be. Keep it respectful & legal.
          </p>
          <button
            type="submit"
            disabled={isDisabled}
            className="rounded-full bg-neon px-8 py-3 text-xs uppercase tracking-[0.4em] text-black transition hover:shadow-lg hover:shadow-neon/40 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40"
          >
            Drop The Pin
          </button>
        </div>
      </div>
    </form>
  );
}
