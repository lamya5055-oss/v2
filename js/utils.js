// js/utils.js
//
// Shared utilities used across the app to avoid repeating the same
// localStorage, localization, date/time and icon-refresh boilerplate.

import { state } from './state.js';

// --- localStorage JSON helpers ---
// Wrap the repeated `JSON.parse(localStorage.getItem(key)) || fallback`
// and `localStorage.setItem(key, JSON.stringify(value))` patterns.
export const storage = {
  get(key, fallback = null) {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed === null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  getRaw(key, fallback = null) {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : raw;
  },
  setRaw(key, value) {
    localStorage.setItem(key, value);
  },
  has(key) {
    return localStorage.getItem(key) !== null;
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

// --- Localization helpers ---
export function isArabic() {
  return state.lang === 'ar';
}

// Pick one of two language-specific values based on the active language.
export function pickLang(ar, en) {
  return state.lang === 'ar' ? ar : en;
}

// Resolve a `{ ar, en }` localized field to a plain string for the active language.
export function localize(obj) {
  if (obj == null) return '';
  return state.lang === 'ar' ? (obj.ar ?? '') : (obj.en ?? '');
}

// --- Date/time helpers ---
export function formatDate(dateInput, options = undefined) {
  return new Date(dateInput).toLocaleDateString(state.lang === 'ar' ? 'ar-SA' : 'en-US', options);
}

// Today's date as an ISO `YYYY-MM-DD` string.
export function todayISO() {
  return new Date().toISOString().split('T')[0];
}

// A date offset from `base` by `offsetDays`, as an ISO `YYYY-MM-DD` string.
export function dateStringWithOffset(base, offsetDays) {
  const d = new Date(base);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

// Convert an `HH:MM` string to minutes since midnight.
export function hhmmToMinutes(timeStr) {
  const parts = timeStr.split(':');
  return parseInt(parts[0]) * 60 + parseInt(parts[1]);
}

// Convert minutes since midnight to an `HH:MM` string.
export function minutesToTimeStr(m) {
  const hh = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

// --- Icons ---
// Refresh Lucide icons, guarding against the library not being loaded yet.
export function refreshIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}
