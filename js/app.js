// js/app.js

import { state } from './state.js';
import { router } from './router.js';
import { initAuthModal } from './components.js';

function updateStaticTranslations() {
  // Translate Navbar
  document.getElementById("lbl-logo-title").innerText = state.t("logo");
  document.getElementById("lbl-logo-subtitle").innerText = state.t("logoSub");
  document.getElementById("lbl-nav-home").innerText = state.t("navHome");
  document.getElementById("lbl-nav-explore").innerText = state.t("navExplore");
  document.getElementById("lbl-nav-planner").innerText = state.t("navPlanner");
  document.getElementById("lbl-nav-profile").innerText = state.t("navProfile");
  document.getElementById("lbl-nav-admin").innerText = state.t("navAdmin");
  
  const searchInput = document.getElementById("nav-search-input");
  if (searchInput) searchInput.placeholder = state.t("navSearchPlaceholder");
  
  // Translate Footer
  document.getElementById("lbl-footer-logo").innerText = state.t("logo");
  document.getElementById("lbl-footer-desc").innerText = state.lang === "ar" 
    ? "منصة سياحية وطنية متكاملة تدعم رؤية المملكة 2030 لتوفير تجربة سياحة رقمية فريدة ومخصصة بالكامل بالذكاء الاصطناعي."
    : "An integrated national tourism platform supporting Saudi Vision 2030, offering a personalized AI digital travel experience.";
    
  document.getElementById("lbl-footer-quick").innerText = state.lang === "ar" ? "روابط سريعة" : "Quick Links";
  document.getElementById("lbl-footer-cities").innerText = state.lang === "ar" ? "المدن والوجهات" : "Cities & Destinations";
  
  const lblNewsletter = document.getElementById("lbl-footer-newsletter");
  if (lblNewsletter) lblNewsletter.innerText = state.t("newsletterTitle");
  const lblNewsletterDesc = document.getElementById("lbl-footer-newsletter-desc");
  if (lblNewsletterDesc) lblNewsletterDesc.innerText = state.t("newsletterDesc");
  const lblSubscribeBtn = document.getElementById("lbl-footer-subscribe-btn");
  if (lblSubscribeBtn) lblSubscribeBtn.innerText = state.t("newsletterBtn");
  
  const newsletterEmail = document.getElementById("newsletter-email");
  if (newsletterEmail) newsletterEmail.placeholder = state.lang === "ar" ? "البريد الإلكتروني..." : "Email address...";
  
  document.getElementById("lbl-f-home").innerText = state.t("navHome");
  document.getElementById("lbl-f-explore").innerText = state.t("navExplore");
  document.getElementById("lbl-f-planner").innerText = state.t("navPlanner");
  document.getElementById("lbl-footer-copy").innerText = state.lang === "ar" 
    ? "© 2026 منصة جدول السياحية. جميع الحقوق محفوظة لوزارة السياحة (محاكاة)."
    : "© 2026 Jadwal Tourism Platform. All Rights Reserved to Ministry of Tourism (Simulation).";
    
  // Lang toggle btn text
  document.getElementById("lang-toggle-btn").innerText = state.lang === "ar" ? "EN" : "العربية";
}

function updateAuthUI() {
  const profileLi = document.getElementById("nav-profile");
  const adminLi = document.getElementById("nav-admin");
  const authBtn = document.getElementById("navbar-auth-btn");
  const authBtnText = document.getElementById("lbl-auth-btn");
  
  if (state.activeUser) {
    // User is logged in
    profileLi.style.display = "block";
    
    // Show Admin Link if user is admin, editor, or moderator
    if (state.activeUser.role === "admin" || state.activeUser.role === "editor" || state.activeUser.role === "moderator") {
      adminLi.style.display = "block";
    } else {
      adminLi.style.display = "none";
    }

    authBtnText.innerText = state.lang === "ar" ? `خروج (${state.activeUser.name})` : `Logout (${state.activeUser.name.split(' ')[0]})`;
    authBtn.className = "btn btn-secondary";
  } else {
    // User is logged out
    profileLi.style.display = "none";
    adminLi.style.display = "none";
    authBtnText.innerText = state.t("navLogin");
    authBtn.className = "btn btn-primary";
  }
  
  lucide.createIcons();
}

function updateThemeUI() {
  const icon = document.getElementById("theme-icon-indicator");
  if (state.theme === "dark") {
    document.documentElement.setAttribute('data-theme', 'dark');
    icon.setAttribute('data-lucide', 'moon');
  } else {
    document.documentElement.removeAttribute('data-theme');
    icon.setAttribute('data-lucide', 'sun');
  }
  lucide.createIcons();
}

// Main Bootstrapper
document.addEventListener("DOMContentLoaded", () => {
  // Apply initial attributes
  document.documentElement.setAttribute('lang', state.lang);
  document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
  
  updateThemeUI();
  updateStaticTranslations();
  updateAuthUI();
  
  // Initialize Auth Modal Dialog
  initAuthModal();

  // Bind Navbar Listeners
  document.getElementById("lang-toggle-btn").addEventListener("click", () => {
    const nextLang = state.lang === "ar" ? "en" : "ar";
    state.setLanguage(nextLang);
    router.route();
  });

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const nextTheme = state.theme === "light" ? "dark" : "light";
    state.setTheme(nextTheme);
    updateThemeUI();
  });

  document.getElementById("navbar-auth-btn").addEventListener("click", () => {
    if (state.activeUser) {
      state.logout();
      window.location.hash = "#home";
    } else {
      state.showAuthModal();
    }
  });

  // Bind Centered Navbar Search
  const navSearchInput = document.getElementById("nav-search-input");
  const navSearchBtn = document.getElementById("nav-search-btn");
  const runNavSearch = () => {
    const term = navSearchInput.value.trim();
    if (term) {
      state.logAILearn("search_landmark", { query: term });
      window.location.hash = `#city?id=riyadh&search=${encodeURIComponent(term)}`;
    }
  };
  if (navSearchInput && navSearchBtn) {
    navSearchBtn.addEventListener("click", runNavSearch);
    navSearchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") runNavSearch();
    });
  }

  // Bind Footer Newsletter Form
  const newsletterForm = document.getElementById("newsletter-subscribe-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailVal = document.getElementById("newsletter-email").value;
      if (emailVal) {
        state.notify(state.t("newsletterSuccess"), state.t("newsletterSuccess"), "success");
        newsletterForm.reset();
      }
    });
  }

  // Subscribe to state changes for UI updates
  state.subscribe(() => {
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    updateStaticTranslations();
    updateAuthUI();
  });

  // Initialize Router
  router.init();
});
