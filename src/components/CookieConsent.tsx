'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'joylix_cookie_consent';

export default function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const consent = localStorage.getItem(STORAGE_KEY);
    setShow(!consent);
    setReady(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: true, marketing: true }));
    setShow(false);
  };

  const handleNecessaryOnly = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: false, marketing: false }));
    setShow(false);
  };

  if (!ready || !show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] p-4 animate-fade-in">
      <div className="mx-auto max-w-2xl card-material p-5 shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <i className="fa-solid fa-cookie-bite text-[var(--accent)] text-lg" />
          </div>
          <div className="flex-1">
            <h4 className="font-[var(--font-subheading)] text-sm font-semibold text-[var(--text-primary)] mb-1">Cookie Preferences</h4>
            <p className="text-xs text-[var(--text-secondary)] mb-3 leading-relaxed">
              Joylix uses cookies to improve your browsing experience, personalise content, and analyse site traffic. You can accept all cookies or limit to essentials only. Learn more in our{' '}
              <a href="/legal/cookies" className="text-[var(--accent)] hover:underline">Cookie Policy</a>.
            </p>
            <div className="flex flex-wrap gap-2">
              <button onClick={handleAccept} className="btn-primary text-xs py-2 px-4">
                Accept all
              </button>
              <button onClick={handleNecessaryOnly} className="btn-outline text-xs py-2 px-4">
                Essential only
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
