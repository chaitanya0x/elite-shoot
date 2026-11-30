import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="py-24 md:py-32 bg-[#121212] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
              Our Process
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
              FROM IDEA TO{' '}
              <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                FINAL FRAME
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed">
            A disciplined four-stage production rhythm engineered for creative clarity and
            predictable delivery.
          </p>
        </div>

        {/* Horizontal Timeline */}
        <div className="relative mt-14">
          {/* Desktop connecting hairline track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-gradient-to-r from-[#C9A96E] via-[#C9A96E]/60 to-white/15"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <Reveal key={item.step} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`w-full text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] pt-0 lg:pt-12 transition-colors`}
                  >
                    {/* Step Node */}
                    <div className="flex items-center gap-4 mb-5 lg:mb-6">
                      <span
                        className={`lg:absolute lg:top-0 inline-flex items-center justify-center w-12 h-12 border font-display text-xl tracking-[0.08em] tabular-nums transition-colors duration-200 ${
                          isSelected
                            ? 'bg-[#C9A96E] text-[#080808] border-[#C9A96E]'
                            : 'bg-[#080808] text-[#C9A96E] border-[#C9A96E]/45 group-hover:border-[#C9A96E]'
                        }`}
                      >
                        {item.step}
                      </span>
                    </div>

                    <div
                      className={`p-6 border transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#080808] border-[#C9A96E]/60'
                          : 'bg-[#080808]/60 border-white/10 group-hover:border-white/25'
                      }`}
                    >
                      <div className="text-[11px] uppercase tracking-[0.16em] text-[#C9A96E] mb-2">
                        Step {item.step}
                      </div>
                      <h3 className="font-display text-3xl tracking-[0.05em] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-white/85 leading-relaxed">
                        {item.description}
                      </p>
                      <p className="mt-3 pt-3 border-t border-white/10 text-xs text-[#A0A0A0] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
