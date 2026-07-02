// js/components.js

import { state } from './state.js';
import { CITIES, CATEGORIES } from './db.js';

// Helper to render rating stars
export function renderRatingStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  let html = `<div class="stars-rating" title="${rating}" style="display: inline-flex; align-items: center; gap: 2px;">`;
  for (let i = 0; i < fullStars; i++) {
    html += `<span style="color: var(--secondary); font-size: 1.05rem;">&#9733;</span>`;
  }
  if (halfStar) {
    html += `<span style="color: var(--secondary); position: relative; display: inline-block; font-size: 1.05rem;">
      <span style="position: absolute; overflow: hidden; width: 50%; color: var(--secondary);">&#9733;</span>
      <span style="color: var(--text-muted);">&#9733;</span>
    </span>`;
  }
  for (let i = 0; i < emptyStars; i++) {
    html += `<span style="color: var(--text-muted); font-size: 1.05rem;">&#9733;</span>`;
  }
  html += ` <span style="font-weight: 800; font-size: 0.85rem; color: var(--text); margin-right: 4px;">${rating}</span></div>`;
  return html;
}

// Generate Attraction Card
export function PlaceCard(place) {
  const isFav = state.isFavorite(place.id);
  const name = state.lang === "ar" ? place.name.ar : place.name.en;
  const desc = state.lang === "ar" ? place.description.ar : place.description.en;
  
  const catObj = CATEGORIES.find(c => c.id === place.category);
  const catLabel = catObj ? (state.lang === 'ar' ? catObj.name.ar : catObj.name.en) : (state.lang === 'ar' ? 'معلم' : 'Attraction');
  
  // Price tier indicators ($)
  let priceIndicator = "";
  for (let i = 0; i < 4; i++) {
    priceIndicator += `<span style="color: ${i < place.priceRange ? 'var(--secondary)' : 'var(--text-muted)'}; font-weight: 800;">&#65284;</span>`;
  }

  return `
    <div class="place-card" data-id="${place.id}">
      <div class="place-card-img-container">
        <img src="${place.image}" alt="${name}" loading="lazy">
        <span class="category-tag">${catLabel}</span>
        <button class="fav-btn-bubble ${isFav ? 'is-fav' : ''}" data-id="${place.id}" aria-label="Favorite">
          &#9829;
        </button>
      </div>
      <div class="place-card-body">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <span style="font-size: 0.82rem; font-weight: 700; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
            <i data-lucide="map-pin" style="width: 14px; height: 14px;"></i> ${state.lang === 'ar' ? 'السعودية' : 'KSA'}
          </span>
          ${renderRatingStars(place.rating)}
        </div>
        <h3 class="place-card-title">${name}</h3>
        <p class="place-card-desc">${desc.substring(0, 85)}...</p>
        <div class="place-card-meta">
          <span style="font-weight: 700; font-size: 0.95rem;">${priceIndicator}</span>
          <a href="#place?id=${place.id}" class="btn btn-secondary" style="padding: 8px 18px; font-size: 0.82rem; border-radius: var(--radius-full);">
            ${state.lang === "ar" ? "تفاصيل" : "Details"}
          </a>
        </div>
      </div>
    </div>
  `;
}

// Generate Event Card
export function EventCard(event) {
  const name = state.lang === "ar" ? event.name.ar : event.name.en;
  const desc = state.lang === "ar" ? event.description.ar : event.description.en;
  const priceText = state.lang === "ar" ? event.price.ar : event.price.en;
  
  // Format Date Range
  const start = new Date(event.startDate).toLocaleDateString(state.lang === "ar" ? "ar-SA" : "en-US", { month: "short", day: "numeric" });
  const end = new Date(event.endDate).toLocaleDateString(state.lang === "ar" ? "ar-SA" : "en-US", { month: "short", day: "numeric" });
  
  return `
    <div class="place-card event-card" data-id="${event.id}">
      <div class="place-card-img-container">
        <img src="${event.image}" alt="${name}" loading="lazy">
        <span class="category-tag" style="background: var(--secondary); color: white;">${state.lang === "ar" ? "فعالية" : "Event"}</span>
      </div>
      <div class="place-card-body">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <span style="font-size: 0.82rem; font-weight: 700; color: var(--secondary); display: flex; align-items: center; gap: 4px;">
            <i data-lucide="calendar" style="width: 14px; height: 14px;"></i> ${start} - ${end}
          </span>
          ${renderRatingStars(event.rating)}
        </div>
        <h3 class="place-card-title">${name}</h3>
        <p class="place-card-desc">${desc.substring(0, 85)}...</p>
        <div class="place-card-meta">
          <span style="font-weight: 700; color: var(--primary); font-size: 0.85rem; display: inline-flex; align-items: center; gap: 4px;">
            <i data-lucide="tag" style="width: 14px; height: 14px;"></i> ${priceText}
          </span>
          <a href="#place?id=${event.id}&type=event" class="btn btn-secondary" style="padding: 8px 18px; font-size: 0.82rem; border-radius: var(--radius-full);">
            ${state.lang === "ar" ? "تفاصيل" : "Details"}
          </a>
        </div>
      </div>
    </div>
  `;
}

// Global Auth Modal Helper
export function initAuthModal() {
  let modal = document.getElementById("auth-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "auth-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  const renderModalContent = (mode = "login") => {
    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close-btn">&times;</button>
        <h2 style="font-size: 1.6rem; font-weight: 800; color: var(--primary); margin-bottom: 8px;">${state.t("authTitle")}</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 24px;">${state.t("authSubtitle")}</p>
        
        <form id="auth-form" style="display: flex; flex-direction: column; gap: 16px;">
          ${mode === "signup" ? `
            <div class="form-group">
              <label>${state.t("fullNamePlaceholder")}</label>
              <input type="text" id="auth-name" required placeholder="${state.t("fullNamePlaceholder")}">
            </div>
            <div class="form-group">
              <label>${state.t("phonePlaceholder")}</label>
              <input type="tel" id="auth-phone" required placeholder="${state.t("phonePlaceholder")}">
            </div>
          ` : ""}
          <div class="form-group">
            <label>${state.t("emailPlaceholder")}</label>
            <input type="email" id="auth-email" required placeholder="name@example.com">
          </div>
          <div class="form-group">
            <label>${state.t("passwordPlaceholder")}</label>
            <input type="password" id="auth-password" required placeholder="${state.t("passwordPlaceholder")}">
          </div>
          
          <button type="submit" class="btn btn-primary" style="padding: 12px; width: 100%; margin-top: 10px;">
            ${mode === "login" ? state.t("loginBtn") : state.t("signupBtn")}
          </button>
        </form>
        
        <div style="text-align: center; margin-top: 20px; display: flex; flex-direction: column; gap: 12px;">
          <button id="google-login-btn" class="btn btn-secondary" style="width: 100%; padding: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.48 14.98 1 12 1 7.35 1 3.4 3.65 1.5 7.54l3.87 3C6.3 7.8 8.9 5.04 12 5.04z"/><path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.42 3.57l3.77 2.92c2.2-2.03 3.68-5.02 3.68-8.64z"/><path fill="#FBBC05" d="M5.37 14.78c-.24-.73-.38-1.5-.38-2.28s.14-1.55.38-2.28L1.5 7.22C.54 9.12 0 11.24 0 13.5s.54 4.38 1.5 6.28l3.87-3z"/><path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.77-2.92c-1.05.7-2.39 1.12-4.19 1.12-3.1 0-5.7-2.76-6.63-5.5l-3.87 3C3.4 20.35 7.35 23 12 23z"/></svg>
            ${state.t("googleLoginBtn")}
          </button>
          
          <a href="#" id="toggle-auth-mode" style="font-size: 0.85rem; color: var(--primary); font-weight: 600; text-decoration: none;">
            ${mode === "login" ? state.t("switchToSignup") : state.t("switchToLogin")}
          </a>
        </div>
      </div>
    `;

    // Hook up modal close
    modal.querySelector(".modal-close-btn").addEventListener("click", () => {
      modal.classList.remove("active");
    });

    // Form Submission
    modal.querySelector("#auth-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = modal.querySelector("#auth-email").value;
      const pass = modal.querySelector("#auth-password").value;
      
      if (mode === "login") {
        const success = state.login(email, pass);
        if (success) modal.classList.remove("active");
      } else {
        const name = modal.querySelector("#auth-name").value;
        const phone = modal.querySelector("#auth-phone").value;
        const success = state.signup(name, email, phone, pass);
        if (success) modal.classList.remove("active");
      }
    });

    // Google Login click
    modal.querySelector("#google-login-btn").addEventListener("click", () => {
      const success = state.loginWithGoogle();
      if (success) modal.classList.remove("active");
    });

    // Switch mode
    modal.querySelector("#toggle-auth-mode").addEventListener("click", (e) => {
      e.preventDefault();
      renderModalContent(mode === "login" ? "signup" : "login");
    });
  };

  renderModalContent("login");

  // Global show trigger
  window.addEventListener("show-auth-modal", () => {
    renderModalContent("login");
    modal.classList.add("active");
  });
}
