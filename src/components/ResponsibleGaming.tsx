import Link from 'next/link';

export default function ResponsibleGaming() {
  return (
    <section className="card-material border-l-4 border-l-[var(--accent)] p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bg-surface-alt)]">
          <span className="text-lg font-bold text-[var(--accent)]">18+</span>
        </div>
        <div>
          <h3 className="font-[var(--font-heading)] text-lg text-[var(--text-primary)] mb-2">Play Responsibly</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
            Joylix is a free-to-play entertainment platform. Every game operates on virtual currency — no real money is ever wagered or won. We encourage responsible play and invite you to treat our games as light-hearted leisure.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Link href="/legal/responsible" className="btn-outline text-xs">
              Responsible Gaming
            </Link>
            <a href="https://www.gamcare.org.uk/" target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors underline">
              GamCare
            </a>
            <a href="https://www.begambleaware.org/" target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors underline">
              GambleAware
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
