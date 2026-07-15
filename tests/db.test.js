import { describe, it, expect } from 'vitest';
import { CITIES, CATEGORIES, PLACES, EVENTS } from '../js/db.js';

const isBilingual = (obj) =>
  obj && typeof obj.ar === 'string' && obj.ar.length > 0 &&
  typeof obj.en === 'string' && obj.en.length > 0;

describe('CITIES', () => {
  it('is a non-empty list with unique ids', () => {
    expect(CITIES.length).toBeGreaterThan(0);
    const ids = CITIES.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every city has bilingual name/region and coordinates', () => {
    for (const c of CITIES) {
      expect(isBilingual(c.name)).toBe(true);
      expect(isBilingual(c.region)).toBe(true);
      expect(typeof c.coordinates.lat).toBe('number');
      expect(typeof c.coordinates.lng).toBe('number');
    }
  });
});

describe('CATEGORIES', () => {
  it('has unique ids and bilingual names', () => {
    const ids = CATEGORIES.map(c => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of CATEGORIES) {
      expect(isBilingual(c.name)).toBe(true);
      expect(typeof c.icon).toBe('string');
    }
  });
});

describe('PLACES', () => {
  const cityIds = new Set(CITIES.map(c => c.id));
  const categoryIds = new Set(CATEGORIES.map(c => c.id));

  it('has unique ids', () => {
    const ids = PLACES.map(p => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('references only known cities and categories', () => {
    for (const p of PLACES) {
      expect(cityIds.has(p.cityId)).toBe(true);
      expect(categoryIds.has(p.category)).toBe(true);
    }
  });

  it('has valid ratings and price tiers', () => {
    for (const p of PLACES) {
      expect(p.rating).toBeGreaterThanOrEqual(0);
      expect(p.rating).toBeLessThanOrEqual(5);
      expect(p.priceRange).toBeGreaterThanOrEqual(1);
      expect(p.priceRange).toBeLessThanOrEqual(4);
    }
  });

  it('has bilingual names and descriptions', () => {
    for (const p of PLACES) {
      expect(isBilingual(p.name)).toBe(true);
      expect(isBilingual(p.description)).toBe(true);
    }
  });
});

describe('EVENTS', () => {
  it('has unique ids and valid date ranges', () => {
    const ids = EVENTS.map(e => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const e of EVENTS) {
      expect(isBilingual(e.name)).toBe(true);
      const start = new Date(e.startDate);
      const end = new Date(e.endDate);
      expect(isNaN(start.getTime())).toBe(false);
      expect(isNaN(end.getTime())).toBe(false);
      expect(end.getTime()).toBeGreaterThanOrEqual(start.getTime());
    }
  });
});
