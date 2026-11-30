import { ArrowUpRight } from 'lucide-react';
import { FULL_CAPABILITIES, SERVICES } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceValue: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-[#121212] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
              Our Services
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
              PRODUCTION{' '}
              <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                CRAFT
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A0A0A0] max-w-md leading-relaxed">
            Our team handles the complete process—from creative planning and cinema-grade
            shooting to rhythmic editing and on-time final delivery.
          </p>
        </div>

        {/* 6 Animated Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.number}
              delayMs={index * 60}
              className={index === 0 ? 'lg:col-span-2' : ''}
            >
              <article className="h-full group flex flex-col justify-between p-7 sm:p-8 bg-[#080808] border border-white/10 hover:border-[#C9A96E]/60 transition-colors duration-200">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-3xl text-[#C9A96E] tabular-nums tracking-[0.08em]">
                    {service.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#A0A0A0]">
                    {service.deliverableNote}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-3xl tracking-[0.05em] text-white group-hover:text-[#C9A96E] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-xl">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectService(service.optionValue)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:text-[#C9A96E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                >
                  <span>Book This Service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Full 10-Service Scope Index (clean unboxed typographic list) */}
        <div className="mt-14 pt-8 border-t border-white/10">
          <div className="text-xs uppercase tracking-[0.2em] text-[#C9A96E] mb-4">
            Complete Studio Capabilities
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#A0A0A0]">
            {FULL_CAPABILITIES.map((capability, idx) => (
              <span key={capability} className="inline-flex items-center gap-4">
                <span className="text-white/85">{capability}</span>
                {idx < FULL_CAPABILITIES.length - 1 && (
                  <span aria-hidden="true" className="text-[#C9A96E]/55">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
