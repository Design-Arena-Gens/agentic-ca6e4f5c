import Link from 'next/link';

const navLinks = [
  { href: '#share-your-build', label: 'Share Build' },
  { href: '#garage', label: 'Community Garage' },
  { href: '#meetups', label: 'Meetups' },
  { href: '#connect', label: 'Connect' }
];

export function Navigation() {
  return (
    <nav className="sticky top-6 z-40 flex items-center justify-between rounded-full border border-white/10 bg-black/60 px-6 py-4 backdrop-blur-xl">
      <Link href="#" className="font-display text-lg uppercase tracking-[0.4em] text-white">
        GearGrid
      </Link>
      <div className="hidden items-center gap-6 text-xs uppercase tracking-[0.4em] text-white/60 md:flex">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} className="transition hover:text-neon">
            {link.label}
          </Link>
        ))}
      </div>
      <Link
        href="#meetups"
        className="rounded-full bg-accent px-4 py-2 text-xs uppercase tracking-[0.4em] text-black transition hover:shadow-lg hover:shadow-accent/40"
      >
        Drop A Pin
      </Link>
    </nav>
  );
}
