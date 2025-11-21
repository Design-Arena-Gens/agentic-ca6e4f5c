'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { RideShowcase } from '@/lib/types';
import clsx from 'classnames';

interface RideCardProps {
  ride: RideShowcase;
}

const buildTypeAccent: Record<RideShowcase['type'], string> = {
  car: 'from-accent to-neon',
  bike: 'from-neon to-accent'
};

export function RideCard({ ride }: RideCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const createdAt = useMemo(() => {
    const date = new Date(ride.createdAt);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }, [ride.createdAt]);

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/5 bg-black/40 shadow-glow">
      <div className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-60">
        <div
          className={clsx(
            'absolute inset-0 bg-gradient-to-br blur-3xl',
            buildTypeAccent[ride.type]
          )}
        />
      </div>

      <div className="relative grid gap-6 p-6 md:grid-cols-[2fr,3fr] md:gap-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src={ride.imageUrl}
            alt={ride.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
          />
          <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs uppercase tracking-widest text-white">
            {ride.type === 'car' ? 'Car Build' : 'Bike Build'}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-2xl uppercase tracking-wide sm:text-3xl">
              {ride.title}
            </h3>
            <time className="text-xs uppercase text-white/60">{createdAt}</time>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-white/70">
            <span className="rounded-full bg-white/10 px-3 py-1">
              {ride.owner}
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1">{ride.location}</span>
            {ride.contact ? (
              <span className="rounded-full border border-white/10 px-3 py-1">
                {ride.contact}
              </span>
            ) : null}
          </div>

          <p className="text-base text-white/80">{ride.description}</p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <h4 className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-white/60">
                Specs
              </h4>
              <ul className="space-y-2 text-sm">
                {ride.specs.map((spec) => (
                  <li key={spec.id} className="flex justify-between gap-3">
                    <span className="text-white/60">{spec.label}</span>
                    <span className="font-medium text-white">{spec.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <h4 className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-white/60">
                Mods
              </h4>
              <ul className="space-y-2 text-sm">
                {ride.mods.slice(0, showDetails ? ride.mods.length : 2).map((mod) => (
                  <li key={mod.id}>
                    <p className="font-medium text-white">{mod.title}</p>
                    <p className="text-white/60">{mod.details}</p>
                  </li>
                ))}
              </ul>
              {ride.mods.length > 2 ? (
                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  className="mt-3 text-xs uppercase tracking-[0.3em] text-accent transition hover:text-white"
                >
                  {showDetails ? 'Show Less' : 'Show More'}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
