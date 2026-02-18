import Link from 'next/link';

const siteLinks = [
  { label: 'Home', href: '/' },
  { label: 'All Games', href: '/games' },
  { label: 'Guides', href: '/guides' },
  { label: 'Learn', href: '/learn' },
  { label: 'About Us', href: '/about' },
  { label: 'Get in Touch', href: '/contact' },
];

const categoryLinks = [
  { label: 'Free Slots', href: '/games?category=slots', icon: 'fa-solid fa-dice' },
  { label: 'Card Games', href: '/games?category=card-games', icon: 'fa-solid fa-heart' },
  { label: 'Bingo', href: '/games?category=bingo', icon: 'fa-solid fa-table-cells' },
  { label: 'Casual', href: '/games?category=casual', icon: 'fa-solid fa-gamepad' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Terms of Use', href: '/legal/terms' },
  { label: 'Cookie Policy', href: '/legal/cookies' },
  { label: 'Responsible Gaming', href: '/legal/responsible' },
];

const supportOrgs = [
  { name: 'GamCare', url: 'https://www.gamcare.org.uk/', logo: '/images/gambling-logos/gamcare-logo.png' },
  { name: 'GambleAware', url: 'https://www.begambleaware.org/', logo: '/images/gambling-logos/gamble-aware-logo.webp' },
  { name: 'Gordon Moody', url: 'https://gordonmoody.org.uk/', logo: '/images/gambling-logos/gordon-moody-logo.webp' },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-color)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 py-16 lg:py-20">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="Joylix"
                width={44}
                height={44}
                className="h-11 w-11 rounded-xl object-contain"
              />
              <div>
                <span className="font-[var(--font-heading)] text-xl font-bold text-[var(--text-primary)] block leading-tight">
                  Joylix
                </span>
                <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Free Gaming Hub</span>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm mb-6">
              Your destination for casino-style entertainment powered entirely by virtual currency. No deposits, no real-money risk, no hidden catches — just pure, free fun for adults 18+.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)] border border-[var(--border-color)]">
                <i className="fa-solid fa-shield-halved text-[9px]" /> Adults 18+
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)] border border-[var(--border-color)]">
                <i className="fa-solid fa-coins text-[9px]" /> Virtual Currency
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)] border border-[var(--border-color)]">
                <i className="fa-solid fa-lock text-[9px]" /> No Gambling
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="font-[var(--font-subheading)] text-[11px] font-bold text-[var(--text-primary)] uppercase tracking-[0.16em] mb-5">
              Navigate
            </h4>
            <ul className="space-y-3">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-[var(--font-subheading)] text-[11px] font-bold text-[var(--text-primary)] uppercase tracking-[0.16em] mb-5">
              Game Categories
            </h4>
            <ul className="space-y-3">
              {categoryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex items-center gap-2.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors group">
                    <span className="h-7 w-7 rounded-lg bg-white border border-[var(--border-color)] flex items-center justify-center group-hover:border-[var(--accent)] group-hover:bg-[var(--bg-surface-alt)] transition-colors">
                      <i className={cn(link.icon, 'text-[10px] text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors')} />
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-[var(--font-subheading)] text-[11px] font-bold text-[var(--text-primary)] uppercase tracking-[0.16em] mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-[var(--border-color)]">
              <p className="text-[11px] text-[var(--text-muted)] mb-1">Contact us</p>
              <a href="mailto:hello@joylix.games" className="text-[13px] text-[var(--accent)] hover:underline">hello@joylix.games</a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-color)] bg-white/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-7">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex flex-wrap items-center justify-center gap-6">
              <span className="text-[11px] text-[var(--text-muted)] font-medium uppercase tracking-wider">Support partners:</span>
              {supportOrgs.map((org) => (
                <a
                  key={org.name}
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-24 h-8 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
                  aria-label={`${org.name} (opens in new tab)`}
                >
                  <img src={org.logo} alt="" width={96} height={32} className="w-full h-full object-contain" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-color)]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[var(--text-muted)]">
            <p>&copy; {new Date().getFullYear()} Joylix. All rights reserved. For adults 18+ only.</p>
            <p className="flex items-center gap-1.5">
              <i className="fa-solid fa-circle-info text-[9px]" />
              Free entertainment only. No real-money gambling.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
