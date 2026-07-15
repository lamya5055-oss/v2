import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { localizeNumber, parseHash } from '../js/router.js';
import { state } from '../js/state.js';

describe('localizeNumber', () => {
  afterEach(() => { state.lang = 'ar'; });

  it('converts western digits to Arabic-Indic numerals in Arabic mode', () => {
    state.lang = 'ar';
    expect(localizeNumber(2026)).toBe('٢٠٢٦');
    expect(localizeNumber('4.5')).toBe('٤.٥');
  });

  it('leaves numbers untouched in English mode', () => {
    state.lang = 'en';
    expect(localizeNumber(2026)).toBe(2026);
  });
});

describe('parseHash', () => {
  // Replace window.location with a plain stub so assigning to `hash` does not
  // fire a real `hashchange` event, which the singleton Router listens to and
  // would try to perform a full DOM render in response.
  const originalLocation = window.location;
  const setHash = (h) => { window.location.hash = h; };
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      writable: true,
      value: { hash: '' },
    });
  });
  afterEach(() => {
    Object.defineProperty(window, 'location', {
      configurable: true,
      writable: true,
      value: originalLocation,
    });
  });

  it('defaults to #home when no hash is present', () => {
    setHash('');
    expect(parseHash()).toEqual({ path: '#home', query: {} });
  });

  it('parses a bare path', () => {
    setHash('#explore');
    expect(parseHash()).toEqual({ path: '#explore', query: {} });
  });

  it('parses a path with query parameters', () => {
    setHash('#place?id=masmak&type=event');
    expect(parseHash()).toEqual({ path: '#place', query: { id: 'masmak', type: 'event' } });
  });

  it('decodes URI-encoded query values', () => {
    setHash('#search?q=' + encodeURIComponent('قصر المصمك'));
    const { path, query } = parseHash();
    expect(path).toBe('#search');
    expect(query.q).toBe('قصر المصمك');
  });

  it('handles a query key without a value', () => {
    setHash('#page?flag');
    expect(parseHash().query.flag).toBe('');
  });
});
