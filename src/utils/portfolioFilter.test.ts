import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { filterPortfolioProjects, formatTimecode } from './portfolioFilter';

test('filterPortfolioProjects returns all projects when category is All', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);
});

test('filterPortfolioProjects returns only matching category items', () => {
  const storePromos = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Store Promotions');
  assert.ok(storePromos.length >= 1);
  assert.ok(storePromos.every((item) => item.category === 'Store Promotions'));
});

test('formatTimecode formats current and total seconds with zero padding', () => {
  assert.equal(formatTimecode(0, 15), '00:00 / 00:15');
  assert.equal(formatTimecode(68, 125), '01:08 / 02:05');
  assert.equal(formatTimecode(-4, 10), '00:00 / 00:10');
});
