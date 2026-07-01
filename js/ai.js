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

// Main generator method
export function generateAIPlan(answers) {
  const {
    cityId,
    budget, // "1", "2", "3", "4"
    daysCount, // number
    interests, // array of categories, e.g. ["heritage", "nature"]
    activityLevel, // "low", "medium", "high"
    favoritesOption // "favOnly", "favMerge", "favIgnore"
  } = answers;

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
    let score = place.rating * 10; // Base score on rating (e.g. 4.8 * 10 = 48)

    // Interest category weight
    if (interests.includes(place.category)) {
      score += 25;
    }

    // Dynamic AI learning profile weight modifier
    const categoryLearningWeight = aiProfile.interests[place.category] || 0;
    score += categoryLearningWeight * 8; // Adjust score based on past likes/deletes

    // Budget match
    const budgetTier = parseInt(budget);
    if (place.priceRange === budgetTier) {
      score += 15;
    } else if (place.priceRange < budgetTier) {
      score += 8; // Accept cheaper places
    } else {
      score -= 20; // Penalize expensive places
    }

    // Activity level modifier
    if (activityLevel === "high" && (place.category === "nature" || place.category === "entertainment")) {
      score += 10;
    } else if (activityLevel === "low" && place.category === "nature") {
      score -= 10; // Avoid hikes for low physical activity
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
    // Merge user favorites with AI candidate lists
    selectionPool = [...userFavorites];
    // Add candidates that are not already in favorites pool
    sortedCandidates.forEach(cand => {
      if (!selectionPool.find(f => f.id === cand.id)) {
        selectionPool.push(cand);
      }
    });
  } else {
    // Pure AI recommendation candidates
    selectionPool = [...sortedCandidates];
  }

  // Step 3: Populate days slots
  const days = [];
  const usedIds = new Set();

  // Load custom city fallbacks
  const cityFallbacks = FALLBACK_ACTIVITIES[cityId] || FALLBACK_ACTIVITIES.general;
  let fallbackIndex = 0;

  const getUnusedPlace = (slotType) => {
    // Find place in pool fitting the schedule slots:
    // morning: heritage, nature, shopping
    // afternoon: food, heritage, shopping
    // evening: entertainment, food, shopping
    let match = selectionPool.find(p => {
      if (usedIds.has(p.id)) return false;
      if (slotType === "morning") return p.category !== "entertainment";
      if (slotType === "afternoon") return p.category !== "entertainment";
      if (slotType === "evening") return p.category !== "nature"; // avoid desert hiking at night
      return true;
    });

    if (match) {
      usedIds.add(match.id);
      return match;
    }

    // fallback if no pool items match:
    const fallbackItem = cityFallbacks[fallbackIndex % cityFallbacks.length];
    fallbackIndex++;
    return { ...fallbackItem, id: `${fallbackItem.id}_${fallbackIndex}_${Date.now()}` };
  };

  for (let d = 1; d <= daysCount; d++) {
    const morningPlace = getUnusedPlace("morning");
    const afternoonPlace = getUnusedPlace("afternoon");
    const eveningPlace = getUnusedPlace("evening");

    days.push({
      dayIndex: d,
      morning: morningPlace,
      afternoon: afternoonPlace,
      evening: eveningPlace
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

  let candidates = allPlaces.filter(p => 
    p.cityId === trip.cityId &&
    p.id !== currentPlaceId &&
    p.category === targetCategory &&
    !deletedPlaceIds.includes(p.id) &&
    !currentTripPlaces.includes(p.id)
  );

  // If no category candidates, select any available place in the city
  if (candidates.length === 0) {
    candidates = allPlaces.filter(p => 
      p.cityId === trip.cityId &&
      !deletedPlaceIds.includes(p.id) &&
      !currentTripPlaces.includes(p.id)
    );
  }

  if (candidates.length > 0) {
    // Pick the highest rated matching candidate
    candidates.sort((a, b) => b.rating - a.rating);
    const chosen = candidates[0];
    
    // Update the slot in trip
    const day = trip.days.find(d => d.dayIndex === dayIndex);
    if (day) {
      day[slot] = chosen;
      state.logAILearn("click_landmark", { placeId: chosen.id });
      state.notify("تم استبدال النشاط بنجاح", "Activity replaced successfully", "success");
      return true;
    }
  } else {
    // If no candidate, load from fallbacks general pool
    const fallbacks = FALLBACK_ACTIVITIES[trip.cityId] || FALLBACK_ACTIVITIES.general;
    const chosen = fallbacks[Math.floor(Math.random() * fallbacks.length)];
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
  const newTripData = generateAIPlan({
    ...answers,
    cityId: trip.cityId,
    daysCount: 1,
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
    state.notify(`تم تعديل جدول اليوم ${dayIndex} بنجاح`, `Day ${dayIndex} modified successfully`, "success");
    return true;
  }
  return false;
}
