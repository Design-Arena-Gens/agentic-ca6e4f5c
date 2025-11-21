'use client';

import clsx from 'classnames';
import { useMemo, useState } from 'react';
import { MeetupSpot } from '@/lib/types';

const badgeStyles: Record<MeetupSpot['spotType'], string> = {
  cruise: 'bg-accent/20 text-accent border-accent/50',
  'cars-and-coffee': 'bg-white/10 text-white border-white/20',
  'track-day': 'bg-neon/20 text-neon border-neon/50',
  'shop-tour': 'bg-white/10 text-white border-white/20'
};

function getMapEmbedUrl(location: string) {
  const encoded = encodeURIComponent(location);
  return `https://maps.google.com/maps?q=${encoded}&output=embed`;
}

interface MeetupCardProps {
  spot: MeetupSpot;
}

export function MeetupCard({ spot }: MeetupCardProps) {
  const [showMap, setShowMap] = useState(false);

  const formattedDate = useMemo(() => {
    const date = new Date(`${spot.date}T${spot.time}`);
    return date.toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    });
  }, [spot.date, spot.time]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-black/40 p-6 shadow-glow transition hover:border-white/10 hover:shadow-lg hover:shadow-accent/10">
      <span
        className={clsx(
          'mb-4 inline-flex items-center rounded-full border px-3 py-1 text-xs uppercase tracking-[0.35em]',
          badgeStyles[spot.spotType]
        )}
      >
        {spot.spotType.replace('-', ' ')}
      </span>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-2xl uppercase tracking-wider text-white">
            {spot.title}
          </h3>
          <p className="text-sm text-white/70">Hosted by {spot.host}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/80">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">
                When
              </span>
              <span className="font-medium text-white">{formattedDate}</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-xs uppercase tracking-[0.3em] text-white/50">
                Where
              </span>
              <span className="font-medium text-white">{spot.location}</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-white/70">{spot.description}</p>

        {spot.highlight ? (
          <div className="rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-accent">
            {spot.highlight}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3 text-sm">
          <button
            type="button"
            onClick={() => setShowMap((prev) => !prev)}
            className="rounded-full bg-white/10 px-4 py-2 uppercase tracking-[0.25em] text-white transition hover:bg-accent hover:text-black"
          >
            {showMap ? 'Hide Map' : 'View Map'}
          </button>
          {spot.link ? (
            <a
              href={spot.link}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 uppercase tracking-[0.25em] text-white transition hover:border-accent hover:text-accent"
            >
              Connect
            </a>
          ) : null}
        </div>
      </div>

      {showMap ? (
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src={getMapEmbedUrl(spot.location)}
            className="h-64 w-full"
            loading="lazy"
            allowFullScreen
          />
        </div>
      ) : null}
    </div>
  );
}
