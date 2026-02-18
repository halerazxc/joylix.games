import Link from 'next/link';
import GameCard from '@/components/GameCard';
import GuideCard from '@/components/GuideCard';
import Newsletter from '@/components/Newsletter';
import ResponsibleGaming from '@/components/ResponsibleGaming';
import { getFeaturedGames, getTrendingGames } from '@/data/games';
import { guides } from '@/data/guides';

export default function HomePage() {
  const featured = getFeaturedGames();
  const trending = getTrendingGames();
  const recentGuides = guides.slice(0, 3);

  const categories = [
    { name: 'Slots', icon: 'fa-solid fa-dice', href: '/games?category=slots', count: 20, color: 'bg-violet-50 text-violet-600' },
    { name: 'Card Games', icon: 'fa-solid fa-heart', href: '/games?category=card-games', count: 4, color: 'bg-rose-50 text-rose-600' },
    { name: 'Bingo', icon: 'fa-solid fa-table-cells', href: '/games?category=bingo', count: 1, color: 'bg-cyan-50 text-cyan-600' },
    { name: 'Casual', icon: 'fa-solid fa-gamepad', href: '/games?category=casual', count: 1, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[var(--accent)]/[0.04] blur-3xl pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[var(--accent-bright)]/[0.03] blur-3xl pointer-events-none translate-y-1/4 -translate-x-1/4" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-surface-alt)] px-4 py-1.5 mb-6">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  100% free — virtual currency only
                </span>
              </div>
              <h1 className="font-[var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl text-[var(--text-primary)] leading-[1.08] mb-6">
                Casino-style fun,
                <br />
                <span className="accent-text">completely free</span>
              </h1>
              <p className="max-w-lg text-base sm:text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
                Slots, blackjack, poker, bingo and casual titles — all powered by virtual currency. Discover the thrill of the game without any financial risk.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/games" className="btn-primary text-sm px-7 py-3">
                  <i className="fa-solid fa-play mr-2" />
                  Explore games
                </Link>
                <Link href="/guides" className="btn-outline text-sm px-7 py-3">
                  <i className="fa-solid fa-book-open mr-2" />
                  Read guides
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="/images/hero-illustration.webp"
                alt="Colorful collage of casino game elements — playing cards, dice, slot reels, poker chips — floating against a soft purple gradient background"
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="card-material-flat flex items-center gap-4 p-4 sm:p-5 group"
              >
                <div className={`h-12 w-12 rounded-xl ${cat.color} flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110`}>
                  <i className={`${cat.icon} text-lg`} />
                </div>
                <div>
                  <span className="font-[var(--font-heading)] text-sm sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors block">
                    {cat.name}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{cat.count} titles</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] mb-2 block">
                <i className="fa-solid fa-fire mr-1.5" />
                Trending now
              </span>
              <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
                Most Popular Games
              </h2>
            </div>
            <Link href="/games" className="text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-dark)] transition-colors hidden sm:block">
              View all <i className="fa-solid fa-arrow-right ml-1 text-xs" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {trending.slice(0, 3).map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trending.slice(3, 6).map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href="/games" className="btn-outline text-sm px-6 py-2.5">
              View all games
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] mb-2 block">
              <i className="fa-solid fa-star mr-1.5" />
              Handpicked for you
            </span>
            <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
              Editor&apos;s Selections
            </h2>
          </header>
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:pb-0">
            {featured.slice(0, 4).map((game) => (
              <div key={game.slug} className="min-w-[260px] sm:min-w-0 snap-start">
                <GameCard game={game} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] mb-2 block">
                <i className="fa-solid fa-lightbulb mr-1.5" />
                Knowledge base
              </span>
              <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
                Latest Guides &amp; Tips
              </h2>
            </div>
            <Link href="/guides" className="text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-dark)] transition-colors hidden sm:block">
              All guides <i className="fa-solid fa-arrow-right ml-1 text-xs" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentGuides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)] mb-3">
              Why Players Pick Joylix
            </h2>
            <p className="text-[var(--text-secondary)] max-w-lg mx-auto">Everything you need for risk-free entertainment, all in one place.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '26+', label: 'Free Titles', desc: 'Slots, cards, bingo & casual', icon: 'fa-solid fa-gamepad' },
              { number: '15+', label: 'In-depth Guides', desc: 'Strategy, tips & tutorials', icon: 'fa-solid fa-book-open' },
              { number: '100%', label: 'Truly Free', desc: 'No deposits, no hidden fees', icon: 'fa-solid fa-coins' },
              { number: '18+', label: 'Adults Only', desc: 'Responsible entertainment', icon: 'fa-solid fa-shield-halved' },
            ].map((stat) => (
              <div key={stat.label} className="text-center py-6">
                <div className="h-12 w-12 rounded-xl bg-[var(--bg-surface-alt)] flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-lg text-[var(--accent)]`} />
                </div>
                <div className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-[var(--accent)] mb-1">
                  {stat.number}
                </div>
                <div className="font-medium text-[var(--text-primary)] text-sm mb-0.5">{stat.label}</div>
                <div className="text-xs text-[var(--text-muted)]">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ResponsibleGaming />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[var(--bg-surface-alt)]">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
