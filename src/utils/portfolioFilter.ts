import type { PortfolioCategory, PortfolioProject } from '../data/portfolio';

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  activeCategory: PortfolioCategory
): PortfolioProject[] {
  if (activeCategory === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === activeCategory);
}

export function formatTimecode(currentSeconds: number, totalSeconds: number): string {
  const clamp = (val: number) => Math.max(0, Math.floor(val));
  const fmt = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };
  return `${fmt(clamp(currentSeconds))} / ${fmt(clamp(totalSeconds))}`;
}
