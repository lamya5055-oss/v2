// js/router.js

import { state } from './state.js';
import { CITIES, CATEGORIES, EVENTS } from './db.js';
import { PlaceCard, EventCard, renderRatingStars, initAuthModal } from './components.js';
import { generateAIPlan, swapActivity, recreateDay } from './ai.js';
import { renderAdminView } from './admin.js';

export function localizeNumber(num) {
  if (state.lang === "ar") {
    const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    return String(num).replace(/[0-9]/g, w => arabicNumerals[+w]);
  }
  return num;
}

export function parseHash() {
  const hash = window.location.hash || '#home';
  const parts = hash.split('?');
  const path = parts[0];
  const query = {};
  
  if (parts[1]) {
    parts[1].split('&').forEach(param => {
      const kv = param.split('=');
      query[kv[0]] = decodeURIComponent(kv[1] || '');
    });
  }
  
  return { path, query };
}

class Router {
  constructor() {
    this.appView = null;
    this.plannerAnswers = {
      cityId: "riyadh",
      tripType: "local",
      budget: "2",
      travelers: 2,
      daysCount: 3,
      startTime: "09:00",
      interests: [],
      activityLevel: "medium",
      favoritesOption: "favMerge"
    };
    this.plannerStep = 1;
    this.plannerGeneratedTrip = null;
    window.addEventListener('hashchange', () => this.route());
  }

  init() {
    this.appView = document.getElementById("app-view");
    this.route();
  }

  route() {
    const { path, query } = parseHash();
    
    // Parse shared trip if exists
    if (path === '#planner' && query.share) {
      try {
        const tripData = JSON.parse(decodeURIComponent(escape(atob(query.share))));
        this.plannerGeneratedTrip = tripData;
      } catch (err) {
        console.error("Failed to parse shared trip:", err);
      }
    }
    
    // Highlight Navbar Active Link
    document.querySelectorAll(".nav-links li").forEach(li => li.classList.remove("active"));
    let navId = "nav-home";
    if (path === "#planner") navId = "nav-planner";
    else if (path.startsWith("#city") || path.startsWith("#place")) navId = "nav-explore";
    else if (path === "#profile") navId = "nav-profile";
    else if (path === "#admin") navId = "nav-admin";
    
    const activeLi = document.getElementById(navId);
    if (activeLi) activeLi.classList.add("active");

    // Route Switching
    switch (path) {
      case '#home':
        this.renderHome();
        break;
      case '#city':
        this.renderCity(query.id);
        break;
      case '#place':
        this.renderPlace(query.id, query.type);
        break;
      case '#planner':
        this.renderPlanner();
        break;
      case '#profile':
        this.renderProfile();
        break;
      case '#admin':
        this.renderAdmin();
        break;
      case '#invite':
        this.renderInvite(query.id);
        break;
      default:
        this.renderHome();
    }

    // Scroll to top
    window.scrollTo(0, 0);
  }

  // --- VIEW RENDERING METHODS ---

  renderHome() {
    const bannerImg = "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=1200&q=80";
    
    // Render Shell
    this.appView.innerHTML = `
      <section class="hero">
        <img class="hero-bg" src="${bannerImg}" alt="Saudi Skyline">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="vibrant-badge">
            <span style="font-weight: 800;">&#10024; ${state.t("vibrantTag")}</span>
          </div>
          <h1>${state.t("heroTitle")}</h1>
          <p>${state.t("heroSubtitle")}</p>
          <div class="hero-search">
            <input type="text" id="home-search-input" placeholder="${state.t("searchHeroPlaceholder")}">
            <button class="btn btn-primary" id="home-search-btn">
              <i data-lucide="search" style="width: 20px; height: 20px;"></i>
            </button>
          </div>
          <div style="margin-top: 24px; display: flex; gap: 16px; justify-content: center;">
            <a href="#planner" class="btn btn-accent">${state.t("startPlanning")}</a>
            <a href="#city?id=riyadh" class="btn btn-secondary" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.3); color: white;">
              ${state.t("exploreCities")}
            </a>
          </div>
        </div>
      </section>

      <section class="container" style="margin-bottom: 48px;">
        <div class="section-title-bar">
          <h2 class="section-title">${state.t("exploreCities")}</h2>
        </div>
        <div class="destinations-grid">
          ${CITIES.map(city => `
            <div class="city-card" onclick="window.location.hash='#city?id=${city.id}'">
              <img src="${city.image}" alt="${state.lang === 'ar' ? city.name.ar : city.name.en}">
              <div class="city-card-overlay">
                <span class="city-card-region">${state.lang === 'ar' ? city.region.ar : city.region.en}</span>
                <h3 class="city-card-title">${state.lang === 'ar' ? city.name.ar : city.name.en}</h3>
                <p class="city-card-desc">${state.lang === 'ar' ? city.description.ar : city.description.en}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="container" style="margin-bottom: 48px;">
        <div class="section-title-bar">
          <h2 class="section-title">${state.t("popularAttractions")}</h2>
          <a href="#city?id=riyadh" style="color: var(--primary); text-decoration: none; font-weight: 700;">${state.t("viewAll")} &rarr;</a>
        </div>
        <div class="places-grid">
          ${state.getPlaces().slice(0, 3).map(p => PlaceCard(p)).join('')}
        </div>
      </section>

      <section class="container" style="margin-bottom: 48px;">
        <div class="section-title-bar">
          <h2 class="section-title">${state.t("upcomingEvents")}</h2>
        </div>
        <div class="places-grid">
          ${EVENTS.slice(0, 3).map(e => EventCard(e)).join('')}
        </div>
      </section>
    `;

    lucide.createIcons();
    this.bindPlaceCardEvents();
    
    // Bind Search Action
    const input = document.getElementById("home-search-input");
    const searchBtn = document.getElementById("home-search-btn");
    const performSearch = () => {
      const q = input.value.trim();
      if (q) {
        state.logAILearn("search_landmark", { query: q });
        window.location.hash = `#city?id=riyadh&search=${encodeURIComponent(q)}`;
      }
    };
    
    searchBtn.addEventListener("click", performSearch);
    input.addEventListener("keypress", (e) => { if (e.key === "Enter") performSearch(); });
  }

  renderCity(cityId = "riyadh") {
    const city = CITIES.find(c => c.id === cityId);
    if (!city) {
      this.appView.innerHTML = `<h3>City not found</h3>`;
      return;
    }

    const { query } = parseHash();
    let searchTerm = query.search || "";

    const name = state.lang === "ar" ? city.name.ar : city.name.en;
    const desc = state.lang === "ar" ? city.description.ar : city.description.en;

    this.appView.innerHTML = `
      <div class="container" style="padding-top: 24px;">
        <a href="#home" class="btn btn-secondary" style="margin-bottom: 20px;">
          <i data-lucide="arrow-left" style="width: 16px; height: 16px;"></i> ${state.t("backButton")}
        </a>
        
        <div class="glass-panel" style="position: relative; height: 300px; border-radius: var(--radius-md); overflow: hidden; margin-bottom: 40px; display: flex; align-items: flex-end; padding: 40px; color: white;">
          <img src="${city.image}" alt="${name}" style="position: absolute; top:0; left:0; width:100%; height:100%; object-fit: cover; z-index:1;">
          <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.8) 100%); z-index:2;"></div>
          <div style="position: relative; z-index:3;">
            <h1 style="font-size: 2.8rem; font-weight: 800; margin-bottom: 8px;">${name}</h1>
            <p style="font-size: 1.1rem; max-width: 700px; color: rgba(255,255,255,0.9);">${desc}</p>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 3fr; gap: 32px; align-items: start;">
          <!-- Filter Sidebar -->
          <div class="glass-panel" style="padding: 24px; display: flex; flex-direction: column; gap: 20px;">
            <h3 style="font-weight: 800; border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">${state.t("searchLabel")}</h3>
            
            <div class="form-group" style="margin-bottom: 0;">
              <input type="text" id="city-search" placeholder="${state.lang === 'ar' ? 'بحث باسم المعلم...' : 'Search place name...'}" value="${searchTerm}">
            </div>

            <div class="form-group">
              <label>${state.t("filterCategory")}</label>
              <select id="filter-category" class="dropdown-filter">
                <option value="all">${state.lang === 'ar' ? 'كل التصنيفات' : 'All Categories'}</option>
                ${CATEGORIES.map(c => `<option value="${c.id}">${state.lang === 'ar' ? c.name.ar : c.name.en}</option>`).join('')}
              </select>
            </div>

            <div class="form-group">
              <label>${state.t("filterBudget")}</label>
              <select id="filter-budget" class="dropdown-filter">
                <option value="all">${state.t("budgetAll")}</option>
                <option value="1">${state.t("budgetFree")}</option>
                <option value="2">${state.t("budgetMedium")}</option>
                <option value="3">${state.t("budgetHigh")}</option>
                <option value="4">${state.t("budgetLuxury")}</option>
              </select>
            </div>

            <div class="form-group">
              <label>${state.t("filterRating")}</label>
              <select id="filter-rating" class="dropdown-filter">
                <option value="all">${state.t("ratingAll")}</option>
                <option value="4.5">${state.t("rating45")}</option>
                <option value="4.8">${state.t("rating48")}</option>
              </select>
            </div>
          </div>

          <!-- Main Attractions Area -->
          <div>
            <div style="display: flex; gap: 16px; margin-bottom: 24px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
              <button class="btn btn-primary" id="btn-show-attractions">${state.t("attractionsTab")}</button>
              <button class="btn btn-secondary" id="btn-show-events">${state.t("eventsTab")}</button>
            </div>

            <div id="city-places-list" class="places-grid">
              <!-- Rendered Dynamically -->
            </div>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();

    // Filtering logic
    const inputSearch = document.getElementById("city-search");
    const selectCat = document.getElementById("filter-category");
    const selectBudget = document.getElementById("filter-budget");
    const selectRating = document.getElementById("filter-rating");
    
    let currentTab = "attractions"; // or "events"

    const applyFilters = () => {
      const term = inputSearch.value.toLowerCase().trim();
      const cat = selectCat.value;
      const budgetVal = selectBudget.value;
      const ratingVal = selectRating.value;

      let source = currentTab === "attractions" ? state.getPlaces() : EVENTS;
      let filtered = source.filter(p => p.cityId === cityId);

      if (term) {
        filtered = filtered.filter(p => {
          const nameMatch = (state.lang === 'ar' ? p.name.ar : p.name.en).toLowerCase().includes(term);
          const descMatch = (state.lang === 'ar' ? p.description.ar : p.description.en).toLowerCase().includes(term);
          return nameMatch || descMatch;
        });
      }

      if (cat !== "all") {
        filtered = filtered.filter(p => p.category === cat);
      }

      if (budgetVal !== "all" && currentTab === "attractions") {
        filtered = filtered.filter(p => p.priceRange <= parseInt(budgetVal));
      }

      if (ratingVal !== "all") {
        filtered = filtered.filter(p => p.rating >= parseFloat(ratingVal));
      }

      const listDiv = document.getElementById("city-places-list");
      if (filtered.length === 0) {
        listDiv.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px;"><p>${state.t("noResults")}</p></div>`;
      } else {
        listDiv.innerHTML = filtered.map(p => currentTab === "attractions" ? PlaceCard(p) : EventCard(p)).join('');
        lucide.createIcons();
        this.bindPlaceCardEvents();
      }
    };

    // Bind Listeners
    inputSearch.addEventListener("input", applyFilters);
    selectCat.addEventListener("change", applyFilters);
    selectBudget.addEventListener("change", applyFilters);
    selectRating.addEventListener("change", applyFilters);

    const btnAtt = document.getElementById("btn-show-attractions");
    const btnEv = document.getElementById("btn-show-events");

    btnAtt.addEventListener("click", () => {
      currentTab = "attractions";
      btnAtt.className = "btn btn-primary";
      btnEv.className = "btn btn-secondary";
      selectBudget.closest(".form-group").style.display = "flex";
      applyFilters();
    });

    btnEv.addEventListener("click", () => {
      currentTab = "events";
      btnEv.className = "btn btn-primary";
      btnAtt.className = "btn btn-secondary";
      selectBudget.closest(".form-group").style.display = "none";
      applyFilters();
    });

    // Run first filter compilation
    applyFilters();
  }

  renderPlace(id, type = "place") {
    let source = type === "event" ? EVENTS : state.getPlaces();
    const item = source.find(p => p.id === id);
    if (!item) {
      this.appView.innerHTML = `<div class="container"><h3>Item not found</h3></div>`;
      return;
    }

    state.logAILearn("click_landmark", { placeId: item.id });

    const name = state.lang === "ar" ? item.name.ar : item.name.en;
    const desc = state.lang === "ar" ? item.description.ar : item.description.en;
    const address = state.lang === "ar" ? item.address?.ar || "" : item.address?.en || "";
    const hours = state.lang === "ar" ? item.openingHours.ar : item.openingHours.en;
    const priceText = type === "event" ? (state.lang === "ar" ? item.price.ar : item.price.en) : (state.lang === "ar" ? item.priceText.ar : item.priceText.en);

    // Nearby places distance logic
    const allPlaces = state.getPlaces().filter(p => p.cityId === item.cityId && p.id !== item.id);
    const nearbyHtml = allPlaces.slice(0, 2).map(nb => {
      // Calculate dynamic mock distance using simple coordinate math
      const dLat = nb.coordinates.lat - item.coordinates.lat;
      const dLng = nb.coordinates.lng - item.coordinates.lng;
      const dist = (Math.sqrt(dLat*dLat + dLng*dLng) * 111).toFixed(1); // 1 deg ~ 111 km
      return `
        <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg); border: 1px solid var(--border-color); padding: 12px; border-radius: var(--radius-sm); margin-bottom: 8px;">
          <div>
            <h4 style="font-size: 0.9rem; font-weight: 700;">${state.lang === 'ar' ? nb.name.ar : nb.name.en}</h4>
            <span style="font-size: 0.75rem; color: var(--text-muted);">${state.lang === 'ar' ? nb.address.ar : nb.address.en}</span>
          </div>
          <span style="font-size: 0.8rem; font-weight: 700; color: var(--primary);">${localizeNumber(dist)} ${state.t("km")}</span>
        </div>
      `;
    }).join('');

    // GPS maps URL validator & fallback generator
    let mapsUrl = item.googleMapsUrl;
    if (!mapsUrl || typeof mapsUrl !== 'string' || !mapsUrl.startsWith("http")) {
      if (item.coordinates && typeof item.coordinates.lat === 'number' && typeof item.coordinates.lng === 'number') {
        const lat = item.coordinates.lat;
        const lng = item.coordinates.lng;
        if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
          mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
        }
      }
      if (!mapsUrl) {
        mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + " " + (item.cityId || ""))}`;
      }
    }

    this.appView.innerHTML = `
      <div class="container" style="padding-top: 24px;">
        <a href="#city?id=${item.cityId}" class="btn btn-secondary" style="margin-bottom: 20px;">
          <i data-lucide="arrow-left" style="width: 16px; height: 16px;"></i> ${state.t("backButton")}
        </a>

        <div class="details-header">
          <div class="details-image">
            <img src="${item.image}" alt="${name}">
          </div>
          
          <div class="details-info">
            <div>
              <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 12px;">
                <span class="category-tag" style="position: static; transform: none;">${state.lang === 'ar' ? item.category.toUpperCase() : item.category}</span>
                ${renderRatingStars(item.rating)}
              </div>
              <h1 style="font-size: 2.2rem; font-weight: 800; margin-bottom: 16px; color: var(--text);">${name}</h1>
              <p style="font-size: 1rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 24px;">${desc}</p>
            </div>

            <div>
              <div class="details-meta-grid">
                <div class="meta-item">
                  <div class="meta-icon"><i data-lucide="map-pin"></i></div>
                  <div class="meta-content">
                    <span class="meta-label">${state.t("address")}</span>
                    <span class="meta-value">${address || name}</span>
                  </div>
                </div>
                <div class="meta-item">
                  <div class="meta-icon"><i data-lucide="clock"></i></div>
                  <div class="meta-content">
                    <span class="meta-label">${state.t("openingHours")}</span>
                    <span class="meta-value">${hours}</span>
                  </div>
                </div>
                <div class="meta-item" style="grid-column: span 2;">
                  <div class="meta-icon"><i data-lucide="tag"></i></div>
                  <div class="meta-content">
                    <span class="meta-label">${state.t("price")}</span>
                    <span class="meta-value" style="color: var(--primary);">${priceText}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 32px;">
          <!-- Left: Google Map embed and Directions -->
          <div>
            <h3 style="font-weight: 800; margin-bottom: 16px;">${state.t("ratingLabel")}</h3>
            <div class="map-container">
              <div class="map-placeholder-bg">
                <i data-lucide="map" style="width: 48px; height: 48px; color: var(--primary);"></i>
                <div style="z-index: 2;">
                  <p style="font-weight: 700; margin-bottom: 4px;">${name}</p>
                  <p style="font-size: 0.8rem; color: var(--text-muted);">${localizeNumber(item.coordinates.lat.toFixed(4))}, ${localizeNumber(item.coordinates.lng.toFixed(4))}</p>
                </div>
                <a href="${mapsUrl}" target="_blank" class="btn btn-primary" style="margin-top: 8px;">
                  <i data-lucide="navigation"></i> ${state.t("startNavigation")}
                </a>
              </div>
            </div>
          </div>

          <!-- Right: Nearby coordinates -->
          <div class="glass-panel" style="padding: 24px;">
            <h3 style="font-weight: 800; margin-bottom: 16px; font-size: 1.1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 8px;">${state.t("nearbyAttractions")}</h3>
            ${nearbyHtml || `<p style="font-size: 0.85rem; color:var(--text-muted);">لا توجد معالم قريبة مسجلة.</p>`}
          </div>
        </div>

        <!-- Visitor Reviews -->
        <div class="reviews-section">
          <div>
            <h3 style="font-weight: 800; margin-bottom: 20px;">${state.t("reviewsTitle")}</h3>
            <div id="reviews-list-container">
              ${(item.reviews || []).map(r => `
                <div class="review-item">
                  <div class="review-item-header">
                    <span class="review-author">${r.username}</span>
                    <span class="review-rating">&#9733; ${localizeNumber(r.rating)}/${localizeNumber(5)}</span>
                  </div>
                  <p class="review-text">${state.lang === 'ar' ? r.comment.ar : r.comment.en}</p>
                </div>
              `).join('')}
              ${(!item.reviews || item.reviews.length === 0) ? `<p style="color:var(--text-muted);">${state.t("noReviewsYet")}</p>` : ""}
            </div>
          </div>

          <div class="glass-panel" style="padding: 24px;">
            <h3 style="font-weight: 800; margin-bottom: 16px;">${state.lang === 'ar' ? 'أضف تقييمك' : 'Leave a Review'}</h3>
            <form id="review-submit-form" class="review-form">
              <div class="form-group">
                <select id="review-stars-val" class="dropdown-filter" style="width: 100%;">
                  <option value="5">&#9733;&#9733;&#9733;&#9733;&#9733; (5/5)</option>
                  <option value="4">&#9733;&#9733;&#9733;&#9733; (4/5)</option>
                  <option value="3">&#9733;&#9733;&#9733; (3/5)</option>
                  <option value="2">&#9733;&#9733; (2/5)</option>
                  <option value="1">&#9733; (1/5)</option>
                </select>
              </div>
              <textarea id="review-comment-val" placeholder="${state.t("writeReviewPlaceholder")}" required></textarea>
              <button type="submit" class="btn btn-primary" style="width:100%;">${state.t("submitReview")}</button>
            </form>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();

    // Bind Review submission
    document.getElementById("review-submit-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const rating = parseInt(document.getElementById("review-stars-val").value);
      const text = document.getElementById("review-comment-val").value.trim();
      
      const success = state.addReview(id, type, rating, text);
      if (success) {
        this.renderPlace(id, type); // reload page content
      }
    });
  }

  renderPlanner() {
    this.appView.innerHTML = `
      <div class="container" style="padding-top: 24px;">
        <h1 style="font-size: 2.2rem; font-weight: 800; color: var(--primary); margin-bottom: 8px;">${state.t("plannerTitle")}</h1>
        <p style="color: var(--text-muted); margin-bottom: 32px;">${state.t("plannerIntro")}</p>
        
        <div id="planner-view-core">
          <!-- Multi-step questionnaire or Generated plan view -->
        </div>
      </div>
    `;

    if (this.plannerGeneratedTrip) {
      this.renderGeneratedPlan(this.plannerGeneratedTrip, this.plannerAnswers);
    } else {
      this.renderQuestionnaireFlow();
    }
  }

  renderQuestionnaireFlow() {
    const coreDiv = document.getElementById("planner-view-core");
    
    const renderStep = () => {
      let stepHtml = "";

      if (this.plannerStep === 1) {
        stepHtml = `
          <div class="glass-panel" style="padding: 32px; max-width: 600px; margin: 0 auto;">
            <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 24px;">${state.t("questionCity")}</h2>
            <div class="form-group">
              <select id="q-city" class="dropdown-filter" style="width:100%; padding:14px;">
                ${CITIES.map(c => `<option value="${c.id}" ${this.plannerAnswers.cityId === c.id ? 'selected':''}>${state.lang==='ar'?c.name.ar:c.name.en}</option>`).join('')}
              </select>
            </div>
            
            <h2 style="font-size: 1.4rem; font-weight: 800; margin-top: 32px; margin-bottom: 16px;">${state.t("questionTripType")}</h2>
            <div class="options-grid">
              <div class="option-card ${this.plannerAnswers.tripType==='local'?'selected':''}" data-val="local">${state.t("tripTypeLocal")}</div>
              <div class="option-card ${this.plannerAnswers.tripType==='travel'?'selected':''}" data-val="travel">${state.t("tripTypeTravel")}</div>
            </div>
          </div>
        `;
      } else if (this.plannerStep === 2) {
        stepHtml = `
          <div class="glass-panel" style="padding: 32px; max-width: 600px; margin: 0 auto;">
            <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 16px;">${state.t("questionBudget")}</h2>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; margin-bottom:24px;">
              <div class="option-card ${this.plannerAnswers.budget==='1'?'selected':''}" data-budget="1">${state.t("budgetFree")}</div>
              <div class="option-card ${this.plannerAnswers.budget==='2'?'selected':''}" data-budget="2">${state.t("budgetMedium")}</div>
              <div class="option-card ${this.plannerAnswers.budget==='3'?'selected':''}" data-budget="3">${state.t("budgetHigh")}</div>
              <div class="option-card ${this.plannerAnswers.budget==='4'?'selected':''}" data-budget="4">${state.t("budgetLuxury")}</div>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
              <div class="form-group">
                <label>${state.t("questionTravelers")}</label>
                <input type="number" id="q-travelers" min="1" max="20" value="${this.plannerAnswers.travelers}">
              </div>
              <div class="form-group">
                <label>${state.t("questionDays")}</label>
                <input type="number" id="q-days" min="1" max="7" value="${this.plannerAnswers.daysCount}">
              </div>
            </div>
          </div>
        `;
      } else if (this.plannerStep === 3) {
        stepHtml = `
          <div class="glass-panel" style="padding: 32px; max-width: 600px; margin: 0 auto;">
            <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 16px;">${state.t("questionInterests")}</h2>
            <div style="display:grid; grid-template-columns: repeat(2, 1fr); gap:12px; margin-bottom:24px;">
              ${CATEGORIES.map(cat => {
                const isSelected = this.plannerAnswers.interests.includes(cat.id);
                return `<div class="option-card interest-card ${isSelected?'selected':''}" data-interest="${cat.id}">
                  ${state.lang==='ar'?cat.name.ar:cat.name.en}
                </div>`;
              }).join('')}
            </div>

            <h2 style="font-size: 1.3rem; font-weight: 800; margin-bottom: 16px;">${state.t("questionActivityLevel")}</h2>
            <div class="options-grid">
              <div class="option-card activity-card ${this.plannerAnswers.activityLevel==='low'?'selected':''}" data-activity="low">${state.t("activityLow")}</div>
              <div class="option-card activity-card ${this.plannerAnswers.activityLevel==='medium'?'selected':''}" data-activity="medium">${state.t("activityMedium")}</div>
              <div class="option-card activity-card ${this.plannerAnswers.activityLevel==='high'?'selected':''}" data-activity="high">${state.t("activityHigh")}</div>
            </div>
          </div>
        `;
      } else if (this.plannerStep === 4) {
        stepHtml = `
          <div class="glass-panel" style="padding: 32px; max-width: 600px; margin: 0 auto; text-align: center;">
            <h2 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 12px; color: var(--primary);">
              "هل ترغب بالاستفادة من الأماكن الموجودة في قائمة المفضلة؟"
            </h2>
            <p style="font-size: 0.85rem; color:var(--text-muted); margin-bottom: 24px;">
              ${state.lang==='ar' ? 'اختر كيف يدمج الذكاء الاصطناعي الأماكن التي قمت بحفظها سابقاً في جدول رحلتك.' : 'Choose how the AI integrates your previously saved places into the schedule.'}
            </p>
            <div style="display:flex; flex-direction:column; gap:12px;">
              <button class="btn btn-secondary fav-opt-btn ${this.plannerAnswers.favoritesOption==='favOnly'?'btn-primary':''}" data-opt="favOnly">${state.t("favOnly")}</button>
              <button class="btn btn-secondary fav-opt-btn ${this.plannerAnswers.favoritesOption==='favMerge'?'btn-primary':''}" data-opt="favMerge">${state.t("favMerge")}</button>
              <button class="btn btn-secondary fav-opt-btn ${this.plannerAnswers.favoritesOption==='favIgnore'?'btn-primary':''}" data-opt="favIgnore">${state.t("favIgnore")}</button>
            </div>
          </div>
        `;
      }

      coreDiv.innerHTML = `
        <div class="planner-steps">
          <div class="step-indicator ${this.plannerStep>=1?'active':''} ${this.plannerStep>1?'completed':''}">
            <div class="step-number">1</div>
            <span class="step-label">${state.lang==='ar'?'حدد المدينة':'Destination'}</span>
          </div>
          <div class="step-indicator ${this.plannerStep>=2?'active':''} ${this.plannerStep>2?'completed':''}">
            <div class="step-number">2</div>
            <span class="step-label">${state.lang==='ar'?'الميزانية':'Budget'}</span>
          </div>
          <div class="step-indicator ${this.plannerStep>=3?'active':''} ${this.plannerStep>3?'completed':''}">
            <div class="step-number">3</div>
            <span class="step-label">${state.lang==='ar'?'الاهتمامات':'Interests'}</span>
          </div>
          <div class="step-indicator ${this.plannerStep>=4?'active':''} ${this.plannerStep>4?'completed':''}">
            <div class="step-number">4</div>
            <span class="step-label">${state.lang==='ar'?'المفضلة':'Favorites'}</span>
          </div>
        </div>

        <div style="min-height: 280px; margin-bottom:30px;">
          ${stepHtml}
        </div>

        <div style="display:flex; justify-content:space-between; max-width:600px; margin: 0 auto;">
          <button class="btn btn-secondary" id="plan-prev-btn" ${this.plannerStep===1?'disabled':''}>
            &larr; ${state.lang==='ar'?'السابق':'Back'}
          </button>
          
          ${this.plannerStep === 4 ? `
            <button class="btn btn-primary" id="plan-gen-btn">
              <i data-lucide="sparkles"></i> ${state.t("generatePlanBtn")}
            </button>
          ` : `
            <button class="btn btn-primary" id="plan-next-btn">
              ${state.lang==='ar'?'التالي':'Next'} &rarr;
            </button>
          `}
        </div>
      `;

      lucide.createIcons();
      bindStepEvents();
    };

    const bindStepEvents = () => {
      // Step 1 listeners
      if (this.plannerStep === 1) {
        document.getElementById("q-city").addEventListener("change", (e) => {
          this.plannerAnswers.cityId = e.target.value;
        });
        document.querySelectorAll(".option-card").forEach(card => {
          card.addEventListener("click", () => {
            this.plannerAnswers.tripType = card.dataset.val;
            renderStep();
          });
        });
      }

      // Step 2 listeners
      if (this.plannerStep === 2) {
        document.querySelectorAll("[data-budget]").forEach(card => {
          card.addEventListener("click", () => {
            this.plannerAnswers.budget = card.dataset.budget;
            renderStep();
          });
        });
        document.getElementById("q-travelers").addEventListener("input", (e) => {
          this.plannerAnswers.travelers = parseInt(e.target.value) || 2;
        });
        document.getElementById("q-days").addEventListener("input", (e) => {
          this.plannerAnswers.daysCount = parseInt(e.target.value) || 3;
        });
      }

      // Step 3 listeners
      if (this.plannerStep === 3) {
        document.querySelectorAll(".interest-card").forEach(card => {
          card.addEventListener("click", () => {
            const val = card.dataset.interest;
            const index = this.plannerAnswers.interests.indexOf(val);
            if (index === -1) this.plannerAnswers.interests.push(val);
            else this.plannerAnswers.interests.splice(index, 1);
            renderStep();
          });
        });
        document.querySelectorAll(".activity-card").forEach(card => {
          card.addEventListener("click", () => {
            this.plannerAnswers.activityLevel = card.dataset.activity;
            renderStep();
          });
        });
      }

      // Step 4 listeners
      if (this.plannerStep === 4) {
        document.querySelectorAll(".fav-opt-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            this.plannerAnswers.favoritesOption = btn.dataset.opt;
            renderStep();
          });
        });
        
        // Generate plan trigger
        document.getElementById("plan-gen-btn").addEventListener("click", () => {
          // Show simulated computation loader
          coreDiv.innerHTML = `
            <div class="glass-panel" style="padding:60px; text-align:center;">
              <div class="brand-icon" style="margin: 0 auto 24px auto; animation: pulse-border 1.5s infinite; border-radius: 50%;">AI</div>
              <h2>${state.t("generating")}</h2>
              <p style="color:var(--text-muted); margin-top:8px;">${state.lang==='ar'?'جاري مراجعة الأماكن المتاحة والمسافات الجغرافية وتفضيلاتك...':'Analyzing coordinates, matching tags, and organizing slots...'}</p>
            </div>
          `;
          
          setTimeout(() => {
            const generatedTrip = generateAIPlan(this.plannerAnswers);
            this.plannerGeneratedTrip = generatedTrip;
            this.renderGeneratedPlan(generatedTrip, this.plannerAnswers);
          }, 1400);
        });
      }

      // Nav buttons
      const prevBtn = document.getElementById("plan-prev-btn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (this.plannerStep > 1) {
            this.plannerStep--;
            renderStep();
          }
        });
      }

      const nextBtn = document.getElementById("plan-next-btn");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (this.plannerStep < 4) {
            this.plannerStep++;
            renderStep();
          }
        });
      }
    };

    renderStep();
  }

  renderGeneratedPlan(trip, originalAnswers = null) {
    const coreDiv = document.getElementById("planner-view-core");
    
    const renderTripBlocks = () => {
      coreDiv.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 24px;">
          <div>
            <h2 style="font-weight: 800;">${state.t("itineraryReady")} (${state.lang==='ar'?trip.cityName.ar:trip.cityName.en})</h2>
            <p style="font-size:0.85rem; color:var(--text-muted);">${state.t("dragAndDropTip")}</p>
          </div>
          <div style="display:flex; gap:12px; align-items: center; flex-wrap: wrap;">
            <button class="btn btn-secondary" id="trip-share-btn">
              <i data-lucide="share-2"></i> ${state.lang === 'ar' ? 'مشاركة' : 'Share'}
            </button>
            <button class="btn btn-secondary" id="trip-invite-btn">
              <i data-lucide="message-square"></i> ${state.lang === 'ar' ? 'دعوة صديق (SMS)' : 'Invite Friend (SMS)'}
            </button>
            <button class="btn btn-secondary" id="trip-recreate-btn">${state.t("recreateBtn")}</button>
            <button class="btn btn-primary" id="trip-save-btn">
              <i data-lucide="save"></i> ${state.t("saveItineraryBtn")}
            </button>
          </div>
        </div>

        <div id="itinerary-days-container">
          ${trip.days.map(day => `
            <div class="itinerary-day-box" data-day="${day.dayIndex}">
              <div class="day-header-bar">
                <h3 style="font-weight:800; color:var(--primary);">${state.t("day")} ${localizeNumber(day.dayIndex)}</h3>
                <button class="btn btn-secondary btn-modify-day" data-day="${day.dayIndex}" style="padding:6px 12px; font-size:0.85rem;">
                  <i data-lucide="refresh-cw"></i> ${state.t("regenerateDay")}
                </button>
              </div>

              <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px;">
                <!-- Morning Slot -->
                <div class="slot-container" data-day="${day.dayIndex}" data-slot="morning">
                  <div class="slot-header">${state.t("slotMorning")}</div>
                  ${renderItineraryCard(day.morning, day.dayIndex, "morning")}
                </div>

                <!-- Afternoon Slot -->
                <div class="slot-container" data-day="${day.dayIndex}" data-slot="afternoon">
                  <div class="slot-header">${state.t("slotAfternoon")}</div>
                  ${renderItineraryCard(day.afternoon, day.dayIndex, "afternoon")}
                </div>

                <!-- Evening Slot -->
                <div class="slot-container" data-day="${day.dayIndex}" data-slot="evening">
                  <div class="slot-header">${state.t("slotEvening")}</div>
                  ${renderItineraryCard(day.evening, day.dayIndex, "evening")}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      lucide.createIcons();
      bindTripInteractions();
    };

    const renderItineraryCard = (place, dayIndex, slot) => {
      if (!place) return `<p style="color:var(--text-muted); font-size:0.85rem;">خيارات إضافية...</p>`;
      const name = state.lang === 'ar' ? place.name.ar : place.name.en;
      
      const dayObj = trip.days.find(d => d.dayIndex === dayIndex);
      const startTime = dayObj[`${slot}StartTime`] || (slot === 'morning' ? '09:00' : slot === 'afternoon' ? '13:00' : '18:00');
      const endTime = dayObj[`${slot}EndTime`] || (slot === 'morning' ? '12:00' : slot === 'afternoon' ? '17:00' : '23:00');

      return `
        <div class="itinerary-item-card" draggable="true" data-id="${place.id}" data-day="${dayIndex}" data-slot="${slot}">
          <img src="${place.image}" alt="${name}">
          <div class="itinerary-item-info">
            <h4 style="font-size:0.9rem; font-weight:700; color:var(--text);">${name}</h4>
            <span style="font-size:0.75rem; color:var(--text-muted);">&#9733; ${localizeNumber(place.rating)} (${place.openingHours?.ar || '9 ص - 9 م'})</span>
            
            <div class="itinerary-time-edit">
              <input type="time" class="time-input start-time" data-day="${dayIndex}" data-slot="${slot}" value="${startTime}">
              <span style="color: var(--text-muted); font-size: 0.75rem;">-</span>
              <input type="time" class="time-input end-time" data-day="${dayIndex}" data-slot="${slot}" value="${endTime}">
            </div>
          </div>
          <div class="itinerary-item-actions">
            <button class="btn btn-icon btn-swap-activity" data-day="${dayIndex}" data-slot="${slot}" data-id="${place.id}" title="${state.t("swapActivity")}">
              &#8646;
            </button>
            <button class="btn btn-icon btn-delete-activity" data-day="${dayIndex}" data-slot="${slot}" data-id="${place.id}" title="${state.t("deleteActivity")}">
              &times;
            </button>
          </div>
        </div>
      `;
    };

    const bindTripInteractions = () => {
      // Recreate whole plan
      document.getElementById("trip-recreate-btn").addEventListener("click", () => {
        this.plannerGeneratedTrip = null;
        this.renderQuestionnaireFlow();
      });

      // Share Itinerary
      document.getElementById("trip-share-btn").addEventListener("click", () => {
        const tripCopy = JSON.parse(JSON.stringify(trip));
        const base64 = btoa(unescape(encodeURIComponent(JSON.stringify(tripCopy))));
        const link = `${window.location.origin}${window.location.pathname}#planner?share=${base64}`;
        showShareModal(link);
      });

      // SMS Invitation
      document.getElementById("trip-invite-btn").addEventListener("click", () => {
        showInviteModal(trip);
      });

      // Save Itinerary
      document.getElementById("trip-save-btn").addEventListener("click", () => {
        if (!state.activeUser) {
          state.notify(state.t("loginRequired"), state.t("loginRequired"), "warning");
          state.showAuthModal();
          return;
        }
        state.saveTrip(trip);
      });

      // Single Day modification trigger
      document.querySelectorAll(".btn-modify-day").forEach(btn => {
        btn.addEventListener("click", () => {
          const day = parseInt(btn.dataset.day);
          recreateDay(trip, day, originalAnswers || { budget: "2", interests: [], activityLevel: "medium" });
          renderTripBlocks();
        });
      });

      // Swap single activity
      document.querySelectorAll(".btn-swap-activity").forEach(btn => {
        btn.addEventListener("click", () => {
          const day = parseInt(btn.dataset.day);
          const slot = btn.dataset.slot;
          const id = btn.dataset.id;
          swapActivity(trip, day, slot, id);
          renderTripBlocks();
        });
      });

      // Delete activity (AI learning loop downweights category)
      document.querySelectorAll(".btn-delete-activity").forEach(btn => {
        btn.addEventListener("click", () => {
          const day = parseInt(btn.dataset.day);
          const slot = btn.dataset.slot;
          const id = btn.dataset.id;
          
          state.logAILearn("delete_activity", { placeId: id });
          state.notify("تمت إزالة النشاط وتسجيل تفضيلك", "Activity removed and preferences recorded", "info");
          
          const targetDay = trip.days.find(d => d.dayIndex === day);
          if (targetDay) {
            targetDay[slot] = null;
          }
          renderTripBlocks();
        });
      });

      // Editable times change listener
      document.querySelectorAll(".time-input").forEach(input => {
        input.addEventListener("change", () => {
          const day = parseInt(input.dataset.day);
          const slot = input.dataset.slot;
          const targetDay = trip.days.find(d => d.dayIndex === day);
          if (targetDay) {
            if (input.classList.contains("start-time")) {
              targetDay[`${slot}StartTime`] = input.value;
            } else {
              targetDay[`${slot}EndTime`] = input.value;
            }
          }
        });
      });

      // --- Drag and Drop implementation ---
      let draggedCard = null;

      document.querySelectorAll(".itinerary-item-card").forEach(card => {
        card.addEventListener("dragstart", (e) => {
          draggedCard = card;
          card.classList.add("dragging");
          e.dataTransfer.effectAllowed = "move";
        });

        card.addEventListener("dragend", () => {
          card.classList.remove("dragging");
          draggedCard = null;
          document.querySelectorAll(".slot-container").forEach(c => c.classList.remove("drag-over"));
        });
      });

      document.querySelectorAll(".slot-container").forEach(slot => {
        slot.addEventListener("dragover", (e) => {
          e.preventDefault();
          slot.classList.add("drag-over");
        });

        slot.addEventListener("dragleave", () => {
          slot.classList.remove("drag-over");
        });

        slot.addEventListener("drop", () => {
          slot.classList.remove("drag-over");
          if (draggedCard) {
            const fromDayIndex = parseInt(draggedCard.dataset.day);
            const fromSlot = draggedCard.dataset.slot;
            
            const toDayIndex = parseInt(slot.dataset.day);
            const toSlot = slot.dataset.slot;

            // Perform in-memory swap of trip data
            const fromDayObj = trip.days.find(d => d.dayIndex === fromDayIndex);
            const toDayObj = trip.days.find(d => d.dayIndex === toDayIndex);
            
            const fromPlace = fromDayObj[fromSlot];
            const toPlace = toDayObj[toSlot];

            fromDayObj[fromSlot] = toPlace;
            toDayObj[toSlot] = fromPlace;

            state.notify("تمت إعادة ترتيب الجدول بنجاح", "Schedule reordered successfully", "success");
            renderTripBlocks();
          }
        });
      });
    };

    renderTripBlocks();
  }

  renderProfile() {
    if (!state.activeUser) {
      this.appView.innerHTML = `
        <div class="container" style="padding-top: 40px; text-align:center;">
          <h2 style="margin-bottom: 12px;">${state.t("loginRequired")}</h2>
          <button class="btn btn-primary" onclick="state.showAuthModal()">${state.t("navLogin")}</button>
        </div>
      `;
      return;
    }

    this.appView.innerHTML = `
      <div class="container" style="padding-top: 24px;">
        <h1 style="font-size: 2.2rem; font-weight: 800; color: var(--primary); margin-bottom: 32px;">${state.t("profileTitle")}</h1>
        
        <div class="profile-container">
          <!-- Sidebar Navigation -->
          <div class="profile-sidebar">
            <button class="profile-tab-btn active" data-tab="tab-trips">
              <i data-lucide="compass"></i> ${state.t("tabMyTrips")}
            </button>
            <button class="profile-tab-btn" data-tab="tab-favs">
              <i data-lucide="heart"></i> ${state.t("tabMyFavorites")}
            </button>
            <button class="profile-tab-btn" data-tab="tab-settings">
              <i data-lucide="settings"></i> ${state.t("tabSettings")}
            </button>
          </div>

          <!-- Tabs Content -->
          <div class="glass-panel" style="padding: 32px;" id="profile-tab-content">
            <!-- Rendered Dynamically -->
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();

    // Tab switcher
    const tabs = document.querySelectorAll(".profile-tab-btn");
    const switchTab = (tabId) => {
      tabs.forEach(t => t.classList.remove("active"));
      const activeBtn = Array.from(tabs).find(t => t.dataset.tab === tabId);
      if (activeBtn) activeBtn.classList.add("active");

      const content = document.getElementById("profile-tab-content");
      if (tabId === "tab-trips") {
        const saved = state.getSavedTrips();
        const invitations = state.getInvitations();
        const invitationsHtml = invitations.length === 0 
          ? `<p style="color:var(--text-muted); font-size:0.85rem;">${state.lang==='ar'?'لم ترسل أي دعوات بعد.':'No invitations sent yet.'}</p>`
          : `
            <div style="display:flex; flex-direction:column; gap:10px; margin-top: 12px;">
              ${invitations.map(inv => {
                const statusLabel = inv.status === 'accepted' 
                  ? (state.lang === 'ar' ? 'مقبولة ✅' : 'accepted ✅')
                  : inv.status === 'declined'
                    ? (state.lang === 'ar' ? 'مرفوضة ❌' : 'declined ❌')
                    : (state.lang === 'ar' ? 'قيد الانتظار ⏳' : 'pending ⏳');
                const city = state.lang === 'ar' ? inv.trip.cityName.ar : inv.trip.cityName.en;
                return `
                  <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:var(--bg); border:1px solid var(--border-color); border-radius:var(--radius-sm); font-size:0.9rem;">
                    <div>
                      <strong>${inv.receiverPhone}</strong> 
                      <span style="color:var(--text-muted); font-size:0.8rem;">(${city})</span>
                    </div>
                    <span style="font-weight:bold;">${statusLabel}</span>
                  </div>
                `;
              }).join('')}
            </div>
          `;

        content.innerHTML = `
          <h2 style="font-weight: 800; margin-bottom: 20px;">${state.t("tabMyTrips")}</h2>
          ${saved.length === 0 ? `<p style="color:var(--text-muted);">${state.t("noSavedTrips")}</p>` : `
            <div style="display:flex; flex-direction:column; gap:16px;">
              ${saved.map(tr => `
                <div style="display:flex; justify-content:space-between; align-items:center; background: var(--bg); border:1px solid var(--border-color); padding:20px; border-radius: var(--radius-md);">
                  <div>
                    <h3 style="font-weight:800; color: var(--primary);">${state.lang==='ar'?tr.cityName.ar:tr.cityName.en}</h3>
                    <span style="font-size:0.85rem; color:var(--text-muted);">${localizeNumber(tr.daysCount)} ${state.lang==='ar'?'أيام':'days'} - ${new Date(tr.savedAt).toLocaleDateString(state.lang === 'ar' ? 'ar-SA' : 'en-US')}</span>
                  </div>
                  <div style="display:flex; gap:12px;">
                    <button class="btn btn-secondary btn-load-trip" data-id="${tr.id}">${state.lang==='ar'?'عرض':'Load'}</button>
                    <button class="btn btn-icon btn-delete-trip" data-id="${tr.id}" style="color:var(--color-error);">&times;</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}

          <div style="margin-top:40px; border-top:1px solid var(--border-color); padding-top:20px;">
            <h3 style="font-weight:800; margin-bottom:12px; font-size:1.1rem;">
              ${state.lang === 'ar' ? 'دعوات SMS المرسلة' : 'Sent SMS Invitations'}
            </h3>
            ${invitationsHtml}
          </div>
        `;
        
        // Bind load/delete actions
        content.querySelectorAll(".btn-load-trip").forEach(btn => {
          btn.addEventListener("click", () => {
            const trip = saved.find(t => t.id === btn.dataset.id);
            if (trip) {
              window.location.hash = "#planner";
              setTimeout(() => this.renderGeneratedPlan(trip), 100);
            }
          });
        });

        content.querySelectorAll(".btn-delete-trip").forEach(btn => {
          btn.addEventListener("click", () => {
            state.deleteTrip(btn.dataset.id);
            switchTab("tab-trips");
          });
        });

      } else if (tabId === "tab-favs") {
        const favs = state.getFavorites();
        content.innerHTML = `
          <h2 style="font-weight: 800; margin-bottom: 20px;">${state.t("tabMyFavorites")}</h2>
          ${favs.length === 0 ? `<p style="color:var(--text-muted);">${state.t("noFavorites")}</p>` : `
            <div class="places-grid">
              ${favs.map(p => PlaceCard(p)).join('')}
            </div>
          `}
        `;
        this.bindPlaceCardEvents();
        lucide.createIcons();

      } else if (tabId === "tab-settings") {
        content.innerHTML = `
          <h2 style="font-weight: 800; margin-bottom: 24px;">${state.t("tabSettings")}</h2>
          
          <div style="display:flex; flex-direction:column; gap:24px; max-width:500px;">
            <div class="form-group">
              <label>${state.t("langLabel")}</label>
              <select id="setting-lang" class="dropdown-filter" style="width:100%;">
                <option value="ar" ${state.lang === 'ar' ? 'selected':''}>العربية</option>
                <option value="en" ${state.lang === 'en' ? 'selected':''}>English</option>
              </select>
            </div>
            
            <div class="form-group">
              <label>${state.t("themeLabel")}</label>
              <select id="setting-theme" class="dropdown-filter" style="width:100%;">
                <option value="light" ${state.theme === 'light' ? 'selected':''}>${state.t("themeLight")}</option>
                <option value="dark" ${state.theme === 'dark' ? 'selected':''}>${state.t("themeDark")}</option>
              </select>
            </div>

            <div style="border-top:1px solid var(--border-color); padding-top:20px;">
              <h3 style="font-weight:800; margin-bottom:12px;">${state.t("accountDetails")}</h3>
              <p style="font-size:0.95rem; margin-bottom:6px;"><strong>${state.lang==='ar'?'الاسم:':'Name:'}</strong> ${state.activeUser.name}</p>
              <p style="font-size:0.95rem; margin-bottom:6px;"><strong>${state.lang==='ar'?'البريد الإلكتروني:':'Email:'}</strong> ${state.activeUser.email}</p>
              <p style="font-size:0.95rem; margin-bottom:6px;"><strong>${state.t("userRole")}:</strong> ${state.activeUser.role.toUpperCase()}</p>
            </div>

            <button class="btn btn-accent" id="btn-profile-logout" style="margin-top:20px;">${state.t("navLogout")}</button>
          </div>
        `;

        // Bind Settings changes
        document.getElementById("setting-lang").addEventListener("change", (e) => {
          state.setLanguage(e.target.value);
          router.route();
        });

        document.getElementById("setting-theme").addEventListener("change", (e) => {
          state.setTheme(e.target.value);
          document.documentElement.setAttribute('data-theme', e.target.value);
        });

        document.getElementById("btn-profile-logout").addEventListener("click", () => {
          state.logout();
          window.location.hash = "#home";
        });
      }
    };

    // Bind sidebar clicks
    tabs.forEach(t => {
      t.addEventListener("click", () => switchTab(t.dataset.tab));
    });

    switchTab("tab-trips");
  }

  renderAdmin() {
    if (!state.activeUser || (state.activeUser.role !== "admin" && state.activeUser.role !== "editor" && state.activeUser.role !== "moderator")) {
      this.appView.innerHTML = `
        <div class="container" style="padding-top: 40px; text-align:center;">
          <h2 style="color:var(--color-error); margin-bottom:12px;">${state.lang==='ar'?'غير مصرح بالدخول':'Unauthorized Access'}</h2>
          <p>${state.lang==='ar'?'هذه الصفحة مخصصة لمدراء النظام فقط.':'Only administrators can view this dashboard.'}</p>
        </div>
      `;
      return;
    }
    renderAdminView(this.appView);
  }

  // --- GENERAL EVENT BINDERS ---

  bindPlaceCardEvents() {
    document.querySelectorAll(".fav-btn-bubble").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.dataset.id;
        const toggled = state.toggleFavorite(id);
        if (toggled) {
          btn.classList.toggle("is-fav");
        }
      });
    });
  }

  renderInvite(inviteId) {
    const inv = state.getInvitationById(inviteId);
    if (!inv) {
      this.appView.innerHTML = `
        <div class="container" style="padding-top: 40px; text-align: center;">
          <h2 style="color: var(--color-error);">${state.lang==='ar'?'دعوة غير صالحة':'Invalid Invitation'}</h2>
          <p>${state.lang==='ar'?'عذراً، لم نتمكن من العثور على هذه الدعوة في النظام.':'Sorry, this invitation could not be found.'}</p>
          <a href="#home" class="btn btn-primary" style="margin-top: 20px;">${state.t("backButton")}</a>
        </div>
      `;
      return;
    }

    const city = state.lang === "ar" ? inv.trip.cityName.ar : inv.trip.cityName.en;
    const trip = inv.trip;
    
    const renderContent = () => {
      const isPending = inv.status === "pending";
      const statusText = inv.status === "accepted" 
        ? (state.lang === 'ar' ? 'تم قبول الدعوة ✅' : 'Invitation Accepted ✅')
        : inv.status === "declined"
          ? (state.lang === 'ar' ? 'تم رفض الدعوة ❌' : 'Invitation Declined ❌')
          : (state.lang === 'ar' ? 'في الانتظار ⏳' : 'Pending ⏳');

      this.appView.innerHTML = `
        <div class="container" style="padding-top: 40px;">
          <div class="invitation-card">
            <div class="invitation-badge-icon">✉️</div>
            <h1 style="font-size: 2rem; font-weight: 800; color: var(--primary); margin-bottom: 12px;">
              ${state.lang === 'ar' ? 'دعوة لرحلة مميزة' : 'Special Trip Invitation'}
            </h1>
            <p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 24px;">
              ${state.lang === 'ar' 
                ? `قام <strong>${inv.senderName}</strong> بدعوتك لقضاء ليلة ممتعة في <strong>${city}</strong>!` 
                : `<strong>${inv.senderName}</strong> has invited you for a night out in <strong>${city}</strong>!`}
            </p>

            <div class="glass-panel" style="padding: 20px; text-align: left; direction: ltr; margin-bottom: 24px;">
              <h3 style="font-weight: 800; color: var(--primary); border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 12px; direction: rtl; text-align: right;">
                ${state.lang === 'ar' ? 'تفاصيل الجدول السياحي:' : 'Itinerary Details:'}
              </h3>
              ${trip.days.map(day => `
                <div style="margin-bottom: 16px; direction: ${state.lang === 'ar' ? 'rtl' : 'ltr'}; text-align: ${state.lang === 'ar' ? 'right' : 'left'};">
                  <h4 style="font-weight: 800; color: var(--secondary); margin-bottom: 8px;">
                    ${state.t("day")} ${localizeNumber(day.dayIndex)}
                  </h4>
                  <ul style="list-style: none; padding-left: 0; padding-right: 0; display: flex; flex-direction: column; gap: 8px;">
                    ${['morning', 'afternoon', 'evening'].map(slot => {
                      const place = day[slot];
                      if (!place) return '';
                      const name = state.lang === 'ar' ? place.name.ar : place.name.en;
                      const startTime = day[`${slot}StartTime`] || (slot === 'morning' ? '09:00' : slot === 'afternoon' ? '13:00' : '18:00');
                      const endTime = day[`${slot}EndTime`] || (slot === 'morning' ? '12:00' : slot === 'afternoon' ? '17:00' : '23:00');
                      return `
                        <li style="font-size: 0.9rem; border-left: 3px solid var(--primary); padding-left: 10px; margin-left: 5px;">
                          <strong>${startTime} - ${endTime}</strong>: ${name} (${place.category})
                        </li>
                      `;
                    }).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>

            <div style="font-size: 1.1rem; font-weight: bold; margin-top: 20px;">
              ${state.lang === 'ar' ? 'حالة الدعوة حالياً:' : 'Current Status:'} 
              <span style="color: var(--primary);">${statusText}</span>
            </div>

            ${isPending ? `
              <div class="invitation-actions">
                <button class="btn btn-primary" id="btn-accept-invite" style="background: var(--color-success);">
                  ${state.lang === 'ar' ? 'قبول الدعوة' : 'Accept Invitation'}
                </button>
                <button class="btn btn-secondary" id="btn-decline-invite" style="color: var(--color-error); border-color: var(--color-error);">
                  ${state.lang === 'ar' ? 'رفض الدعوة' : 'Decline Invitation'}
                </button>
              </div>
            ` : `
              <p style="color: var(--text-muted); margin-top: 20px; font-size: 0.9rem;">
                ${state.lang === 'ar' ? 'تم تسجيل ردك ولا يمكن تعديله لتجنب التكرار.' : 'Your response is locked and cannot be changed to prevent duplicate submissions.'}
              </p>
            `}
          </div>
        </div>
      `;

      if (isPending) {
        document.getElementById("btn-accept-invite").addEventListener("click", () => {
          const ok = state.respondInvitation(inviteId, "accepted");
          if (ok) renderContent();
        });
        document.getElementById("btn-decline-invite").addEventListener("click", () => {
          const ok = state.respondInvitation(inviteId, "declined");
          if (ok) renderContent();
        });
      }
    };

    renderContent();
  }
}

export const router = new Router();
window.router = router; // Global variable

// --- MODAL DIALOG HELPERS ---

function showShareModal(link) {
  let modal = document.getElementById("custom-share-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "custom-share-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="modal-content" style="max-width: 480px;">
      <button class="modal-close-btn">&times;</button>
      <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--primary); margin-bottom: 8px;">
        ${state.lang === 'ar' ? 'مشاركة جدول الرحلة' : 'Share Itinerary'}
      </h2>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
        ${state.lang === 'ar' ? 'انسخ الرابط أدناه لمشاركة هذا الجدول مع أصدقائك:' : 'Copy the link below to share this schedule with your friends:'}
      </p>
      <div class="share-link-box">
        <input type="text" class="share-link-input" value="${link}" readonly id="share-link-val">
        <button class="btn btn-primary" id="btn-copy-share-link" style="padding: 6px 12px; font-size: 0.85rem;">
          ${state.lang === 'ar' ? 'نسخ' : 'Copy'}
        </button>
      </div>
    </div>
  `;
  modal.classList.add("active");
  
  modal.querySelector(".modal-close-btn").addEventListener("click", () => modal.classList.remove("active"));
  modal.querySelector("#btn-copy-share-link").addEventListener("click", () => {
    const input = document.getElementById("share-link-val");
    input.select();
    navigator.clipboard.writeText(input.value);
    state.notify("تم نسخ الرابط بنجاح", "Share link copied to clipboard", "success");
    modal.classList.remove("active");
  });
}

function showInviteModal(trip) {
  let modal = document.getElementById("custom-invite-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "custom-invite-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="modal-content" style="max-width: 480px;">
      <button class="modal-close-btn">&times;</button>
      <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--primary); margin-bottom: 8px;">
        ${state.lang === 'ar' ? 'دعوة صديق عبر SMS' : 'Invite Friend via SMS'}
      </h2>
      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">
        ${state.lang === 'ar' ? 'أدخل رقم جوال صديقك لإرسال تفاصيل الرحلة ورابط القبول/الرفض.' : 'Enter your friend\'s mobile number to send event details and accept/decline links.'}
      </p>
      <form id="sms-invite-form" style="display: flex; flex-direction: column; gap: 16px;">
        <div class="form-group">
          <label>${state.lang === 'ar' ? 'رقم جوال المستلم' : 'Receiver Mobile Number'}</label>
          <input type="tel" id="sms-invite-phone" placeholder="+9665xxxxxxxx" required style="padding: 10px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg); color: var(--text);">
        </div>
        <button type="submit" class="btn btn-primary" style="padding: 12px; width: 100%;">
          ${state.lang === 'ar' ? 'إرسال الدعوة' : 'Send Invitation'}
        </button>
      </form>
    </div>
  `;
  modal.classList.add("active");
  
  modal.querySelector(".modal-close-btn").addEventListener("click", () => modal.classList.remove("active"));
  modal.querySelector("#sms-invite-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("sms-invite-phone").value.trim();
    if (!phone) return;
    
    const invitation = state.createInvitation(phone, trip);
    modal.classList.remove("active");
    
    if (invitation) {
      showSimulatedSMS(invitation);
    }
  });
}

function showSimulatedSMS(invitation) {
  let modal = document.getElementById("sms-preview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "sms-preview-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }
  
  const link = `${window.location.origin}${window.location.pathname}#invite?id=${invitation.id}`;
  const sender = invitation.senderName;
  const city = state.lang === "ar" ? invitation.trip.cityName.ar : invitation.trip.cityName.en;
  
  const smsBody = state.lang === "ar" 
    ? `مرحباً! يدعوك ${sender} لقضاء ليلة خارجاً في ${city}. شاهد الجدول الزمني الكامل ورد بالقبول أو الرفض من هنا:` 
    : `Hi! ${sender} has invited you for a night out in ${city}. View the full schedule and accept/decline here:`;

  modal.innerHTML = `
    <div class="modal-content" style="background: transparent; border: none; box-shadow: none; padding: 0; width: auto; max-width: 100%;">
      <button class="modal-close-btn" style="color: white; top: -35px; right: 10px; font-size: 2rem;">&times;</button>
      <div class="sms-phone-container">
        <div class="sms-phone-header">
          <span>12:00 PM</span>
          <span style="font-weight: bold; color: var(--secondary);">${invitation.receiverPhone}</span>
          <span style="display: flex; gap: 4px;">📶 🔋</span>
        </div>
        <div class="sms-phone-screen">
          <div class="sms-bubble">
            ${smsBody}
            <a class="sms-bubble-link" id="sms-test-link" href="${link}">${link}</a>
          </div>
        </div>
        <div class="sms-phone-footer">
          <span>iMessage (Simulated)</span>
        </div>
      </div>
    </div>
  `;
  modal.classList.add("active");
  
  modal.querySelector(".modal-close-btn").addEventListener("click", () => modal.classList.remove("active"));
  modal.querySelector("#sms-test-link").addEventListener("click", (e) => {
    e.preventDefault();
    modal.classList.remove("active");
    window.location.hash = `#invite?id=${invitation.id}`;
  });
}
