'use client';

import { FormEvent, useMemo, useState } from 'react';
import { RideMod, RideShowcase, RideSpec, BuildType } from '@/lib/types';

interface RideFormProps {
  onCreate(ride: RideShowcase): void;
}

interface RideFormState {
  type: BuildType;
  owner: string;
  title: string;
  location: string;
  imageUrl: string;
  description: string;
  contact: string;
  specs: RideSpec[];
  mods: RideMod[];
}

const buildTypes: { value: BuildType; label: string }[] = [
  { value: 'car', label: 'Car' },
  { value: 'bike', label: 'Bike' }
];

const defaultSpecFields: RideSpec[] = [
  { id: 'engine', label: 'Engine', value: '' },
  { id: 'power', label: 'Power', value: '' },
  { id: 'suspension', label: 'Suspension', value: '' }
];

const defaultModFields: RideMod[] = [
  { id: 'mod-1', title: '', details: '' },
  { id: 'mod-2', title: '', details: '' }
];

function uniqueId(prefix: string) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

export function RideForm({ onCreate }: RideFormProps) {
  const [formState, setFormState] = useState<RideFormState>({
    type: 'car',
    owner: '',
    title: '',
    location: '',
    imageUrl: '',
    description: '',
    contact: '',
    specs: defaultSpecFields,
    mods: defaultModFields
  });

  const isDisabled = useMemo(() => {
    return !formState.owner || !formState.title || !formState.description || !formState.imageUrl;
  }, [formState]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isDisabled) return;

    const createdRide: RideShowcase = {
      id: uniqueId('ride'),
      type: formState.type,
      owner: formState.owner,
      title: formState.title,
      location: formState.location || 'Unknown',
      imageUrl: formState.imageUrl,
      description: formState.description,
      contact: formState.contact || undefined,
      specs: formState.specs.filter((spec) => spec.value.trim().length > 0),
      mods: formState.mods
        .filter((mod) => mod.title.trim().length > 0 || mod.details.trim().length > 0)
        .map((mod, index) => ({
          ...mod,
          id: mod.id || `mod-${index}`
        })),
      createdAt: new Date().toISOString()
    };

    onCreate(createdRide);

    setFormState({
      type: 'car',
      owner: '',
      title: '',
      location: '',
      imageUrl: '',
      description: '',
      contact: '',
      specs: defaultSpecFields.map((spec) => ({ ...spec, value: '' })),
      mods: defaultModFields.map((mod, index) => ({ ...mod, id: `mod-${index + 1}` }))
    });
  };

  return (
    <form
      id="share-your-build"
      onSubmit={handleSubmit}
      className="glow-border container-gradient relative overflow-hidden rounded-3xl p-8 shadow-xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
      <div className="relative space-y-8">
        <header className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Share Your Build</p>
          <h2 className="font-display text-3xl uppercase tracking-[0.2em] text-white md:text-4xl">
            Drop Your Specs & Mods
          </h2>
          <p className="max-w-2xl text-sm text-white/70">
            Showcase what makes your ride unique. Include a photo link (Imgur, Dropbox, or any public image) and
            detail the tweaks that set it apart.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Build Type
            <select
              value={formState.type}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, type: event.target.value as BuildType }))
              }
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white focus:border-accent focus:outline-none"
            >
              {buildTypes.map((option) => (
                <option key={option.value} value={option.value} className="bg-black text-white">
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Owner / Crew Name
            <input
              value={formState.owner}
              onChange={(event) => setFormState((prev) => ({ ...prev, owner: event.target.value }))}
              placeholder="Boosted Maya, Redline Dre, etc"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Build Title
            <input
              value={formState.title}
              onChange={(event) => setFormState((prev) => ({ ...prev, title: event.target.value }))}
              placeholder="Year Make Model or Build Alias"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60">
            Location
            <input
              value={formState.location}
              onChange={(event) => setFormState((prev) => ({ ...prev, location: event.target.value }))}
              placeholder="City, State / Country"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60 md:col-span-2">
            Public Image URL
            <input
              value={formState.imageUrl}
              onChange={(event) => setFormState((prev) => ({ ...prev, imageUrl: event.target.value }))}
              placeholder="https://"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60 md:col-span-2">
            Build Story
            <textarea
              value={formState.description}
              onChange={(event) => setFormState((prev) => ({ ...prev, description: event.target.value }))}
              placeholder="What&apos;s been done? What&apos;s the vision?"
              rows={4}
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.3em] text-white/60 md:col-span-2">
            Contact or Socials
            <input
              value={formState.contact}
              onChange={(event) => setFormState((prev) => ({ ...prev, contact: event.target.value }))}
              placeholder="@yourhandle, Discord link, etc"
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />
          </label>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
          <h3 className="font-display text-lg uppercase tracking-[0.3em] text-white">Key Specs</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.35em] text-white/40">
            Highlight what matters most. Leave blank to skip.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {formState.specs.map((spec, index) => (
              <div key={spec.id} className="space-y-2">
                <input
                  value={spec.label}
                  onChange={(event) => {
                    const label = event.target.value;
                    setFormState((prev) => {
                      const specs = [...prev.specs];
                      specs[index] = { ...specs[index], label };
                      return { ...prev, specs };
                    });
                  }}
                  placeholder="Label (Engine)"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
                <input
                  value={spec.value}
                  onChange={(event) => {
                    const value = event.target.value;
                    setFormState((prev) => {
                      const specs = [...prev.specs];
                      specs[index] = { ...specs[index], value };
                      return { ...prev, specs };
                    });
                  }}
                  placeholder="Value (2JZ, etc)"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg uppercase tracking-[0.3em] text-white">
                Mods & Setup Notes
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.35em] text-white/40">
                Add your standout mods, from tune to aero.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setFormState((prev) => ({
                  ...prev,
                  mods: [
                    ...prev.mods,
                    { id: uniqueId('mod'), title: '', details: '' }
                  ]
                }))
              }
              className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white transition hover:border-accent hover:text-accent"
            >
              Add Mod
            </button>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {formState.mods.map((mod, index) => (
              <div key={mod.id} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <input
                  value={mod.title}
                  onChange={(event) => {
                    const title = event.target.value;
                    setFormState((prev) => {
                      const mods = [...prev.mods];
                      mods[index] = { ...mods[index], title };
                      return { ...prev, mods };
                    });
                  }}
                  placeholder="Mod Title (Turbo, ECU, etc)"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
                <textarea
                  value={mod.details}
                  onChange={(event) => {
                    const details = event.target.value;
                    setFormState((prev) => {
                      const mods = [...prev.mods];
                      mods[index] = { ...mods[index], details };
                      return { ...prev, mods };
                    });
                  }}
                  placeholder="Supporting details, brands, tuning notes"
                  rows={3}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm normal-case text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.4em] text-white/40">
            Your build lives on the page instantly. Bookmarks recommended.
          </p>
          <button
            type="submit"
            disabled={isDisabled}
            className="rounded-full bg-accent px-8 py-3 text-xs uppercase tracking-[0.4em] text-black transition hover:shadow-lg hover:shadow-accent/50 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40"
          >
            Upload Build
          </button>
        </div>
      </div>
    </form>
  );
}
