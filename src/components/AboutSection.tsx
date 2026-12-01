import { useState } from 'react';
import { Camera } from 'lucide-react';
import { FOUNDERS, SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function AboutSection() {
  const [brokenPhotos, setBrokenPhotos] = useState<Record<string, boolean>>({});
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Narrative */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
                About Us
              </p>
              <h2 className="font-display text-5xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
                BEHIND THE{' '}
                <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                  LENS
                </span>
              </h2>

              <div className="mt-8 space-y-5 text-base sm:text-[17px] text-[#A0A0A0] leading-[1.7] max-w-xl">
                <p>
                  We are <strong className="text-white font-semibold">ELITE SHOOT</strong>,
                  a creative production team passionate about transforming ideas into
                  cinematic visuals. From shooting and editing to promotions and
                  collaborations, we bring creativity, precision, and professionalism to
                  every project.
                </p>
                <p>
                  Whether it&apos;s a local store looking for more visibility, a creator
                  building their identity, or an individual wanting cinematic memories, we
                  make every frame count.
                </p>
                <p className="font-editorial italic text-xl sm:text-2xl text-[#C9A96E] pt-2">
                  We shoot. We edit. We create. We deliver.
                </p>
              </div>
            </div>

            {/* Studio Craft Benchmarks (adjacent proof strip) */}
            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <div className="font-display text-3xl sm:text-4xl text-white tabular-nums">
                  10+
                </div>
                <div className="mt-1 text-xs text-[#A0A0A0] uppercase tracking-[0.12em]">
                  Production Services
                </div>
              </div>
              <div>
                <div className="font-display text-3xl sm:text-4xl text-white tabular-nums">
                  4K
                </div>
                <div className="mt-1 text-xs text-[#A0A0A0] uppercase tracking-[0.12em]">
                  Cinema Workflow
                </div>
              </div>
              <div>
                <div className="font-display text-3xl sm:text-4xl text-[#C9A96E] tabular-nums">
                  100%
                </div>
                <div className="mt-1 text-xs text-[#A0A0A0] uppercase tracking-[0.12em]">
                  Deadline Focus
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Studio / Team Workspace Frame */}
          <Reveal delayMs={100} className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[380px] lg:min-h-full bg-[#121212] border border-white/10 overflow-hidden group">
              {SITE_CONFIG.aboutImageUrl ? (
                <img
                  src={SITE_CONFIG.aboutImageUrl}
                  alt="ELITE SHOOT creative production studio and camera workspace"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="relative w-full h-full min-h-[380px] flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[#181410] via-[#101010] to-[#080808]">
                  {/* Ambient studio key-light & color grading suite visual */}
                  <svg
                    viewBox="0 0 640 500"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
                  >
                    <defs>
                      <radialGradient id="studioWarmKey" cx="68%" cy="32%" r="55%">
                        <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.28" />
                        <stop offset="50%" stopColor="#C9A96E" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#080808" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="lensGlass" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#262018" />
                        <stop offset="100%" stopColor="#0B0B0B" />
                      </linearGradient>
                    </defs>

                    <rect width="640" height="500" fill="url(#studioWarmKey)" />

                    {/* Perspective studio floor grid */}
                    <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                      <line x1="0" y1="360" x2="640" y2="360" />
                      <line x1="0" y1="400" x2="640" y2="400" />
                      <line x1="0" y1="450" x2="640" y2="450" />
                      <line x1="180" y1="360" x2="40" y2="500" />
                      <line x1="320" y1="360" x2="320" y2="500" />
                      <line x1="460" y1="360" x2="600" y2="500" />
                    </g>

                    {/* Cinema camera optics & aperture geometry */}
                    <g transform="translate(360, 220)">
                      <circle
                        cx="0"
                        cy="0"
                        r="142"
                        fill="url(#lensGlass)"
                        stroke="rgba(201,169,110,0.32)"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="112"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeDasharray="4 6"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="82"
                        fill="none"
                        stroke="rgba(201,169,110,0.4)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="0"
                        cy="0"
                        r="48"
                        fill="rgba(201,169,110,0.08)"
                        stroke="rgba(255,255,255,0.22)"
                      />
                      {/* Aperture blades */}
                      <path
                        d="M -36 -20 L 22 -42 L 42 18 L -14 42 Z"
                        fill="none"
                        stroke="rgba(201,169,110,0.45)"
                        strokeWidth="1"
                      />
                    </g>

                    {/* NLE Color Grading Waveform Monitor Frame */}
                    <g transform="translate(42, 270)">
                      <rect
                        x="0"
                        y="0"
                        width="235"
                        height="128"
                        fill="rgba(12,12,12,0.9)"
                        stroke="rgba(255,255,255,0.14)"
                      />
                      <line
                        x1="14"
                        y1="22"
                        x2="221"
                        y2="22"
                        stroke="rgba(255,255,255,0.08)"
                      />
                      {/* Waveform curve */}
                      <path
                        d="M 16 96 Q 48 56 76 74 T 136 46 T 192 68 T 222 50"
                        fill="none"
                        stroke="#C9A96E"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M 16 102 Q 52 72 86 84 T 148 64 T 222 76"
                        fill="none"
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="1"
                      />
                      {/* Timeline tracks */}
                      <rect x="16" y="108" width="90" height="5" fill="#C9A96E" fillOpacity="0.65" />
                      <rect x="112" y="108" width="64" height="5" fill="rgba(255,255,255,0.22)" />
                      <rect x="182" y="108" width="38" height="5" fill="rgba(255,255,255,0.12)" />
                    </g>
                  </svg>

                  {/* Top Studio Header Strip */}
                  <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                    <span>Studio Production Suite</span>
                    <span className="text-[#C9A96E] tabular-nums">24 FPS · 16:9</span>
                  </div>

                  {/* Brand Mark Integration (User's Startup Logo) */}
                  <div className="relative z-10 mt-auto pt-16 flex items-end justify-between gap-4">
                    <div className="flex items-center gap-4 bg-[#080808]/90 border border-white/10 p-3.5 max-w-sm">
                      <img
                        src={SITE_CONFIG.logoPath}
                        alt="ELITE SHOOT brand logo"
                        className="w-16 h-16 object-cover bg-black shrink-0 border border-white/10"
                      />
                      <div>
                        <div className="font-display text-xl tracking-[0.12em] text-white">
                          ELITE SHOOT
                        </div>
                        <div className="text-xs text-[#A0A0A0] leading-snug mt-0.5">
                          In-house cinematography, color grading, and Reels direction.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Startup Owners / Founders Showcase */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-2">
                Leadership
              </p>
              <h3 className="font-display text-4xl sm:text-5xl tracking-[0.04em] text-white leading-[0.95]">
                MEET THE{' '}
                <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                  OWNERS
                </span>
              </h3>
            </div>
            <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed">
              The creative duo leading ELITE SHOOT from initial concept and camera work
              to final color-graded delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {FOUNDERS.map((founder, index) => {
              const hasError = Boolean(brokenPhotos[founder.id]);
              return (
                <Reveal key={founder.id} delayMs={index * 80}>
                  <article className="group bg-[#121212] border border-white/10 hover:border-[#C9A96E]/55 transition-colors duration-300 overflow-hidden">
                    <div className="relative aspect-[5/4] overflow-hidden bg-[#0b0b0b]">
                      {hasError ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1b150e] to-[#080808] p-6 text-center">
                          <Camera className="w-8 h-8 text-[#C9A96E]" />
                          <span className="font-display text-2xl tracking-[0.08em] text-white">
                            {founder.label}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={founder.imagePath}
                          alt={`${founder.label} — ${founder.role}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenPhotos((prev) => ({
                              ...prev,
                              [founder.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/20 to-transparent opacity-80 pointer-events-none" />
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="text-xs uppercase tracking-[0.16em] text-[#C9A96E]">
                        {founder.label}
                      </div>
                      <h4 className="mt-2 font-display text-2xl sm:text-3xl tracking-[0.04em] text-white">
                        {founder.role}
                      </h4>
                      <p className="mt-2 text-sm text-[#A0A0A0] leading-relaxed">
                        {founder.focus}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
