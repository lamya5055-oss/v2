import { describe, it, expect, beforeEach, vi } from 'vitest';
import { state } from '../js/state.js';

beforeEach(() => {
  localStorage.clear();
  state.activeUser = null;
  state.lang = 'ar';
  state.theme = 'light';
  state.listeners = [];
  state.initDatabase();
});

describe('initDatabase', () => {
  it('seeds all core collections in localStorage', () => {
    expect(JSON.parse(localStorage.getItem('jadwal_users')).length).toBeGreaterThan(0);
    expect(JSON.parse(localStorage.getItem('jadwal_favorites'))).toEqual([]);
    expect(JSON.parse(localStorage.getItem('jadwal_trips'))).toEqual([]);
    expect(JSON.parse(localStorage.getItem('jadwal_logs')).length).toBe(1);
    expect(JSON.parse(localStorage.getItem('jadwal_ai_profile'))).toMatchObject({
      interests: {}, deletedPlaceIds: [], viewedIds: [],
    });
  });

  it('does not overwrite existing users', () => {
    localStorage.setItem('jadwal_users', JSON.stringify([{ id: 'x', email: 'e', mobile: 'm', password: '$2abc', name: 'n' }]));
    state.initDatabase();
    const users = JSON.parse(localStorage.getItem('jadwal_users'));
    expect(users).toHaveLength(1);
    expect(users[0].id).toBe('x');
  });
});

describe('t / setLanguage / setTheme', () => {
  it('translates a known key in the active language', () => {
    state.lang = 'en';
    expect(state.t('navHome')).toBe('Home');
    state.lang = 'ar';
    expect(state.t('navHome')).toBe('الرئيسية');
  });

  it('returns the key itself when unknown', () => {
    expect(state.t('__nope__')).toBe('__nope__');
  });

  it('persists language and theme, notifying listeners', () => {
    const cb = vi.fn();
    state.subscribe(cb);
    state.setLanguage('en');
    state.setTheme('dark');
    expect(localStorage.getItem('jadwal_lang')).toBe('en');
    expect(localStorage.getItem('jadwal_theme')).toBe('dark');
    expect(cb).toHaveBeenCalledTimes(2);
  });
});

describe('subscribe / notifyListeners', () => {
  it('invokes subscribers and supports unsubscribe', () => {
    const cb = vi.fn();
    const unsub = state.subscribe(cb);
    state.notifyListeners();
    expect(cb).toHaveBeenCalledTimes(1);
    unsub();
    state.notifyListeners();
    expect(cb).toHaveBeenCalledTimes(1);
  });
});

describe('login', () => {
  it('logs in a seeded user with correct credentials', () => {
    const res = state.login('user@jadwal.sa', 'user123');
    expect(res.success).toBe(true);
    expect(state.activeUser.email).toBe('user@jadwal.sa');
    expect(localStorage.getItem('jadwal_session')).toBeTruthy();
  });

  it('rejects an unknown email', () => {
    const res = state.login('nobody@example.com', 'x');
    expect(res.success).toBe(false);
    expect(res.errorField).toBe('email');
  });

  it('rejects a wrong password', () => {
    const res = state.login('user@jadwal.sa', 'wrong');
    expect(res.success).toBe(false);
    expect(res.errorField).toBe('password');
  });

  it('rejects a blocked account', () => {
    const users = JSON.parse(localStorage.getItem('jadwal_users'));
    users.push({ id: 'b1', email: 'blocked@jadwal.sa', mobile: '+9', password: 'pw', name: 'B', role: 'user', status: 'blocked' });
    localStorage.setItem('jadwal_users', JSON.stringify(users));
    const res = state.login('blocked@jadwal.sa', 'pw');
    expect(res.success).toBe(false);
  });

  it('locks out after 5 failed attempts', () => {
    for (let i = 0; i < 5; i++) state.login('user@jadwal.sa', 'wrong');
    const res = state.login('user@jadwal.sa', 'user123');
    expect(res.success).toBe(false);
    expect(res.messageEn).toMatch(/Too many failed attempts/);
  });
});

describe('signup', () => {
  it('creates a new active user', () => {
    const res = state.signup('New User', 'new@jadwal.sa', '+966501111111', 'pw123');
    expect(res.success).toBe(true);
    expect(state.activeUser.email).toBe('new@jadwal.sa');
    const users = JSON.parse(localStorage.getItem('jadwal_users'));
    expect(users.find(u => u.email === 'new@jadwal.sa')).toBeTruthy();
  });

  it('rejects a duplicate email', () => {
    const res = state.signup('Dup', 'user@jadwal.sa', '+966508888888', 'pw');
    expect(res.success).toBe(false);
    expect(res.errorField).toBe('email');
  });

  it('rejects a duplicate mobile', () => {
    const res = state.signup('Dup', 'unique@jadwal.sa', '+966509999999', 'pw');
    expect(res.success).toBe(false);
    expect(res.errorField).toBe('phone');
  });
});

describe('logout', () => {
  it('clears the active session', () => {
    state.login('user@jadwal.sa', 'user123');
    state.logout();
    expect(state.activeUser).toBeNull();
    expect(localStorage.getItem('jadwal_session')).toBeNull();
  });
});

describe('favorites', () => {
  beforeEach(() => {
    state.login('user@jadwal.sa', 'user123');
  });

  it('toggles a favorite on and off', () => {
    expect(state.isFavorite('masmak')).toBe(false);
    expect(state.toggleFavorite('masmak')).toBe(true);
    expect(state.isFavorite('masmak')).toBe(true);
    state.toggleFavorite('masmak');
    expect(state.isFavorite('masmak')).toBe(false);
  });

  it('getFavorites returns full place objects', () => {
    state.toggleFavorite('masmak');
    const favs = state.getFavorites();
    expect(favs.some(p => p.id === 'masmak')).toBe(true);
  });

  it('blocks favoriting when logged out', () => {
    state.logout();
    expect(state.toggleFavorite('masmak')).toBe(false);
    expect(state.isFavorite('masmak')).toBe(false);
  });
});

describe('trips', () => {
  beforeEach(() => {
    state.login('user@jadwal.sa', 'user123');
  });

  it('saves, lists, and deletes a trip', () => {
    expect(state.saveTrip({ id: 't1', cityId: 'riyadh', daysCount: 2 })).toBe(true);
    let trips = state.getSavedTrips();
    expect(trips).toHaveLength(1);
    expect(trips[0].userId).toBe('user@jadwal.sa');
    state.deleteTrip('t1');
    expect(state.getSavedTrips()).toHaveLength(0);
  });

  it('replaces a trip with the same id rather than duplicating', () => {
    state.saveTrip({ id: 't1', cityId: 'riyadh', daysCount: 2 });
    state.saveTrip({ id: 't1', cityId: 'jeddah', daysCount: 5 });
    const trips = state.getSavedTrips();
    expect(trips).toHaveLength(1);
    expect(trips[0].cityId).toBe('jeddah');
  });

  it('returns no trips when logged out', () => {
    state.logout();
    expect(state.getSavedTrips()).toEqual([]);
  });
});

describe('custom places', () => {
  it('adds and deletes a custom place', () => {
    const place = { id: 'cp1', cityId: 'riyadh', name: { ar: 'ا', en: 'X' }, category: 'food' };
    state.addCustomPlace(place);
    expect(state.getPlaces().some(p => p.id === 'cp1')).toBe(true);
    state.deletePlace('cp1');
    expect(state.getPlaces().some(p => p.id === 'cp1')).toBe(false);
  });
});

describe('logAILearn', () => {
  beforeEach(() => {
    state.addCustomPlace({ id: 'lp1', cityId: 'riyadh', name: { ar: 'ا', en: 'X' }, category: 'nature' });
  });

  it('downweights a category on delete_activity', () => {
    state.logAILearn('delete_activity', { placeId: 'lp1' });
    const p = JSON.parse(localStorage.getItem('jadwal_ai_profile'));
    expect(p.deletedPlaceIds).toContain('lp1');
    expect(p.interests.nature).toBeCloseTo(-1.5);
  });

  it('upweights a category on first click_landmark only', () => {
    state.logAILearn('click_landmark', { placeId: 'lp1' });
    state.logAILearn('click_landmark', { placeId: 'lp1' });
    const p = JSON.parse(localStorage.getItem('jadwal_ai_profile'));
    expect(p.viewedIds).toEqual(['lp1']);
    expect(p.interests.nature).toBeCloseTo(0.5);
  });

  it('upweights interests based on search keywords', () => {
    state.logAILearn('search_landmark', { query: 'مطعم heritage' });
    const p = JSON.parse(localStorage.getItem('jadwal_ai_profile'));
    expect(p.interests.food).toBeCloseTo(1.0);
    expect(p.interests.heritage).toBeCloseTo(1.0);
  });
});

describe('addLog', () => {
  it('prepends logs and caps the history at 200', () => {
    localStorage.setItem('jadwal_logs', JSON.stringify([]));
    for (let i = 0; i < 205; i++) state.addLog('u', 'action', String(i));
    const logs = JSON.parse(localStorage.getItem('jadwal_logs'));
    expect(logs.length).toBe(200);
    expect(logs[0].details).toBe('204');
  });
});

describe('reviews', () => {
  it('adds a review to a place when logged in', () => {
    state.login('user@jadwal.sa', 'user123');
    const ok = state.addReview('masmak', 'place', 5, 'Great');
    expect(ok).toBe(true);
  });

  it('blocks reviews when logged out', () => {
    expect(state.addReview('masmak', 'place', 5, 'Great')).toBe(false);
  });

  it('returns false for an unknown item', () => {
    state.login('user@jadwal.sa', 'user123');
    expect(state.addReview('__missing__', 'place', 5, 'x')).toBe(false);
  });
});

describe('invitations', () => {
  beforeEach(() => {
    state.login('user@jadwal.sa', 'user123');
  });

  it('creates and lists invitations for the active user', () => {
    const inv = state.createInvitation('+966500000000', { cityName: { ar: 'الرياض', en: 'Riyadh' } });
    expect(inv).toBeTruthy();
    expect(inv.status).toBe('pending');
    expect(state.getInvitations().some(i => i.id === inv.id)).toBe(true);
    expect(state.getInvitationById(inv.id).id).toBe(inv.id);
  });

  it('responds to a pending invitation once', () => {
    const inv = state.createInvitation('+966500000000', { cityName: { ar: 'الرياض', en: 'Riyadh' } });
    expect(state.respondInvitation(inv.id, 'accepted')).toBe(true);
    expect(state.getInvitationById(inv.id).status).toBe('accepted');
    // second response is rejected
    expect(state.respondInvitation(inv.id, 'declined')).toBe(false);
  });

  it('returns false when responding to a missing invitation', () => {
    expect(state.respondInvitation('nope', 'accepted')).toBe(false);
  });

  it('blocks invitation creation when logged out', () => {
    state.logout();
    expect(state.createInvitation('+966500000000', {})).toBeNull();
  });
});
