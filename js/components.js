// js/components.js

import { state, escapeHtml } from './state.js';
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
  const name = escapeHtml(state.lang === "ar" ? place.name.ar : place.name.en);
  const desc = escapeHtml(state.lang === "ar" ? place.description.ar : place.description.en);
  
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
    const lang = state.lang;
    const isAr = lang === "ar";
    
    // Localized labels and validation messages
    const labels = {
      title: isAr ? "مرحباً بك في جدول" : "Welcome to Jadwal",
      subtitle: isAr ? "سجل الدخول لتخصيص رحلتك، وحفظ مفضلتك، وجدول أوقاتك" : "Log in to personalize your schedules, save favorites, and manage trips",
      name: isAr ? "الاسم الكامل" : "Full Name",
      phone: isAr ? "رقم الجوال (+9665xxxxxxxx)" : "Mobile Number (+9665xxxxxxxx)",
      email: isAr ? "البريد الإلكتروني" : "Email Address",
      password: isAr ? "كلمة المرور" : "Password",
      confirmPassword: isAr ? "تأكيد كلمة المرور" : "Confirm Password",
      loginBtn: isAr ? "دخول" : "Log In",
      signupBtn: isAr ? "إنشاء حساب جديد" : "Create New Account",
      switchToSignup: isAr ? "ليس لديك حساب؟ سجل الآن" : "Don't have an account? Sign up now",
      switchToLogin: isAr ? "لديك حساب بالفعل؟ سجل دخولك" : "Already have an account? Log in",
      
      errNameRequired: isAr ? "الاسم الكامل مطلوب." : "Full name is required.",
      errPhoneFormat: isAr ? "رقم الجوال يجب أن يكون بالصيغة +9665xxxxxxxx (12 رقماً)." : "Mobile number must be in the format +9665xxxxxxxx (12 digits).",
      errEmailFormat: isAr ? "صيغة البريد الإلكتروني غير صحيحة." : "Invalid email format.",
      errPassLength: isAr ? "يجب أن تكون كلمة المرور 8 رموز على الأقل." : "Password must be at least 8 characters long.",
      errPassMismatch: isAr ? "كلمتا المرور غير متطابقتين." : "Passwords do not match.",
      
      strengthWeak: isAr ? "ضعيفة" : "Weak",
      strengthMedium: isAr ? "متوسطة" : "Medium",
      strengthStrong: isAr ? "قوية" : "Strong",
      strengthRules: isAr 
        ? "يجب أن تحتوي على: 8 رموز، حرف كبير، حرف صغير، رقم، ورمز خاص." 
        : "Must include: 8 chars, uppercase, lowercase, number, and special char."
    };

    modal.innerHTML = `
      <div class="modal-content">
        <button class="modal-close-btn">&times;</button>
        <h2 style="font-size: 1.6rem; font-weight: 800; color: var(--primary); margin-bottom: 8px;">${labels.title}</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 24px;">${labels.subtitle}</p>
        
        <form id="auth-form" style="display: flex; flex-direction: column; gap: 16px;">
          ${mode === "signup" ? `
            <div class="form-group" id="group-auth-name">
              <label>${labels.name}</label>
              <input type="text" id="auth-name" required placeholder="${labels.name}">
              <span class="field-error-msg" id="auth-name-error"></span>
            </div>
            <div class="form-group" id="group-auth-phone">
              <label>${labels.phone}</label>
              <input type="tel" id="auth-phone" required placeholder="05xxxxxxxx">
              <span class="field-error-msg" id="auth-phone-error"></span>
            </div>
          ` : ""}
          
          <div class="form-group" id="group-auth-email">
            <label>${labels.email}</label>
            <input type="email" id="auth-email" required placeholder="name@example.com">
            <span class="field-error-msg" id="auth-email-error"></span>
          </div>
          
          <div class="form-group" id="group-auth-password">
            <label>${labels.password}</label>
            <div class="password-wrapper">
              <input type="password" id="auth-password" required placeholder="${labels.password}">
              <button type="button" class="password-toggle-btn" data-toggle="auth-password" aria-label="Toggle Password Visibility">
                <i data-lucide="eye" style="width: 18px; height: 18px;"></i>
              </button>
            </div>
            <span class="field-error-msg" id="auth-password-error"></span>
            
            ${mode === "signup" ? `
              <div class="password-strength-container">
                <div class="password-strength-bar-bg">
                  <div class="password-strength-bar" id="strength-bar"></div>
                </div>
                <span class="password-strength-text" id="strength-text" style="font-size: 0.8rem; margin-top: 2px;"></span>
              </div>
            ` : ""}
          </div>
          
          ${mode === "signup" ? `
            <div class="form-group" id="group-auth-confirm-password">
              <label>${labels.confirmPassword}</label>
              <div class="password-wrapper">
                <input type="password" id="auth-confirm-password" required placeholder="${labels.confirmPassword}">
                <button type="button" class="password-toggle-btn" data-toggle="auth-confirm-password" aria-label="Toggle Password Visibility">
                  <i data-lucide="eye" style="width: 18px; height: 18px;"></i>
                </button>
              </div>
              <span class="field-error-msg" id="auth-confirm-password-error"></span>
            </div>
          ` : ""}
          
          <button type="submit" id="auth-submit-btn" class="btn btn-primary" style="padding: 12px; width: 100%; margin-top: 10px;">
            ${mode === "login" ? labels.loginBtn : labels.signupBtn}
          </button>
        </form>
        
        <div style="text-align: center; margin-top: 20px; display: flex; flex-direction: column; gap: 12px;">
          <a href="#" id="toggle-auth-mode" style="font-size: 0.85rem; color: var(--primary); font-weight: 600; text-decoration: none;">
            ${mode === "login" ? labels.switchToSignup : labels.switchToLogin}
          </a>
        </div>
      </div>
    `;

    // Process Lucide Icons
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }

    // Select form elements
    const form = modal.querySelector("#auth-form");
    const submitBtn = modal.querySelector("#auth-submit-btn");
    const emailInput = modal.querySelector("#auth-email");
    const passwordInput = modal.querySelector("#auth-password");
    
    const nameInput = mode === "signup" ? modal.querySelector("#auth-name") : null;
    const phoneInput = mode === "signup" ? modal.querySelector("#auth-phone") : null;
    const confirmInput = mode === "signup" ? modal.querySelector("#auth-confirm-password") : null;
    const strengthBar = mode === "signup" ? modal.querySelector("#strength-bar") : null;
    const strengthText = mode === "signup" ? modal.querySelector("#strength-text") : null;

    // Track touched fields
    const touchedFields = {
      name: false,
      phone: false,
      email: false,
      password: false,
      confirm: false
    };

    // Password Toggle Listeners
    modal.querySelectorAll(".password-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const inputId = btn.getAttribute("data-toggle");
        const input = modal.querySelector(`#${inputId}`);
        const icon = btn.querySelector("i");
        
        if (input.type === "password") {
          input.type = "text";
          icon.setAttribute("data-lucide", "eye-off");
        } else {
          input.type = "password";
          icon.setAttribute("data-lucide", "eye");
        }
        
        if (typeof lucide !== "undefined") {
          lucide.createIcons();
        }
      });
    });

    const validateForm = () => {
      let isFormValid = true;

      // 1. Validate Name
      if (mode === "signup") {
        const nameVal = nameInput.value.trim();
        const group = modal.querySelector("#group-auth-name");
        const errorSpan = modal.querySelector("#auth-name-error");
        if (nameVal === "") {
          isFormValid = false;
          if (touchedFields.name) {
            group.classList.add("has-error");
            errorSpan.textContent = labels.errNameRequired;
          } else {
            group.classList.remove("has-error");
            errorSpan.textContent = "";
          }
        } else {
          group.classList.remove("has-error");
          errorSpan.textContent = "";
        }
      }

      // 2. Validate Phone
      if (mode === "signup") {
        const phoneVal = phoneInput.value.trim();
        const group = modal.querySelector("#group-auth-phone");
        const errorSpan = modal.querySelector("#auth-phone-error");
        const isValidPhone = /^05\d{8}$/.test(phoneVal);
        if (!isValidPhone) {
          isFormValid = false;
          if (touchedFields.phone) {
            group.classList.add("has-error");
            errorSpan.textContent = isAr ? "رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام" : "Mobile number must start with 05 and be 10 digits";
          } else {
            group.classList.remove("has-error");
            errorSpan.textContent = "";
          }
        } else {
          group.classList.remove("has-error");
          errorSpan.textContent = "";
        }
      }

      // 3. Validate Email
      const emailVal = emailInput.value.trim();
      const emailGroup = modal.querySelector("#group-auth-email");
      const emailErrorSpan = modal.querySelector("#auth-email-error");
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!isValidEmail) {
        isFormValid = false;
        if (touchedFields.email) {
          emailGroup.classList.add("has-error");
          emailErrorSpan.textContent = labels.errEmailFormat;
        } else {
          emailGroup.classList.remove("has-error");
          emailErrorSpan.textContent = "";
        }
      } else {
        emailGroup.classList.remove("has-error");
        emailErrorSpan.textContent = "";
      }

      // 4. Validate Password
      const passVal = passwordInput.value;
      const passGroup = modal.querySelector("#group-auth-password");
      const passErrorSpan = modal.querySelector("#auth-password-error");
      
      if (mode === "signup") {
        // Calculate strength score
        let score = 0;
        const hasLength = passVal.length >= 8;
        const hasUpper = /[A-Z]/.test(passVal);
        const hasLower = /[a-z]/.test(passVal);
        const hasNumber = /[0-9]/.test(passVal);
        const hasSpecial = /[^A-Za-z0-9]/.test(passVal);
        
        if (hasLength) score++;
        if (hasUpper) score++;
        if (hasLower) score++;
        if (hasNumber) score++;
        if (hasSpecial) score++;

        // Update strength UI
        if (passVal.length === 0) {
          strengthBar.style.width = "0%";
          strengthBar.style.backgroundColor = "transparent";
          strengthText.className = "password-strength-text";
          strengthText.textContent = "";
        } else if (score <= 2) {
          strengthBar.style.width = "33%";
          strengthBar.style.backgroundColor = "var(--color-error)";
          strengthText.className = "password-strength-text weak";
          strengthText.textContent = `🔒 ${labels.strengthWeak} - ${labels.strengthRules}`;
        } else if (score <= 4) {
          strengthBar.style.width = "66%";
          strengthBar.style.backgroundColor = "var(--color-warning)";
          strengthText.className = "password-strength-text medium";
          strengthText.textContent = `⚠️ ${labels.strengthMedium} - ${labels.strengthRules}`;
        } else {
          strengthBar.style.width = "100%";
          strengthBar.style.backgroundColor = "var(--color-success)";
          strengthText.className = "password-strength-text strong";
          strengthText.textContent = `✅ ${labels.strengthStrong}`;
        }

        const isStrong = score === 5;
        if (!isStrong) {
          isFormValid = false;
          if (touchedFields.password) {
            passGroup.classList.add("has-error");
            passErrorSpan.textContent = labels.errPassLength;
          } else {
            passGroup.classList.remove("has-error");
            passErrorSpan.textContent = "";
          }
        } else {
          passGroup.classList.remove("has-error");
          passErrorSpan.textContent = "";
        }
      } else {
        // Login mode password validation (just not empty)
        if (passVal === "") {
          isFormValid = false;
          if (touchedFields.password) {
            passGroup.classList.add("has-error");
            passErrorSpan.textContent = isAr ? "كلمة المرور مطلوبة." : "Password is required.";
          } else {
            passGroup.classList.remove("has-error");
            passErrorSpan.textContent = "";
          }
        } else {
          passGroup.classList.remove("has-error");
          passErrorSpan.textContent = "";
        }
      }

      // 5. Validate Confirm Password
      if (mode === "signup") {
        const confirmVal = confirmInput.value;
        const confirmGroup = modal.querySelector("#group-auth-confirm-password");
        const confirmErrorSpan = modal.querySelector("#auth-confirm-password-error");
        
        if (confirmVal !== passVal || confirmVal === "") {
          isFormValid = false;
          if (touchedFields.confirm) {
            confirmGroup.classList.add("has-error");
            confirmErrorSpan.textContent = labels.errPassMismatch;
          } else {
            confirmGroup.classList.remove("has-error");
            confirmErrorSpan.textContent = "";
          }
        } else {
          confirmGroup.classList.remove("has-error");
          confirmErrorSpan.textContent = "";
        }
      }

      // Enable/Disable submit button
      submitBtn.disabled = !isFormValid;
    };

    // Bind listeners for real-time validation and touched states
    const addInputListeners = (inputEl, fieldKey) => {
      inputEl.addEventListener("input", () => {
        validateForm();
      });
      inputEl.addEventListener("blur", () => {
        touchedFields[fieldKey] = true;
        validateForm();
      });
    };

    addInputListeners(emailInput, "email");
    addInputListeners(passwordInput, "password");
    
    if (mode === "signup") {
      addInputListeners(nameInput, "name");
      addInputListeners(phoneInput, "phone");
      addInputListeners(confirmInput, "confirm");
    }

    // Initial validation check to disable submit btn on render
    validateForm();

    // Hook up modal close
    modal.querySelector(".modal-close-btn").addEventListener("click", () => {
      modal.classList.remove("active");
    });

    // Form Submission
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      
      // Double submission protection & Loading State
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span class="btn-loading-spinner"></span> ${isAr ? "يرجى الانتظار..." : "Please wait..."}`;

      const email = emailInput.value;
      const pass = passwordInput.value;

      // Simulate a server delay (e.g. 800ms) for a premium responsive loading UX
      setTimeout(() => {
        if (mode === "login") {
          const result = state.login(email, pass);
          if (result && result.success) {
            modal.classList.remove("active");
          } else {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Highlight error field returned from backend
            if (result && result.errorField) {
              touchedFields[result.errorField] = true;
              
              const fieldGroup = modal.querySelector(`#group-auth-${result.errorField}`);
              const errorSpan = modal.querySelector(`#auth-${result.errorField}-error`);
              if (fieldGroup && errorSpan) {
                fieldGroup.classList.add("has-error");
                errorSpan.textContent = isAr ? result.messageAr : result.messageEn;
              }
            }
          }
        } else {
          const name = nameInput.value;
          const phone = phoneInput.value;
          const result = state.signup(name, email, phone, pass);
          if (result && result.success) {
            modal.classList.remove("active");
          } else {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            
            // Highlight error field returned from backend
            if (result && result.errorField) {
              touchedFields[result.errorField] = true;
              
              const fieldGroup = modal.querySelector(`#group-auth-${result.errorField}`);
              const errorSpan = modal.querySelector(`#auth-${result.errorField}-error`);
              if (fieldGroup && errorSpan) {
                fieldGroup.classList.add("has-error");
                errorSpan.textContent = isAr ? result.messageAr : result.messageEn;
              }
            }
          }
        }
      }, 800);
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
