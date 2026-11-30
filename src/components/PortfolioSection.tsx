import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { Reveal } from './Reveal';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/portfolio';
import { filterPortfolioProjects } from '../utils/portfolioFilter';
import { ProjectVisualPoster } from './ProjectVisualPoster';

interface PortfolioSectionProps {
  onOpenProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onOpenProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(
    () => filterPortfolioProjects(PORTFOLIO_PROJECTS, activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="work"
      className="py-24 md:py-32 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
              Selected Productions
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[0.04em] text-white leading-[0.95] text-balance">
              OUR{' '}
              <span className="font-editorial italic font-medium text-[#C9A96E] tracking-normal">
                WORK
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed">
            Explore our latest store promotions, Reels, product visuals, and creator
            collaborations. Click any frame to launch the showreel player.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                  isActive
                    ? 'bg-[#C9A96E] text-[#080808] border-[#C9A96E] font-semibold'
                    : 'bg-[#121212] text-[#A0A0A0] border-white/10 hover:text-white hover:border-white/30'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        {visibleProjects.length === 0 ? (
          <div className="py-16 text-center border border-white/10 bg-[#121212] mt-10">
            <p className="text-white text-base">
              No projects found in &ldquo;{activeCategory}&rdquo; yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C9A96E] text-[#080808] cursor-pointer"
            >
              View All Projects
            </button>
          </div>
        ) : (
          <div
            data-testid="portfolio-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleProjects.map((project, index) => {
              const showCustomImg =
                Boolean(project.thumbnailUrl) && !brokenImages[project.id];
              const isWide =
                activeCategory === 'All' && project.featuredSpan;

              return (
                <Reveal
                  key={project.id}
                  delayMs={index * 50}
                  className={isWide ? 'lg:col-span-2' : ''}
                >
                  <article className="h-full group relative overflow-hidden bg-[#121212] border border-white/10 hover:border-[#C9A96E]/65 transition-colors duration-300">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Play ${project.title} (${project.category})`}
                    className="w-full h-full text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                  >
                    {/* Visual Frame */}
                    <div
                      className={`relative overflow-hidden bg-[#0b0b0b] ${
                        isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                        {showCustomImg ? (
                          <img
                            src={project.thumbnailUrl}
                            alt={project.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ProjectVisualPoster
                            theme={project.sceneTheme}
                            title={project.title}
                          />
                        )}
                      </div>

                      {/* Cinema Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/35 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300" />

                      {/* Centered Play Reticle */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-14 h-14 flex items-center justify-center rounded-full border border-[#C9A96E]/80 bg-[#080808]/75 text-[#C9A96E] group-hover:bg-[#C9A96E] group-hover:text-[#080808] transition-all duration-200 group-hover:scale-105">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-[#C9A96E] uppercase tracking-[0.14em]">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span className="text-[#A0A0A0] tabular-nums">
                          {project.duration}
                        </span>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span className="text-[#A0A0A0]">
                          {project.aspectLabel}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl tracking-[0.04em] text-white group-hover:text-[#C9A96E] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#A0A0A0] leading-relaxed line-clamp-2">
                        {project.shortDescription}
                      </p>
                    </div>
                  </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
