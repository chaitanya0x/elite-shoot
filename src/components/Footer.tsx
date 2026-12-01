import { Instagram, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/10 py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="flex items-center gap-4">
            <img
              src={SITE_CONFIG.logoPath}
              alt="ELITE SHOOT logo"
              className="w-12 h-12 object-cover bg-black border border-white/15 shrink-0"
            />
            <div>
              <div className="font-display text-2xl tracking-[0.14em] text-white">
                ELITE <span className="text-[#C9A96E]">SHOOT</span>
              </div>
              <p className="font-editorial italic text-sm text-[#A0A0A0] mt-0.5">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#A0A0A0]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#C9A96E] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direct Contact & Instagram */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2.5 text-sm">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 text-white hover:text-[#C9A96E] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#C9A96E]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-white hover:text-[#C9A96E] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#C9A96E]" />
              <span>{SITE_CONFIG.email}</span>
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-[#C9A96E] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#C9A96E]" />
              <span>Instagram: {SITE_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A0A0A0]">
          <p>&copy; 2026 ELITE SHOOT. All Rights Reserved.</p>
          <p className="text-[11px] tracking-[0.16em] uppercase text-white/45">
            built by chaitanya
          </p>
          <p className="text-white/50">
            Cinematic Video Production · Reels · Business Promotions
          </p>
        </div>
      </div>
    </footer>
  );
}
