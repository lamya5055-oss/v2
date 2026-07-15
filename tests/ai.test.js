import { describe, it, expect, beforeEach } from 'vitest';
import {
  getPlaceWorkingHours,
  isPlaceOpen,
  generateAIPlan,
  swapActivity,
  recreateDay,
} from '../js/ai.js';
import { state } from '../js/state.js';

// A weekday that is NOT Sunday (2026-07-15 is a Wednesday) to avoid Sunday-closed rules
const WEDNESDAY = '2026-07-15';

function makePlace(overrides = {}) {
  return {
    id: 'p1',
    cityId: 'riyadh',
    name: { ar: 'مكان', en: 'Place' },
    description: { ar: 'وصف', en: 'Desc' },
    category: 'heritage',
    rating: 4.5,
    priceRange: 2,
    openingHours: { ar: '8:00 ص - 9:00 م', en: '8:00 AM - 9:00 PM' },
    ...overrides,
  };
}

beforeEach(() => {
  localStorage.clear();
  state.activeUser = null;
});

describe('getPlaceWorkingHours', () => {
  it('returns null for a missing place', () => {
    expect(getPlaceWorkingHours(null, WEDNESDAY)).toBeNull();
  });

  it('parses a standard AM/PM English range into minutes since midnight', () => {
    const place = makePlace({ openingHours: { en: '8:00 AM - 9:00 PM', ar: '' } });
    expect(getPlaceWorkingHours(place, WEDNESDAY)).toEqual({
      open: 8 * 60,
      close: 21 * 60,
      closed: false,
    });
  });

  it('parses Arabic ص/م markers when English is absent', () => {
    const place = makePlace({ openingHours: { ar: '9:00 ص - 5:00 م', en: '' } });
    expect(getPlaceWorkingHours(place, WEDNESDAY)).toEqual({
      open: 9 * 60,
      close: 17 * 60,
      closed: false,
    });
  });

  it('detects 24/7 / always open', () => {
    const place = makePlace({ openingHours: { en: 'Always Open', ar: '' } });
    expect(getPlaceWorkingHours(place, WEDNESDAY)).toEqual({ open: 0, close: 1440, closed: false });
  });

  it('detects closed-on-day rules (English)', () => {
    // 2026-07-19 is a Sunday
    const place = makePlace({ openingHours: { en: 'Closed Sundays, otherwise 9AM-5PM', ar: '' } });
    expect(getPlaceWorkingHours(place, '2026-07-19')).toEqual({ closed: true });
  });

  it('detects closed-on-day rules (Arabic)', () => {
    const place = makePlace({ openingHours: { ar: 'مغلق الأحد', en: '' } });
    expect(getPlaceWorkingHours(place, '2026-07-19')).toEqual({ closed: true });
  });

  it('falls back to default 09:00-22:00 when hours are unparseable', () => {
    const place = makePlace({ openingHours: { en: 'sometimes', ar: '' } });
    expect(getPlaceWorkingHours(place, WEDNESDAY)).toEqual({ open: 540, close: 1320, closed: false });
  });

  it('handles 12 AM / 12 PM boundary conversions', () => {
    const place = makePlace({ openingHours: { en: '12:00 AM - 12:00 PM', ar: '' } });
    expect(getPlaceWorkingHours(place, WEDNESDAY)).toEqual({ open: 0, close: 12 * 60, closed: false });
  });
});

describe('isPlaceOpen', () => {
  it('returns true when the requested window is within opening hours', () => {
    const place = makePlace({ openingHours: { en: '8:00 AM - 9:00 PM', ar: '' } });
    expect(isPlaceOpen(place, WEDNESDAY, '09:00', '11:00')).toBe(true);
  });

  it('returns false when the requested window is outside opening hours', () => {
    const place = makePlace({ openingHours: { en: '8:00 AM - 10:00 AM', ar: '' } });
    expect(isPlaceOpen(place, WEDNESDAY, '13:00', '15:00')).toBe(false);
  });

  it('returns false when the place is closed that day', () => {
    const place = makePlace({ openingHours: { en: 'Closed Sundays', ar: '' } });
    expect(isPlaceOpen(place, '2026-07-19', '09:00', '11:00')).toBe(false);
  });

  it('handles overnight opening hours that cross midnight', () => {
    const place = makePlace({ openingHours: { en: '4:00 PM - 2:00 AM', ar: '' } });
    // 5pm-8pm sits inside the first (pre-midnight) segment
    expect(isPlaceOpen(place, WEDNESDAY, '17:00', '20:00')).toBe(true);
  });
});

describe('generateAIPlan', () => {
  beforeEach(() => {
    localStorage.setItem('jadwal_ai_profile', JSON.stringify({ interests: {}, deletedPlaceIds: [], viewedIds: [] }));
    localStorage.setItem('jadwal_custom_places', JSON.stringify([
      makePlace({ id: 'c_food', category: 'food', rating: 4.9 }),
      makePlace({ id: 'c_nature', category: 'nature', rating: 4.8 }),
      makePlace({ id: 'c_heritage', category: 'heritage', rating: 4.7 }),
    ]));
    localStorage.setItem('jadwal_favorites', JSON.stringify([]));
  });

  const baseAnswers = {
    cityId: 'riyadh',
    budget: '2',
    daysCount: 2,
    interests: ['food'],
    activityLevel: 'medium',
    favoritesOption: 'favIgnore',
    startDate: WEDNESDAY,
    startTime: '09:00',
    endTime: '22:00',
  };

  it('produces a trip with the requested number of days and slots', () => {
    const trip = generateAIPlan(baseAnswers);
    expect(trip.days).toHaveLength(2);
    for (const day of trip.days) {
      expect(day.morning).toBeTruthy();
      expect(day.afternoon).toBeTruthy();
      expect(day.evening).toBeTruthy();
    }
  });

  it('carries the request metadata into the trip', () => {
    const trip = generateAIPlan(baseAnswers);
    expect(trip.cityId).toBe('riyadh');
    expect(trip.daysCount).toBe(2);
    expect(trip.budget).toBe('2');
    expect(trip.startDate).toBe(WEDNESDAY);
    expect(trip.id).toMatch(/^trip_/);
  });

  it('uses defaults for missing start date/time', () => {
    const trip = generateAIPlan({ ...baseAnswers, startDate: undefined, startTime: undefined, endTime: undefined });
    expect(trip.startTime).toBe('09:00');
    expect(trip.endTime).toBe('22:00');
    expect(trip.startDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('excludes places the user previously deleted (negative feedback)', () => {
    localStorage.setItem('jadwal_ai_profile', JSON.stringify({
      interests: {}, deletedPlaceIds: ['c_food', 'c_nature', 'c_heritage'], viewedIds: [],
    }));
    const trip = generateAIPlan(baseAnswers);
    const usedIds = trip.days.flatMap(d => [d.morning.id, d.afternoon.id, d.evening.id]);
    // None of the deleted custom places may appear in the generated plan
    expect(usedIds).not.toContain('c_food');
    expect(usedIds).not.toContain('c_nature');
    expect(usedIds).not.toContain('c_heritage');
  });

  it('respects favOnly by only using favorited places', () => {
    state.activeUser = { email: 'user@jadwal.sa', name: 'User' };
    localStorage.setItem('jadwal_favorites', JSON.stringify(['c_food']));
    const trip = generateAIPlan({ ...baseAnswers, favoritesOption: 'favOnly' });
    const nonFallback = trip.days
      .flatMap(d => [d.morning, d.afternoon, d.evening])
      .filter(p => !p.id.startsWith('fallback_') && !p.id.includes('fallback'));
    // Only the single favorite (or fallbacks) can appear
    for (const p of nonFallback) {
      expect(p.id.startsWith('c_food')).toBe(true);
    }
  });
});

describe('swapActivity', () => {
  beforeEach(() => {
    localStorage.setItem('jadwal_ai_profile', JSON.stringify({ interests: {}, deletedPlaceIds: [], viewedIds: [] }));
    localStorage.setItem('jadwal_custom_places', JSON.stringify([
      makePlace({ id: 'a', category: 'food', rating: 4.0 }),
      makePlace({ id: 'b', category: 'food', rating: 4.9 }),
    ]));
  });

  function makeTrip() {
    return {
      cityId: 'riyadh',
      startDate: WEDNESDAY,
      days: [{
        dayIndex: 1,
        morning: makePlace({ id: 'a', category: 'food' }),
        afternoon: null,
        evening: null,
        morningStartTime: '09:30',
        morningEndTime: '11:30',
      }],
    };
  }

  it('replaces the slot with a different same-category candidate', () => {
    const trip = makeTrip();
    const ok = swapActivity(trip, 1, 'morning', 'a');
    expect(ok).toBe(true);
    expect(trip.days[0].morning.id).not.toBe('a');
    expect(trip.days[0].morning.category).toBe('food');
  });

  it('returns false for a non-existent day index', () => {
    const trip = makeTrip();
    expect(swapActivity(trip, 99, 'morning', 'a')).toBe(false);
  });
});

describe('recreateDay', () => {
  beforeEach(() => {
    localStorage.setItem('jadwal_ai_profile', JSON.stringify({ interests: {}, deletedPlaceIds: [], viewedIds: [] }));
    localStorage.setItem('jadwal_custom_places', JSON.stringify([
      makePlace({ id: 'x', category: 'food', rating: 4.5 }),
    ]));
  });

  it('regenerates the target day in place', () => {
    const trip = {
      cityId: 'riyadh',
      startDate: WEDNESDAY,
      startTime: '09:00',
      endTime: '22:00',
      budget: '2',
      interests: ['food'],
      activityLevel: 'medium',
      days: [{ dayIndex: 1, morning: null, afternoon: null, evening: null }],
    };
    const ok = recreateDay(trip, 1, { budget: '2', interests: ['food'], activityLevel: 'medium' });
    expect(ok).toBe(true);
    expect(trip.days[0].morning).toBeTruthy();
  });

  it('returns false when the day index is not present', () => {
    const trip = {
      cityId: 'riyadh',
      startDate: WEDNESDAY,
      startTime: '09:00',
      endTime: '22:00',
      budget: '2',
      interests: ['food'],
      activityLevel: 'medium',
      days: [{ dayIndex: 1 }],
    };
    expect(recreateDay(trip, 5, { budget: '2', interests: ['food'], activityLevel: 'medium' })).toBe(false);
  });
});
