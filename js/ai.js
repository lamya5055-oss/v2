// js/ai.js

import { CITIES, CATEGORIES, EVENTS } from './db.js';
import { state } from './state.js';

// Fallback activities to populate schedules when database records are insufficient
const FALLBACK_ACTIVITIES = {
  riyadh: [
    { id: "fallback_r1", name: { ar: "تناول وجبة إفطار نجدي في مطعم محلي", en: "Traditional Najdi Breakfast at a local eatery" }, category: "food", image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=400&q=80", rating: 4.5, priceRange: 1, openingHours: { ar: "6:00 ص - 11:00 ص", en: "6:00 AM - 11:00 AM" } },
    { id: "fallback_r2", name: { ar: "مشي ممتع في ممشى وادي حنيفة", en: "Leisurely walk at Wadi Hanifa Pathway" }, category: "nature", image: "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&w=400&q=80", rating: 4.6, priceRange: 1, openingHours: { ar: "مفتوح دائماً", en: "Always Open" } },
    { id: "fallback_r3", name: { ar: "جلسة قهوة مسائية في مطل البجيري", en: "Evening specialty coffee at Bujairi Terrace" }, category: "food", image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=400&q=80", rating: 4.8, priceRange: 3, openingHours: { ar: "4:00 م - 12:00 ص", en: "4:00 PM - 12:00 AM" } }
  ],
  jeddah: [
    { id: "fallback_j1", name: { ar: "استراحة كافيين حجازية في مقهى تراثي", en: "Traditional Hijazi Coffee at a heritage cafe" }, category: "food", image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=400&q=80", rating: 4.5, priceRange: 1, openingHours: { ar: "8:00 ص - 12:00 م", en: "8:00 AM - 12:00 PM" } },
    { id: "fallback_j2", name: { ar: "جولة بحرية بالقارب في البحر الأحمر", en: "Private boat excursion on the Red Sea" }, category: "nature", image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=400&q=80", rating: 4.7, priceRange: 3, openingHours: { ar: "2:00 م - 6:00 م", en: "2:00 PM - 6:00 PM" } },
    { id: "fallback_j3", name: { ar: "عشاء بحري طازج على الواجهة البحرية", en: "Fresh seafood dinner along the Waterfront" }, category: "food", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80", rating: 4.7, priceRange: 2, openingHours: { ar: "6:00 م - 1:00 ص", en: "6:00 PM - 1:00 AM" } }
  ],
  general: [
    { id: "fallback_g1", name: { ar: "جولة مشي حرة واستكشاف المعالم القريبة", en: "Free walking tour to explore local sights" }, category: "nature", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80", rating: 4.4, priceRange: 1, openingHours: { ar: "مفتوح دائماً", en: "Always Open" } },
    { id: "fallback_g2", name: { ar: "جلسة عائلية مسائية وتجربة وجبة خفيفة", en: "Evening family gathering & local snacks" }, category: "entertainment", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80", rating: 4.5, priceRange: 2, openingHours: { ar: "4:00 م - 11:00 م", en: "4:00 PM - 11:00 PM" } },
    { id: "fallback_g3", name: { ar: "الاسترخاء والتسوق في مركز تجاري قريب", en: "Relaxation & leisure shopping nearby" }, category: "shopping", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=400&q=80", rating: 4.5, priceRange: 2, openingHours: { ar: "9:00 ص - 10:00 م", en: "9:00 AM - 10:00 PM" } }
  ]
};

// Parses a place's opening hours for a given date, returns {open, close, closed} in minutes since midnight
export function getPlaceWorkingHours(place, dateString) {
  if (!place) return null;

  const dateObj = new Date(dateString);
  const weekdaysEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const weekdaysAr = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const dayIndex = dateObj.getDay();
  const dayEn = weekdaysEn[dayIndex];
  const dayAr = weekdaysAr[dayIndex];

  const openingEn = (place.openingHours?.en || "").toLowerCase();
  const openingAr = (place.openingHours?.ar || "");

  // Check if closed on this day
  if (openingEn.includes(`closed ${dayEn.toLowerCase()}s`) || 
      openingEn.includes(`closed on ${dayEn.toLowerCase()}`) ||
      openingAr.includes(`مغلق ${dayAr}`) ||
      openingAr.includes(`مغلقة ${dayAr}`) ||
      openingAr.includes(`مغلق يوم ${dayAr}`) ||
      openingAr.includes(`مغلقة يوم ${dayAr}`)) {
    return { closed: true };
  }

  // Check 24/7
  if (openingEn.includes("24/7") || openingEn.includes("always open") || 
      openingAr.includes("على مدار الساعة") || openingAr.includes("٢٤ ساعة") || 
      openingAr.includes("24 ساعة")) {
    return { open: 0, close: 1440, closed: false };
  }

  // Helper to parse time string (e.g. "8:00 AM" or "4:00 م") to minutes since midnight
  const timeToMinutes = (timeStr) => {
    if (!timeStr) return null;
    let normalized = timeStr.trim()
      .replace(/ص/g, "AM")
      .replace(/م/g, "PM")
      .replace(/\s+/g, " ");
      
    const match = normalized.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!match) return null;
    let hours = parseInt(match[1]);
    const minutes = parseInt(match[2]);
    let ampm = match[3];
    
    if (ampm) {
      ampm = ampm.toUpperCase();
      if (ampm === "PM" && hours < 12) {
        hours += 12;
      } else if (ampm === "AM" && hours === 12) {
        hours = 0;
      }
    }
    return hours * 60 + minutes;
  };

  // Parse time range, e.g. "8:00 AM - 9:00 PM"
  const parseRange = (str) => {
    if (!str) return null;
    const parts = str.split(/[-–]/);
    if (parts.length < 2) return null;
    
    const openMin = timeToMinutes(parts[0].trim());
    const closeMin = timeToMinutes(parts[1].trim());
    
    if (openMin === null || closeMin === null) return null;
    return { open: openMin, close: closeMin };
  };

  const parsed = parseRange(place.openingHours?.en) || parseRange(place.openingHours?.ar);
  if (parsed) {
    return { open: parsed.open, close: parsed.close, closed: false };
  }

  // Fallback default working hours: 09:00 AM to 10:00 PM
  return { open: 540, close: 1320, closed: false };
}

// Check if a place is open during the requested interval on a date
export function isPlaceOpen(place, dateString, startTimeStr, endTimeStr) {
  const hours = getPlaceWorkingHours(place, dateString);
  if (!hours) return true; // fallback to open
  if (hours.closed) return false;

  const timeToMinutes = (tStr) => {
    const parts = tStr.split(':');
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  };

  const reqStart = timeToMinutes(startTimeStr);
  const reqEnd = timeToMinutes(endTimeStr);

  // Handle overnight hours, e.g. "4:00 PM - 2:00 AM" (960 to 120)
  if (hours.close < hours.open) {
    const inFirstSegment = reqStart >= hours.open && reqEnd <= 1440;
    const inSecondSegment = reqStart >= 0 && reqEnd <= hours.close;
    const inCrossSegment = reqStart >= hours.open && reqEnd <= (hours.close + 1440);
    return inFirstSegment || inSecondSegment || inCrossSegment;
  }

  return reqStart >= hours.open && reqEnd <= hours.close;
}

// Main generator method
export function generateAIPlan(answers) {
  const {
    cityId,
    budget, // "1", "2", "3", "4"
    daysCount, // number
    interests, // array of categories
    activityLevel, // "low", "medium", "high"
    favoritesOption, // "favOnly", "favMerge", "favIgnore"
    startDate,
    startTime,
    endTime
  } = answers;

  const tripStartDate = startDate || new Date().toISOString().split('T')[0];
  const tripStartTime = startTime || "09:00";
  const tripEndTime = endTime || "22:00";

  // Retrieve matching places for city from state database layer
  const allPlaces = state.getPlaces();
  let cityPlaces = allPlaces.filter(p => p.cityId === cityId);

  // Retrieve user AI learning feedback weights
  const aiProfile = JSON.parse(localStorage.getItem("jadwal_ai_profile")) || { interests: {}, deletedPlaceIds: [], viewedIds: [] };
  const deletedPlaceIds = aiProfile.deletedPlaceIds || [];

  // Filter out deleted places (negative feedback loop)
  cityPlaces = cityPlaces.filter(p => !deletedPlaceIds.includes(p.id));

  // Step 1: scoring all attractions based on preferences + ratings + learning weights
  const scoredPlaces = cityPlaces.map(place => {
    let score = place.rating * 10; // Base score on rating

    // Interest category weight
    if (interests.includes(place.category)) {
      score += 25;
    }

    // Dynamic AI learning profile weight modifier
    const categoryLearningWeight = aiProfile.interests[place.category] || 0;
    score += categoryLearningWeight * 8;

    // Budget match
    const budgetTier = parseInt(budget);
    if (place.priceRange === budgetTier) {
      score += 15;
    } else if (place.priceRange < budgetTier) {
      score += 8;
    } else {
      score -= 20;
    }

    // Activity level modifier
    if (activityLevel === "high" && (place.category === "nature" || place.category === "entertainment")) {
      score += 10;
    } else if (activityLevel === "low" && place.category === "nature") {
      score -= 10;
    }

    return { place, score };
  });

  // Sort places by highest score
  scoredPlaces.sort((a, b) => b.score - a.score);
  let sortedCandidates = scoredPlaces.map(s => s.place);

  // Step 2: Handle Favorites selection criteria
  const userFavorites = state.getFavorites().filter(f => f.cityId === cityId);
  
  let selectionPool = [];
  if (favoritesOption === "favOnly") {
    selectionPool = [...userFavorites];
  } else if (favoritesOption === "favMerge") {
    selectionPool = [...userFavorites];
    sortedCandidates.forEach(cand => {
      if (!selectionPool.find(f => f.id === cand.id)) {
        selectionPool.push(cand);
      }
    });
  } else {
    selectionPool = [...sortedCandidates];
  }

  // Calculate schedule timing slots (minutes since midnight)
  const timeToMinutes = (tStr) => {
    const parts = tStr.split(':');
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  };
  
  const minsToTimeStr = (m) => {
    const hh = Math.floor(m / 60) % 24;
    const mm = m % 60;
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  };

  const startMins = timeToMinutes(tripStartTime);
  const endMins = timeToMinutes(tripEndTime);
  const totalMins = endMins - startMins;

  // Distribute into 3 distinct daily slots with 30 mins travel time & 2 hours visit duration
  const morningStartMin = startMins + 30;
  const morningEndMin = morningStartMin + 120;
  
  const afternoonStartMin = startMins + Math.floor(totalMins / 3) + 30;
  const afternoonEndMin = afternoonStartMin + 120;
  
  const eveningStartMin = startMins + Math.floor(2 * totalMins / 3) + 30;
  const eveningEndMin = Math.min(eveningStartMin + 120, endMins);

  const morningStartStr = minsToTimeStr(morningStartMin);
  const morningEndStr = minsToTimeStr(morningEndMin);
  const afternoonStartStr = minsToTimeStr(afternoonStartMin);
  const afternoonEndStr = minsToTimeStr(afternoonEndMin);
  const eveningStartStr = minsToTimeStr(eveningStartMin);
  const eveningEndStr = minsToTimeStr(eveningEndMin);

  // Step 3: Populate days slots
  const days = [];
  const usedIds = new Set();

  // Load custom city fallbacks
  const cityFallbacks = FALLBACK_ACTIVITIES[cityId] || FALLBACK_ACTIVITIES.general;
  let fallbackIndex = 0;

  const getUnusedPlace = (slotType, dayDate, slotStart, slotEnd) => {
    let match = selectionPool.find(p => {
      if (usedIds.has(p.id)) return false;
      
      // Category suitability check
      if (slotType === "morning" && p.category === "entertainment") return false;
      if (slotType === "afternoon" && p.category === "entertainment") return false;
      if (slotType === "evening" && p.category === "nature") return false;
      
      // Check actual working hours and if open on that day
      return isPlaceOpen(p, dayDate, slotStart, slotEnd);
    });

    if (match) {
      usedIds.add(match.id);
      return match;
    }

    // Fallback if pool items are exhausted or closed at requested slot
    let fallbackMatch = cityFallbacks.find(p => {
      return isPlaceOpen(p, dayDate, slotStart, slotEnd);
    });

    if (!fallbackMatch) {
      fallbackMatch = cityFallbacks[fallbackIndex % cityFallbacks.length];
      fallbackIndex++;
    }

    return { ...fallbackMatch, id: `${fallbackMatch.id}_${fallbackIndex}_${Date.now()}` };
  };

  for (let d = 1; d <= daysCount; d++) {
    const tripDateObj = new Date(tripStartDate);
    tripDateObj.setDate(tripDateObj.getDate() + (d - 1));
    const dayDateStr = tripDateObj.toISOString().split('T')[0];

    const morningPlace = getUnusedPlace("morning", dayDateStr, morningStartStr, morningEndStr);
    const afternoonPlace = getUnusedPlace("afternoon", dayDateStr, afternoonStartStr, afternoonEndStr);
    const eveningPlace = getUnusedPlace("evening", dayDateStr, eveningStartStr, eveningEndStr);

    days.push({
      dayIndex: d,
      date: dayDateStr,
      morning: morningPlace,
      afternoon: afternoonPlace,
      evening: eveningPlace,
      morningStartTime: morningStartStr,
      morningEndTime: morningEndStr,
      afternoonStartTime: afternoonStartStr,
      afternoonEndTime: afternoonEndStr,
      eveningStartTime: eveningStartStr,
      eveningEndTime: eveningEndStr
    });
  }

  return {
    id: "trip_" + Date.now(),
    cityId,
    cityName: CITIES.find(c => c.id === cityId)?.name || { ar: "مدينة", en: "City" },
    daysCount,
    budget,
    interests,
    activityLevel,
    startDate: tripStartDate,
    startTime: tripStartTime,
    endTime: tripEndTime,
    days
  };
}

// Replace a single event/activity inside the schedule
export function swapActivity(trip, dayIndex, slot, currentPlaceId) {
  const allPlaces = state.getPlaces();
  const deletedPlaceIds = (JSON.parse(localStorage.getItem("jadwal_ai_profile")) || {}).deletedPlaceIds || [];
  
  // Find candidates in the same city, category, budget, and not deleted, and not already used in the trip
  const currentTripPlaces = [];
  trip.days.forEach(d => {
    if (d.morning) currentTripPlaces.push(d.morning.id);
    if (d.afternoon) currentTripPlaces.push(d.afternoon.id);
    if (d.evening) currentTripPlaces.push(d.evening.id);
  });

  const originalPlace = allPlaces.find(p => p.id === currentPlaceId);
  const targetCategory = originalPlace ? originalPlace.category : "food";

  // Calculate specific date of the day being modified
  const startTripDate = trip.startDate || new Date().toISOString().split('T')[0];
  const tripDateObj = new Date(startTripDate);
  tripDateObj.setDate(tripDateObj.getDate() + (dayIndex - 1));
  const dayDateStr = tripDateObj.toISOString().split('T')[0];

  // Get slot times
  const dayObj = trip.days.find(d => d.dayIndex === dayIndex);
  const startTime = dayObj ? dayObj[`${slot}StartTime`] : (slot === 'morning' ? '09:00' : slot === 'afternoon' ? '13:00' : '18:00');
  const endTime = dayObj ? dayObj[`${slot}EndTime`] : (slot === 'morning' ? '12:00' : slot === 'afternoon' ? '17:00' : '23:00');

  let candidates = allPlaces.filter(p => 
    p.cityId === trip.cityId &&
    p.id !== currentPlaceId &&
    p.category === targetCategory &&
    !deletedPlaceIds.includes(p.id) &&
    !currentTripPlaces.includes(p.id) &&
    isPlaceOpen(p, dayDateStr, startTime, endTime)
  );

  // Fallback to any category candidates open in that slot
  if (candidates.length === 0) {
    candidates = allPlaces.filter(p => 
      p.cityId === trip.cityId &&
      !deletedPlaceIds.includes(p.id) &&
      !currentTripPlaces.includes(p.id) &&
      isPlaceOpen(p, dayDateStr, startTime, endTime)
    );
  }

  if (candidates.length > 0) {
    candidates.sort((a, b) => b.rating - a.rating);
    const chosen = candidates[0];
    
    const day = trip.days.find(d => d.dayIndex === dayIndex);
    if (day) {
      day[slot] = chosen;
      state.logAILearn("click_landmark", { placeId: chosen.id });
      state.notify("تم استبدال النشاط بنجاح", "Activity replaced successfully", "success");
      return true;
    }
  } else {
    // If no candidate, load from fallbacks pool
    const fallbacks = FALLBACK_ACTIVITIES[trip.cityId] || FALLBACK_ACTIVITIES.general;
    const chosen = fallbacks.find(p => isPlaceOpen(p, dayDateStr, startTime, endTime)) || fallbacks[0];
    const day = trip.days.find(d => d.dayIndex === dayIndex);
    if (day) {
      day[slot] = { ...chosen, id: `${chosen.id}_swap_${Date.now()}` };
      state.notify("تم استبدال النشاط بنشاط بديل", "Activity replaced with fallback", "success");
      return true;
    }
  }
  return false;
}

// Regenerate single day inside the trip schedule
export function recreateDay(trip, dayIndex, answers) {
  const startTripDate = trip.startDate || new Date().toISOString().split('T')[0];
  const tripDateObj = new Date(startTripDate);
  tripDateObj.setDate(tripDateObj.getDate() + (dayIndex - 1));
  const dayDateStr = tripDateObj.toISOString().split('T')[0];

  const newTripData = generateAIPlan({
    ...answers,
    cityId: trip.cityId,
    daysCount: 1,
    startDate: dayDateStr,
    startTime: trip.startTime || "09:00",
    endTime: trip.endTime || "22:00",
    budget: trip.budget,
    interests: trip.interests,
    activityLevel: trip.activityLevel,
    favoritesOption: "favIgnore"
  });

  const dayToUpdate = trip.days.find(d => d.dayIndex === dayIndex);
  const newDay = newTripData.days[0];
  
  if (dayToUpdate && newDay) {
    dayToUpdate.morning = newDay.morning;
    dayToUpdate.afternoon = newDay.afternoon;
    dayToUpdate.evening = newDay.evening;
    
    dayToUpdate.morningStartTime = newDay.morningStartTime;
    dayToUpdate.morningEndTime = newDay.morningEndTime;
    dayToUpdate.afternoonStartTime = newDay.afternoonStartTime;
    dayToUpdate.afternoonEndTime = newDay.afternoonEndTime;
    dayToUpdate.eveningStartTime = newDay.eveningStartTime;
    dayToUpdate.eveningEndTime = newDay.eveningEndTime;

    state.notify(`تم تعديل جدول اليوم ${dayIndex} بنجاح`, `Day ${dayIndex} modified successfully`, "success");
    return true;
  }
  return false;
}
