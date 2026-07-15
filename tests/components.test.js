import { describe, it, expect, beforeEach } from 'vitest';
import { renderRatingStars, PlaceCard, EventCard } from '../js/components.js';
import { state } from '../js/state.js';

beforeEach(() => {
  localStorage.clear();
  state.activeUser = null;
  state.lang = 'ar';
  state.initDatabase();
});

describe('renderRatingStars', () => {
  it('renders the numeric rating and a full complement of stars', () => {
    const html = renderRatingStars(4.5);
    // 4 full + 1 half = 5 star glyphs minimum
    const starCount = (html.match(/&#9733;/g) || []).length;
    expect(starCount).toBeGreaterThanOrEqual(5);
    expect(html).toContain('4.5');
  });

  it('renders 5 full stars for a perfect rating with no half star', () => {
    const html = renderRatingStars(5);
    const starCount = (html.match(/&#9733;/g) || []).length;
    expect(starCount).toBe(5);
  });

  it('rounds down when the fractional part is below 0.5 (no half star)', () => {
    const html = renderRatingStars(4.2);
    // 4 full + 1 empty = 5, no extra half-star span markup
    expect(html).toContain('4.2');
    expect(html).not.toContain('overflow: hidden');
  });

  it('includes a half-star span when the fraction is >= 0.5', () => {
    const html = renderRatingStars(3.5);
    expect(html).toContain('overflow: hidden');
  });
});

const samplePlace = {
  id: 'p1',
  name: { ar: 'قصر', en: 'Palace' },
  description: { ar: 'وصف عربي طويل جدا للاختبار يتجاوز خمسة وثمانين حرفا حتى يتم اقتطاعه في البطاقة المعروضة', en: 'A very long English description used to verify truncation happens at eighty five characters properly.' },
  category: 'heritage',
  image: 'http://example.com/a.jpg',
  rating: 4.7,
  priceRange: 3,
};

describe('PlaceCard', () => {
  it('embeds the place id and Arabic name in Arabic mode', () => {
    state.lang = 'ar';
    const html = PlaceCard(samplePlace);
    expect(html).toContain('data-id="p1"');
    expect(html).toContain('قصر');
    expect(html).toContain('#place?id=p1');
  });

  it('uses the English name in English mode', () => {
    state.lang = 'en';
    const html = PlaceCard(samplePlace);
    expect(html).toContain('Palace');
    expect(html).toContain('Details');
  });

  it('marks the favorite bubble when the place is favorited', () => {
    state.login('user@jadwal.sa', 'user123');
    state.toggleFavorite('p1');
    const html = PlaceCard(samplePlace);
    expect(html).toContain('is-fav');
  });

  it('does not mark the favorite bubble when not favorited', () => {
    const html = PlaceCard(samplePlace);
    expect(html).not.toContain('is-fav');
  });
});

const sampleEvent = {
  id: 'e1',
  name: { ar: 'مهرجان', en: 'Festival' },
  description: { ar: 'وصف الحدث', en: 'Event description text' },
  price: { ar: 'مجاني', en: 'Free' },
  image: 'http://example.com/e.jpg',
  rating: 4.3,
  startDate: '2026-08-01',
  endDate: '2026-08-10',
};

describe('EventCard', () => {
  it('renders event name, price and an event-typed link', () => {
    state.lang = 'en';
    const html = EventCard(sampleEvent);
    expect(html).toContain('Festival');
    expect(html).toContain('Free');
    expect(html).toContain('#place?id=e1&type=event');
    expect(html).toContain('data-id="e1"');
  });

  it('renders the Arabic name in Arabic mode', () => {
    state.lang = 'ar';
    const html = EventCard(sampleEvent);
    expect(html).toContain('مهرجان');
  });
});
