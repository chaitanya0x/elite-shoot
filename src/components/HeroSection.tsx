import { useEffect, useRef } from 'react';
import { ArrowDownRight, Instagram, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface HeroSectionProps {
  onExploreWork: () => void;
  onCollaborateClick: () => void;
}

export function HeroSection({
  onExploreWork,
  onCollaborateClick,
}: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (SITE_CONFIG.heroVideoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timerId = 0;
    let time = 0;
    let inView = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Deep cinema obsidian backdrop
      const baseGrad = ctx.createRadialGradient(
        w * (0.68 + Math.sin(time * 0.25) * 0.05),
        h * (0.45 + Math.cos(time * 0.2) * 0.04),
        w * 0.03,
        w * 0.55,
        h * 0.5,
        w * 0.72
      );
      baseGrad.addColorStop(0, '#312413');
      baseGrad.addColorStop(0.42, '#14110d');
      baseGrad.addColorStop(1, '#080808');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      // Anamorphic champagne light streak
      const flareY = h * (0.46 + Math.sin(time * 0.35) * 0.03);
      const flareGrad = ctx.createLinearGradient(w * 0.25, flareY, w, flareY);
      flareGrad.addColorStop(0, 'rgba(201, 169, 110, 0)');
      flareGrad.addColorStop(0.45, 'rgba(201, 169, 110, 0.24)');
      flareGrad.addColorStop(0.65, 'rgba(255, 232, 188, 0.22)');
      flareGrad.addColorStop(1, 'rgba(201, 169, 110, 0)');
      ctx.fillStyle = flareGrad;
      ctx.fillRect(w * 0.25, flareY - 2, w * 0.75, 4);

      // Atmospheric drifting optical bokeh circles
      const bokehPositions = [
        { x: 0.74, y: 0.34, r: 0.14, speed: 0.28, alpha: 0.16 },
        { x: 0.85, y: 0.62, r: 0.18, speed: 0.18, alpha: 0.1 },
        { x: 0.62, y: 0.5, r: 0.08, speed: 0.34, alpha: 0.18 },
      ];
      for (const orb of bokehPositions) {
        const ox = w * (orb.x + Math.sin(time * orb.speed) * 0.02);
        const oy = h * (orb.y + Math.cos(time * orb.speed * 0.8) * 0.02);
        const radius = Math.min(w, h) * orb.r;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, radius);
        g.addColorStop(0, `rgba(201, 169, 110, ${orb.alpha})`);
        g.addColorStop(0.65, `rgba(201, 169, 110, ${orb.alpha * 0.3})`);
        g.addColorStop(1, 'rgba(201, 169, 110, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cinema viewfinder & optics reticle on right third (desktop visibility)
      if (w > 640) {
        const reticleX = w * 0.75;
        const reticleY = h * 0.47;
        const boxW = Math.min(w, h) * 0.42;
        const boxH = boxW * 0.62;
        const corner = 22;

        const left = reticleX - boxW / 2;
        const right = reticleX + boxW / 2;
        const top = reticleY - boxH / 2;
        const bottom = reticleY + boxH / 2;

        ctx.strokeStyle = 'rgba(201, 169, 110, 0.32)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(left, top + corner);
        ctx.lineTo(left, top);
        ctx.lineTo(left + corner, top);
        ctx.moveTo(right - corner, top);
        ctx.lineTo(right, top);
        ctx.lineTo(right, top + corner);
        ctx.moveTo(left, bottom - corner);
        ctx.lineTo(left, bottom);
        ctx.lineTo(left + corner, bottom);
        ctx.moveTo(right - corner, bottom);
        ctx.lineTo(right, bottom);
        ctx.lineTo(right, bottom - corner);
        ctx.stroke();

        // Concentric cinema lens rings
        ctx.strokeStyle = 'rgba(201, 169, 110, 0.22)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(reticleX, reticleY, boxH * 0.36, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.setLineDash([4, 7]);
        ctx.beginPath();
        ctx.arc(reticleX, reticleY, boxH * 0.48, time * 0.15, time * 0.15 + Math.PI * 1.6);
        ctx.stroke();
        ctx.setLineDash([]);

        // Viewfinder lens metadata
        ctx.fillStyle = 'rgba(201, 169, 110, 0.65)';
        ctx.font = '500 11px monospace';
        ctx.fillText('24.00 FPS  ·  35MM ANAMORPHIC', left + 10, bottom - 12);
      }

      // Subtle NLE editing timeline bars at bottom right
      const trackY = h - 42;
      const trackStart = w * 0.55;
      const trackWidth = w * 0.38;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.fillRect(trackStart, trackY, trackWidth, 2);
      ctx.fillRect(trackStart + trackWidth * 0.12, trackY + 8, trackWidth * 0.54, 2);

      const playheadX = trackStart + ((time * 0.08) % 1) * trackWidth;
      ctx.fillStyle = 'rgba(201, 169, 110, 0.85)';
      ctx.fillRect(playheadX, trackY - 6, 2, 20);
    };

    drawFrame();

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    }

    if (!reducedMotion) {
      timerId = window.setInterval(() => {
        if (!inView) return;
        time += 0.05;
        drawFrame();
      }, 50);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (timerId) window.clearInterval(timerId);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#080808]"
    >
      {/* Background Video or Cinema Canvas */}
      <div className="absolute inset-0 z-0">
        {SITE_CONFIG.heroVideoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            src={SITE_CONFIG.heroVideoUrl}
          />
        ) : (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="w-full h-full block"
          />
        )}
        <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/75 to-[#080808]/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/65 pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Clean unboxed Instagram handle label */}
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#C9A96E] hover:text-white transition-colors mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
          >
            <Instagram className="w-4 h-4" />
            <span>{SITE_CONFIG.instagramHandle}</span>
          </a>

          {/* Main Display Heading */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[0.94] tracking-[0.03em] text-white text-balance">
            WE DON&apos;T JUST SHOOT.
            <br />
            WE CREATE{' '}
            <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
              EXPERIENCES.
            </span>
          </h1>

          {/* Supporting Lead Copy */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-[#A0A0A0] max-w-xl leading-relaxed">
            Turning ordinary moments into extraordinary cinematic stories.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#C9A96E] text-[#080808] text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase hover:bg-[#d9bd88] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>EXPLORE OUR WORK</span>
            </button>

            <button
              type="button"
              onClick={onCollaborateClick}
              className="inline-flex items-center gap-2.5 px-7 py-4 border border-white/25 bg-[#121212]/70 text-white text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
            >
              <span>LET&apos;S COLLABORATE</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Editorial Capabilities Line */}
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A0A0A0] tracking-[0.12em] uppercase">
          <span>Cinematic Video Production · Instagram Reels · Brand Promotions</span>
          <a
            href="#about"
            className="text-white/75 hover:text-[#C9A96E] transition-colors whitespace-nowrap"
          >
            Scroll to explore ↓
          </a>
        </div>
      </div>
    </section>
  );
}
