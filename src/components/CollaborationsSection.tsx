import { ArrowUpRight, Instagram } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface CollaborationsSectionProps {
  onCollaborateClick: () => void;
}

export function CollaborationsSection({
  onCollaborateClick,
}: CollaborationsSectionProps) {
  return (
    <section
      id="collaborations"
      className="py-24 md:py-32 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden bg-[#121212] border border-white/10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Visual Backdrop / Creator Shoot Frame */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[440px] bg-[#0b0b0b] overflow-hidden group">
            {SITE_CONFIG.collabImageUrl ? (
              <img
                src={SITE_CONFIG.collabImageUrl}
                alt="Creator and influencer filming collaboration with ELITE SHOOT"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="relative w-full h-full flex flex-col justify-between p-7 bg-gradient-to-br from-[#1b150e] via-[#101010] to-[#080808]">
                <svg
                  viewBox="0 0 500 500"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                >
                  <defs>
                    <radialGradient id="creatorRim" cx="35%" cy="35%" r="60%">
                      <stop offset="0%" stopColor="#C9A96E" stopOpacity="0.34" />
                      <stop offset="55%" stopColor="#261c12" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#080808" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="500" height="500" fill="url(#creatorRim)" />

                  {/* Two overlapping cinema light cones representing co-creation */}
                  <polygon
                    points="60,40 160,40 310,470 110,470"
                    fill="rgba(201,169,110,0.12)"
                  />
                  <polygon
                    points="380,60 450,60 360,470 220,470"
                    fill="rgba(255,255,255,0.05)"
                  />

                  {/* Creator & Director framing silhouettes */}
                  <circle
                    cx="215"
                    cy="225"
                    r="44"
                    fill="#0C0C0C"
                    stroke="rgba(201,169,110,0.55)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 135 470 C 140 340 175 290 215 290 C 255 290 290 340 295 470 Z"
                    fill="#0C0C0C"
                    stroke="rgba(201,169,110,0.38)"
                    strokeWidth="1.5"
                  />

                  {/* Camera operator rig outline */}
                  <rect
                    x="305"
                    y="235"
                    width="72"
                    height="46"
                    fill="#141414"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="296"
                    cy="258"
                    r="16"
                    fill="#080808"
                    stroke="#C9A96E"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="341"
                    y1="281"
                    x2="312"
                    y2="470"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2.5"
                  />
                  <line
                    x1="341"
                    y1="281"
                    x2="372"
                    y2="470"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="2.5"
                  />
                </svg>

                <div className="relative z-10 text-[11px] uppercase tracking-[0.2em] text-[#C9A96E]">
                  Creator &amp; Brand Co-Production
                </div>

                <div className="relative z-10 mt-auto pt-16">
                  <div className="text-xs text-white/80 tracking-[0.12em] uppercase">
                    Reels · Branded Series · Studio Sessions
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Content Column */}
          <Reveal className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
              Collaborations
            </p>
            <h2 className="font-display text-4xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
              LET&apos;S CREATE SOMETHING{' '}
              <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                TOGETHER.
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#A0A0A0] leading-relaxed max-w-xl">
              We believe creativity grows through collaboration. We work with creators,
              influencers, businesses, and individuals who want to create something
              unique.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onCollaborateClick}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C9A96E] text-[#080808] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase hover:bg-[#d8bc86] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>COLLABORATE WITH US</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 border border-white/15 text-xs font-medium tracking-[0.12em] uppercase text-white/90 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors whitespace-nowrap shrink-0"
              >
                <Instagram className="w-4 h-4" />
                <span>DM {SITE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
