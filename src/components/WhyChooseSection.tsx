import { WHY_CHOOSE_POINTS } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="py-24 md:py-32 bg-[#121212] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
              The Studio Standard
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
              WHY CHOOSE{' '}
              <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                ELITE SHOOT?
              </span>
            </h2>
            <p className="mt-6 text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-md">
              Built for store owners, brands, and creators who expect cinematic visual
              quality paired with reliable execution and punctual delivery.
            </p>
          </div>

          {/* Right Editorial 7-Point List */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {WHY_CHOOSE_POINTS.map((point, index) => (
              <Reveal key={point.index} delayMs={index * 40}>
                <div className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                <span className="font-display text-2xl text-[#C9A96E] tabular-nums shrink-0 w-10">
                  {point.index}
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A0A0A0] leading-relaxed">
                    {point.detail}
                  </p>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
