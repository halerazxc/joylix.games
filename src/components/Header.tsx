'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const mainLinks = [
  { label: 'Home', href: '/' },
  { label: 'Games', href: '/games', dropdown: [
    { label: 'All Games', href: '/games' },
    { label: 'Slots', href: '/games?category=slots' },
    { label: 'Card Games', href: '/games?category=card-games' },
    { label: 'Bingo', href: '/games?category=bingo' },
    { label: 'Casual', href: '/games?category=casual' },
  ]},
  { label: 'Guides', href: '/guides' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[var(--border-color)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Joylix"
            width={40}
            height={40}
            className="h-9 w-9 rounded-lg object-contain transition-transform group-hover:scale-105"
          />
          <span className="font-[var(--font-heading)] text-lg font-bold tracking-tight text-[var(--text-primary)] hidden sm:block">
            Joylix
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
          {mainLinks.map((link) => {
            const isActive = link.href === '/'
              ? pathname === '/'
              : pathname.startsWith(link.href);
            const hasDropdown = link.dropdown && link.dropdown.length > 0;

            return (
              <div key={link.href} className="relative">
                {hasDropdown ? (
                  <button
                    onClick={() => setOpenDropdown(openDropdown === link.href ? null : link.href)}
                    className={cn(
                      'flex items-center gap-1 px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200',
                      isActive
                        ? 'text-[var(--accent)] bg-[var(--bg-surface-alt)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-surface)]'
                    )}
                  >
                    {link.label}
                    <svg className={cn('w-3.5 h-3.5 transition-transform duration-200', openDropdown === link.href && 'rotate-180')} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={cn(
                      'px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 block',
                      isActive
                        ? 'text-[var(--accent)] bg-[var(--bg-surface-alt)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-surface)]'
                    )}
                  >
                    {link.label}
                  </Link>
                )}

                {hasDropdown && openDropdown === link.href && (
                  <div className="absolute top-full left-0 mt-1.5 w-48 bg-white rounded-xl border border-[var(--border-color)] shadow-[0_8px_30px_rgba(0,0,0,0.08)] py-1.5 animate-fade-in z-50">
                    {link.dropdown!.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-surface)] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <Link href="/contact" className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors px-3 py-2">
            Contact
          </Link>
          <Link href="/games" className="btn-primary text-[13px] px-5 py-2.5">
            <i className="fa-solid fa-play text-[10px] mr-1.5" />
            Play Free
          </Link>
        </div>

        <button
          className="lg:hidden flex flex-col justify-center gap-[5px] min-w-[44px] min-h-[44px] p-3 rounded-xl hover:bg-[var(--bg-surface)] active:bg-[var(--bg-surface-alt)] transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          <span className={cn('block h-[2px] w-5 rounded-full bg-[var(--text-primary)] transition-all duration-300 origin-center', isMenuOpen && 'translate-y-[7px] rotate-45')} />
          <span className={cn('block h-[2px] w-5 rounded-full bg-[var(--text-primary)] transition-all duration-300', isMenuOpen && 'opacity-0 scale-0')} />
          <span className={cn('block h-[2px] w-5 rounded-full bg-[var(--text-primary)] transition-all duration-300 origin-center', isMenuOpen && '-translate-y-[7px] -rotate-45')} />
        </button>
      </div>

      {mounted &&
        createPortal(
          <>
            <div
              className={cn(
                'lg:hidden fixed inset-0 z-[9999] bg-black/25 backdrop-blur-sm transition-opacity duration-300',
                isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
              )}
              onClick={() => setIsMenuOpen(false)}
            />
            <div
              className={cn(
                'lg:hidden fixed top-0 right-0 bottom-0 z-[10000] w-[300px] max-w-[85vw] bg-white shadow-[-8px_0_32px_rgba(0,0,0,0.1)] flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
                isMenuOpen ? 'translate-x-0' : 'translate-x-full'
              )}
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border-color)]">
                <div className="flex items-center gap-2.5">
                  <img src="/logo.png" alt="" className="h-7 w-7 rounded-lg object-contain" />
                  <span className="font-[var(--font-heading)] text-base font-bold text-[var(--text-primary)]">Joylix</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl hover:bg-[var(--bg-surface)] text-[var(--text-muted)]"
                  aria-label="Close menu"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 flex flex-col gap-0.5">
                {[
                  { label: 'Home', href: '/', icon: 'fa-solid fa-house' },
                  { label: 'All Games', href: '/games', icon: 'fa-solid fa-gamepad' },
                  { label: 'Slots', href: '/games?category=slots', icon: 'fa-solid fa-dice' },
                  { label: 'Card Games', href: '/games?category=card-games', icon: 'fa-solid fa-heart' },
                  { label: 'Guides', href: '/guides', icon: 'fa-solid fa-book-open' },
                  { label: 'Learn', href: '/learn', icon: 'fa-solid fa-graduation-cap' },
                  { label: 'About', href: '/about', icon: 'fa-solid fa-circle-info' },
                  { label: 'Contact', href: '/contact', icon: 'fa-solid fa-envelope' },
                ].map((link) => {
                  const isActive = link.href === '/'
                    ? pathname === '/'
                    : pathname === link.href || pathname.startsWith(link.href + '/');
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 py-3 px-4 rounded-xl text-sm transition-colors',
                        isActive
                          ? 'text-[var(--accent)] bg-[var(--bg-surface-alt)] font-semibold'
                          : 'text-[var(--text-primary)] hover:text-[var(--accent)] hover:bg-[var(--bg-surface)]'
                      )}
                    >
                      <i className={cn(link.icon, 'w-4 text-center text-xs', isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]')} />
                      {link.label}
                    </Link>
                  );
                })}

                <div className="h-px bg-[var(--border-color)] my-4" />
                <p className="px-4 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-2">Legal</p>
                {[
                  { label: 'Privacy Policy', href: '/legal/privacy' },
                  { label: 'Terms of Use', href: '/legal/terms' },
                  { label: 'Cookie Policy', href: '/legal/cookies' },
                  { label: 'Responsible Gaming', href: '/legal/responsible' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="py-2.5 px-4 rounded-xl text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="p-5 border-t border-[var(--border-color)]">
                <Link
                  href="/games"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary w-full text-sm text-center block py-3"
                >
                  <i className="fa-solid fa-play text-xs mr-1.5" />
                  Play Free
                </Link>
              </div>
            </div>
          </>,
          document.body
        )}
    </header>
  );
}
