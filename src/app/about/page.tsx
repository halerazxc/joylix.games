import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ResponsibleGaming from '@/components/ResponsibleGaming';
import { team } from '@/data/team';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'About Us',
  description: 'Joylix is a free social gaming platform built for pure entertainment. Discover our story, our team and our dedication to responsible play.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }]} />

      <div className="max-w-3xl mb-12">
        <h1 className="font-[var(--font-heading)] text-3xl sm:text-4xl text-[var(--text-primary)] mb-4">About Joylix</h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
          We believe casino-style fun should be safe, accessible and risk-free — no real money involved.
        </p>
      </div>

      <div className="card-material overflow-hidden mb-12">
        <img
          src="/images/about-hero-wide.webp"
          alt="Wide view of Joylix workspace with team and screens showing game interfaces"
          className="w-full aspect-[21/9] object-cover"
        />
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        <div>
          <h2 className="font-[var(--font-heading)] text-2xl text-[var(--accent)] mb-4">Our mission</h2>
          <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
            Joylix was created so anyone can enjoy casino-themed games without financial risk. We curate free social games — slots, cards, bingo and casual — all running on virtual currency.
          </p>
          <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
            No real-money gambling. We also publish guides and articles to help you understand and enjoy digital entertainment.
          </p>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Our aim: honest content and a safe space to play for fun.
          </p>
        </div>
        <div className="card-material p-6">
          <img
            src="/images/about-mission.webp"
            alt="Concept illustration: shield with game icons and trust symbols for Joylix mission"
            className="w-full rounded-lg mb-4"
            loading="lazy"
          />
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3">
              <p className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">25+</p>
              <p className="text-xs text-[var(--text-muted)]">Free games</p>
            </div>
            <div className="p-3">
              <p className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">15</p>
              <p className="text-xs text-[var(--text-muted)]">Guides</p>
            </div>
            <div className="p-3">
              <p className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">0</p>
              <p className="text-xs text-[var(--text-muted)]">Real money risk</p>
            </div>
            <div className="p-3">
              <p className="font-[var(--font-heading)] text-2xl text-[var(--accent)]">100%</p>
              <p className="text-xs text-[var(--text-muted)]">Entertainment</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-[var(--font-heading)] text-2xl text-[var(--accent)] mb-6">Our values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { title: 'Fun Comes First', desc: 'We prioritise fun and fair design. Our games are for enjoyment, not pressure. Quality and clarity matter more than tricks.', img: '/images/about-entertainment-first.webp', imgAlt: 'Happy player with tablet and entertainment icons' },
            { title: 'Crystal-Clear Honesty', desc: 'We clearly state that Joylix is a free entertainment site with no real-money gambling. Our legal pages are readable and honest.', img: '/images/about-transparency-always.webp', imgAlt: 'Magnifying glass over clear documents with checkmarks' },
            { title: 'Safety at the Core', desc: 'We use age checks, responsible-play links and clear disclaimers because we care about our community, not just compliance.', img: '/images/about-player-safety.webp', imgAlt: 'Shield around players with safety and responsibility icons' },
          ].map((item) => (
            <div key={item.title} className="card-material p-6">
              <img src={item.img} alt={item.imgAlt} className="w-full aspect-[4/3] object-cover rounded-lg mb-4" loading="lazy" />
              <h3 className="font-[var(--font-subheading)] text-lg text-[var(--accent)] mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-[var(--font-heading)] text-2xl text-[var(--accent)] mb-6">Our team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="card-material p-6 text-center">
              <img
                src={`/images/team-${member.name.toLowerCase().replace(/\s/g, '-')}.webp`}
                alt={member.photoAlt}
                className="mx-auto h-24 w-24 rounded-full object-cover border-2 border-[var(--border-color)] mb-4"
                loading="lazy"
              />
              <h3 className="font-[var(--font-subheading)] text-base text-[var(--text-primary)]">{member.name}</h3>
              <p className="text-xs text-[var(--accent)] mb-2">{member.role}</p>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <ResponsibleGaming />
    </div>
  );
}
