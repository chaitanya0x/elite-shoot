import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export function LoadingCurtain() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return params.get('autostart') === '1' || reduced ? 'done' : 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 550);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 950);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] transition-opacity duration-500 pointer-events-none ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="w-20 h-20 overflow-hidden border border-[#C9A96E]/35 bg-black">
          <img
            src={SITE_CONFIG.logoPath}
            alt=""
            className="w-full h-full object-cover object-[50%_38%] scale-125"
          />
        </div>
        <div className="font-display text-3xl tracking-[0.22em] text-white">
          ELITE <span className="text-[#C9A96E]">SHOOT</span>
        </div>
        <div className="w-36 h-[1px] bg-white/15 overflow-hidden">
          <div className="h-full bg-[#C9A96E] animate-[pulse_0.6s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
