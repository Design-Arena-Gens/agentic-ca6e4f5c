'use client';

import Link from 'next/link';
import { communityHighlights } from '@/lib/data';

export function CommunityHighlights() {
  return (
    <section className="grid gap-6 md:grid-cols-3">
      {communityHighlights.map((highlight) => (
        <div
          key={highlight.id}
          className="relative overflow-hidden rounded-3xl border border-white/5 bg-black/40 p-6 shadow-glow transition hover:border-white/10 hover:shadow-neon/30"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,228,255,0.25),_transparent_65%)]" />
          <div className="relative flex h-full flex-col gap-4">
            <h3 className="font-display text-2xl uppercase tracking-[0.3em] text-white">
              {highlight.title}
            </h3>
            <p className="text-sm text-white/70">{highlight.description}</p>
            <Link
              href={highlight.href}
              className="mt-auto inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-neon transition hover:text-white"
            >
              {highlight.ctaLabel}
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}
