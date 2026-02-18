'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'joylix_age_verified';

export default function AgeVerification() {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const verified = localStorage.getItem(STORAGE_KEY);
    setShow(!verified);
    setReady(true);
  }, []);

  const handleConfirm = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setShow(false);
  };

  const handleDeny = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!ready || !show) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="card-material mx-4 max-w-md p-8 text-center shadow-[0_16px_48px_rgba(108,99,255,0.12)]">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--bg-surface-alt)] border border-[var(--border-color)]">
          <span className="text-2xl font-bold text-[var(--accent)]">18+</span>
        </div>
        <h2 className="font-[var(--font-heading)] text-xl text-[var(--text-primary)] mb-3">Age Verification</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
          Joylix.games is designed exclusively for adults aged 18 and above. We offer free social games only — no real-money gambling takes place. By proceeding, you confirm you meet the minimum age requirement.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button onClick={handleConfirm} className="btn-primary text-sm">
            I am 18 or older
          </button>
          <button onClick={handleDeny} className="btn-outline text-sm">
            Under 18
          </button>
        </div>
      </div>
    </div>
  );
}
