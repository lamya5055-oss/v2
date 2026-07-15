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
      const rawValue = kv[1] || '';
      try {
        query[kv[0]] = decodeURIComponent(rawValue);
      } catch (err) {
        // Malformed percent-encoding (e.g. a lone "%") makes decodeURIComponent
        // throw a URIError, which would otherwise abort routing entirely.
        console.error(`Failed to decode query param "${kv[0]}"; using raw value.`, err);
        query[kv[0]] = rawValue;
      }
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
      startDate: new Date().toISOString().split('T')[0],
      startTime: "09:00",
      endTime: "22:00",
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
        this.plannerGeneratedTrip = null;
        state.notify(
          "تعذّر فتح الرحلة المشتركة، الرابط غير صالح.",
          "Could not open the shared trip; the link is invalid.",
          "error"
        );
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
    const bannerImg = "https://share.google/BEVvc5k2gGYqszEmH";
    
    // Render Shell
    this.appView.innerHTML = `
      <!-- Hero Section -->
      <div class="container">
        <section class="hero">
          <img class="hero-bg" src="${bannerImg}" alt="Saudi Skyline">
          <div class="hero-overlay"></div>
          <div class="hero-content">
            <div class="vibrant-badge" style="display: none;">
              <span style="font-weight: 800;">&#10024; ${state.t("vibrantTag")}</span>
            </div>
            <h1>${state.t("heroTitle")}</h1>
            <p>${state.t("heroSubtitle")}</p>
            <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
              <a href="#planner" class="btn btn-accent" style="padding: 14px 32px; font-size: 1rem;">${state.t("startPlanning")}</a>
              <a href="#city?id=riyadh" class="btn btn-secondary" style="background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); color: white; padding: 14px 32px; font-size: 1rem; backdrop-filter: blur(8px);">
                ${state.t("exploreCities")}
              </a>
            </div>
          </div>
        </section>
      </div>

      <!-- Destinations Grid Section -->
      <section class="section-padded-white">
        <div class="container">
          <div class="section-title-bar">
            <div>
              <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'الوجهات المفضلة' : 'Top Destinations'}
              </span>
              <h2 class="section-title" style="margin-top: 10px;">${state.t("exploreCities")}</h2>
            </div>
          </div>
          <div class="destinations-grid">
            ${CITIES.map(city => {
              const isCityFav = state.isFavorite(city.id);
              const cityRating = city.id === 'alula' ? '4.9' : city.id === 'dammam' ? '4.6' : city.id === 'abha' ? '4.7' : '4.8';
              const cityBudget = city.id === 'alula' ? '$$$$' : (city.id === 'dammam' || city.id === 'abha') ? '$$' : '$$$';
              const cityName = state.lang === 'ar' ? city.name.ar : city.name.en;
              const cityRegion = state.lang === 'ar' ? city.region.ar : city.region.en;
              const cityDesc = state.lang === 'ar' ? city.description.ar : city.description.en;
              return `
                <div class="city-card destination-card" onclick="if(event.target.closest('.fav-btn-bubble')) return; window.location.hash='#city?id=${city.id}'">
                  <img src="${city.image}" alt="${cityName}">
                  <div class="destination-card-overlay">
                    <button class="fav-btn-bubble ${isCityFav ? 'is-fav' : ''}" data-id="${city.id}" aria-label="Favorite" style="position: absolute; top: 20px; right: 20px; z-index: 10;">
                      &#9829;
                    </button>
                    <span class="city-card-region">${cityRegion}</span>
                    <h3 class="city-card-title">${cityName}</h3>
                    <p class="city-card-desc">${cityDesc}</p>
                    <div class="destination-meta">
                      <span class="destination-rating">&#9733; ${cityRating}</span>
                      <span style="font-weight: 800; color: rgba(255,255,255,0.9);">${cityBudget}</span>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Why Choose Us Section -->
      <section class="section-padded-gray">
        <div class="container">
          <div class="why-choose-grid">
            <div class="why-choose-stats">
              <div class="stat-box">
                <div class="stat-number">50+</div>
                <div class="stat-label">${state.lang === 'ar' ? 'الوجهات المميزة' : 'Unique Destinations'}</div>
              </div>
              <div class="stat-box">
                <div class="stat-number">10K+</div>
                <div class="stat-label">${state.lang === 'ar' ? 'رحلة مخططة بـ AI' : 'AI-Planned Trips'}</div>
              </div>
              <div class="stat-box">
                <div class="stat-number">4.9/5</div>
                <div class="stat-label">${state.lang === 'ar' ? 'تقييم زوارنا' : 'Visitor Ratings'}</div>
              </div>
              <div class="stat-box">
                <div class="stat-number">24/7</div>
                <div class="stat-label">${state.lang === 'ar' ? 'إرشاد سياحي ذكي' : 'Smart Digital Guide'}</div>
              </div>
            </div>
            <div class="why-choose-features">
              <div class="section-title-bar" style="margin-bottom: 20px; display: block;">
                <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">
                  ${state.lang === 'ar' ? 'مزايا المنصة' : 'Platform Benefits'}
                </span>
                <h2 class="section-title" style="margin-top: 10px; font-size: 2.2rem; font-weight: 800;">
                  ${state.lang === 'ar' ? 'رحلات استثنائية مصممة خصيصاً لك' : 'Crafting Extraordinary Journeys'}
                </h2>
              </div>
              
              <div class="feature-card">
                <div class="feature-icon-container">
                  <i data-lucide="sparkles"></i>
                </div>
                <div class="feature-text">
                  <h3>${state.lang === 'ar' ? 'تخطيط رحلات ذكي وفوري' : 'Instant AI Itineraries'}</h3>
                  <p>${state.lang === 'ar' ? 'قم بتوليد جداول مخصصة تعتمد على اهتماماتك وميزانيتك خلال ثوانٍ معدودة.' : 'Generate highly personalized itineraries aligned with your interests and budget in seconds.'}</p>
                </div>
              </div>
              
              <div class="feature-card">
                <div class="feature-icon-container">
                  <i data-lucide="map"></i>
                </div>
                <div class="feature-text">
                  <h3>${state.lang === 'ar' ? 'تغطية شاملة لكل معالم المملكة' : 'Comprehensive Saudi Coverage'}</h3>
                  <p>${state.lang === 'ar' ? 'من الشواطئ الساحرة وجبال أبها الباردة إلى عبق التاريخ في العلا والبلد.' : 'From pristine Red Sea beaches and misty mountain peaks to historic heritage sites in AlUla.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Popular Attractions Section -->
      <section class="section-padded-white">
        <div class="container">
          <div class="section-title-bar">
            <div>
              <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'استكشف المعالم الشهيرة' : 'Explore Popular Spots'}
              </span>
              <h2 class="section-title" style="margin-top: 10px;">${state.t("popularAttractions")}</h2>
            </div>
            <a href="#city?id=riyadh" style="color: var(--primary); text-decoration: none; font-weight: 700; font-size: 0.92rem;">${state.t("viewAll")} &rarr;</a>
          </div>
          <div class="places-grid">
            ${state.getPlaces().slice(0, 3).map(p => PlaceCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- Packages Section -->
      <section class="section-padded-gray">
        <div class="container">
          <div class="section-title-bar">
            <div>
              <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'باقات سياحية حصرية' : 'Exclusive Curated Packages'}
              </span>
              <h2 class="section-title" style="margin-top: 10px;">${state.lang === 'ar' ? 'عروض وباقات السفر الفاخرة' : 'Luxury Travel Packages'}</h2>
            </div>
          </div>
          
          <div class="packages-grid">
            <div class="package-card package-card-large" onclick="window.location.hash='#city?id=riyadh'">
              <img src="https://images.unsplash.com/photo-1639031024345-42db5f40c74c?auto=format&fit=crop&w=1200&q=80" alt="Riyadh Package">
              <div class="package-card-overlay">
                <span class="package-tag">${state.lang === 'ar' ? 'باقة التراث والترفيه' : 'Heritage & Entertainment'}</span>
                <h3 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 8px;">${state.lang === 'ar' ? 'باقة سحر الرياض التاريخية والحديثة' : 'Magic of Riyadh & Diriyah Escape'}</h3>
                <p style="font-size: 0.92rem; color: rgba(255,255,255,0.85);">${state.lang === 'ar' ? 'استكشف بوليفارد الرياض وحصن المصمك التاريخي ودرعية الملوك.' : 'Discover the Riyadh Boulevard, the Masmak fortress, and the royal ruins of Diriyah.'}</p>
                <div class="package-meta">
                  <span><i data-lucide="clock" style="width: 14px; height: 14px; display: inline; vertical-align: middle;"></i> 4 ${state.lang === 'ar' ? 'أيام' : 'Days'}</span>
                  <span style="color: var(--secondary); font-weight: 800;">${state.lang === 'ar' ? 'تبدأ من 1,200 ريال' : 'Starts from 1,200 SAR'}</span>
                </div>
              </div>
            </div>
            
            <div class="package-card package-card-medium" onclick="window.location.hash='#city?id=jeddah'">
              <img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=80" alt="Jeddah Package">
              <div class="package-card-overlay">
                <span class="package-tag">${state.lang === 'ar' ? 'باقة البحر الأحمر' : 'Red Sea Escape'}</span>
                <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 8px;">${state.lang === 'ar' ? 'بوابة البحر الحجازية' : 'Hijazi Red Sea Gateway'}</h3>
                <p style="font-size: 0.88rem; color: rgba(255,255,255,0.85);">${state.lang === 'ar' ? 'مزيج رائع من أزقة البلد التراثية وأفخم يخوت جدة البحرية.' : 'Enjoy the historic coral architecture of Al-Balad and the luxury yachts.'}</p>
                <div class="package-meta">
                  <span><i data-lucide="clock" style="width: 14px; height: 14px; display: inline; vertical-align: middle;"></i> 3 ${state.lang === 'ar' ? 'أيام' : 'Days'}</span>
                  <span style="color: var(--secondary); font-weight: 800;">${state.lang === 'ar' ? 'تبدأ من 950 ريال' : 'Starts from 950 SAR'}</span>
                </div>
              </div>
            </div>

            <div class="package-card package-card-small" onclick="window.location.hash='#city?id=abha'">
              <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" alt="Abha Package">
              <div class="package-card-overlay">
                <span class="package-tag">${state.lang === 'ar' ? 'باقة الطبيعة والاسترخاء' : 'Nature & Adventure'}</span>
                <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 8px;">${state.lang === 'ar' ? 'سحر الجبل الأخضر بأبها' : 'Misty Peaks of Asir'}</h3>
                <div class="package-meta">
                  <span><i data-lucide="clock" style="width: 14px; height: 14px; display: inline; vertical-align: middle;"></i> 5 ${state.lang === 'ar' ? 'أيام' : 'Days'}</span>
                  <span style="color: var(--secondary); font-weight: 800;">${state.lang === 'ar' ? 'تبدأ من 1,500 ريال' : 'Starts from 1,500 SAR'}</span>
                </div>
              </div>
            </div>

            <div class="package-card package-card-wide" onclick="window.location.hash='#city?id=alula'">
              <img src="https://images.unsplash.com/photo-1629815049061-e0c2534a66e4?auto=format&fit=crop&w=1200&q=80" alt="AlUla Package">
              <div class="package-card-overlay">
                <span class="package-tag">${state.lang === 'ar' ? 'باقة الاستكشاف الفاخرة' : 'Ultimate Archaeology'}</span>
                <h3 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 8px;">${state.lang === 'ar' ? 'رحلة عبر الزمن في صحراء العلا' : 'AlUla Oasis & Nabataean Hegra Journey'}</h3>
                <p style="font-size: 0.92rem; color: rgba(255,255,255,0.85);">${state.lang === 'ar' ? 'شاهد مقابر الحجر الأثرية الرائعة وقم بزيارة مطل جبل الفيل الساحر.' : 'Witness the breathtaking tombs of Hegra and relax in the luxury desert camps.'}</p>
                <div class="package-meta">
                  <span><i data-lucide="clock" style="width: 14px; height: 14px; display: inline; vertical-align: middle;"></i> 3 ${state.lang === 'ar' ? 'أيام' : 'Days'}</span>
                  <span style="color: var(--secondary); font-weight: 800;">${state.lang === 'ar' ? 'تبدأ من 2,400 ريال' : 'Starts from 2,400 SAR'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- AI Planner Promo Section -->
      <section class="section-padded-white">
        <div class="container">
          <div class="ai-planner-promo">
            <div class="ai-planner-promo-content">
              <span style="background: rgba(16,185,129,0.2); color: var(--secondary); padding: 6px 14px; border-radius: 99px; font-size: 0.82rem; font-weight: 800; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'مستشار السفر بالذكاء الاصطناعي' : 'AI Travel Co-Pilot'}
              </span>
              <h2 style="margin-top: 15px;">${state.lang === 'ar' ? 'دع الذكاء الاصطناعي يخطط رحلتك القادمة' : 'Let AI Plan Your Next Saudi Getaway'}</h2>
              <p style="margin-bottom: 24px;">${state.lang === 'ar' ? 'أجب عن بضعة أسئلة بسيطة، ودع خوارزمياتنا الذكية تنظم رحلتك اليومية، وتقترح أفضل الفعاليات والمطاعم والمعالم لتوفير تجربة لا تنسى.' : 'Answer a few simple questions and let our smart algorithms build your day-by-day routing, matching the top-rated attractions, activities, and dining places.'}</p>
              
              <div class="ai-planner-highlights">
                <div class="ai-highlight-item">
                  <div class="ai-highlight-icon"><i data-lucide="check"></i></div>
                  <span>${state.lang === 'ar' ? 'تخصيص كامل حسب الاهتمامات' : '100% Customized'}</span>
                </div>
                <div class="ai-highlight-item">
                  <div class="ai-highlight-icon"><i data-lucide="check"></i></div>
                  <span>${state.lang === 'ar' ? 'حساب المسافات والأوقات' : 'Smart Distance Routing'}</span>
                </div>
                <div class="ai-highlight-item">
                  <div class="ai-highlight-icon"><i data-lucide="check"></i></div>
                  <span>${state.lang === 'ar' ? 'حفظ ومشاركة سهلة' : 'Easy Saving & Sharing'}</span>
                </div>
                <div class="ai-highlight-item">
                  <div class="ai-highlight-icon"><i data-lucide="check"></i></div>
                  <span>${state.lang === 'ar' ? 'تعديل مرن بالأنشطة' : 'Flexible Drag & Drop'}</span>
                </div>
              </div>
              
              <a href="#planner" class="btn btn-accent" style="padding: 14px 32px; font-size: 1rem;">
                ${state.lang === 'ar' ? 'ابدأ التخطيط المجاني الآن' : 'Start Planning Free'}
              </a>
            </div>
            <div class="ai-planner-illustration">
              <div class="ai-planner-illustration-box">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" stroke-width="1.5" stroke-linejoin="round" />
                  <path d="M2 17L12 22L22 17" stroke="var(--secondary)" stroke-width="1.5" stroke-linejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="white" stroke-width="1.5" stroke-linejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works Section -->
      <section class="section-padded-gray">
        <div class="container">
          <div class="section-title-bar" style="justify-content: center; text-align: center; margin-bottom: 60px;">
            <div>
              <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'سهولة الاستخدام' : 'Simple Steps'}
              </span>
              <h2 class="section-title" style="margin-top: 10px;">${state.lang === 'ar' ? 'كيف تعمل منصة جدول؟' : 'How It Works'}</h2>
            </div>
          </div>
          
          <div class="how-it-works-grid">
            <div class="step-node">
              <div class="step-icon-container">
                <i data-lucide="map-pin"></i>
              </div>
              <h3>${state.lang === 'ar' ? '1. اختر وجهتك' : '1. Choose Destination'}</h3>
              <p>${state.lang === 'ar' ? 'تصفح المدن والوجهات الرائعة بالمملكة لمعرفة معالمها السياحية الفريدة.' : 'Browse high-end destinations across the Kingdom and read about iconic spots.'}</p>
            </div>
            
            <div class="step-node">
              <div class="step-icon-container">
                <i data-lucide="sparkles"></i>
              </div>
              <h3>${state.lang === 'ar' ? '2. خصص رحلتك بـ AI' : '2. Customize With AI'}</h3>
              <p>${state.lang === 'ar' ? 'أجب عن أسئلتنا وسيقوم الذكاء الاصطناعي بتنظيم أوقاتك وأنشطتك اليومية.' : 'Answer a few preferences and watch our AI organize slots, durations, and distances.'}</p>
            </div>
            
            <div class="step-node">
              <div class="step-icon-container">
                <i data-lucide="compass"></i>
              </div>
              <h3>${state.lang === 'ar' ? '3. انطلق واستمتع' : '3. Enjoy Your Journey'}</h3>
              <p>${state.lang === 'ar' ? 'احفظ خطة رحلتك في حسابك، وشاركها مع أصدقائك، وابدأ مغامرتك السياحية.' : 'Save the plan, share via SMS/link, and navigate easily with GPS maps.'}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Upcoming Events Section -->
      <section class="section-padded-white">
        <div class="container">
          <div class="section-title-bar">
            <div>
              <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'عش المغامرة والترفيه' : 'Join Current Events'}
              </span>
              <h2 class="section-title" style="margin-top: 10px;">${state.t("upcomingEvents")}</h2>
            </div>
          </div>
          <div class="places-grid">
            ${EVENTS.slice(0, 3).map(e => EventCard(e)).join('')}
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section class="section-padded-gray" style="margin-bottom: -100px;">
        <div class="container">
          <div class="section-title-bar" style="justify-content: center; text-align: center; margin-bottom: 60px;">
            <div>
              <span style="color: var(--secondary); font-weight: 800; font-size: 0.9rem; text-transform: uppercase;">
                ${state.lang === 'ar' ? 'آراء شركاء الرحلة' : 'Testimonials'}
              </span>
              <h2 class="section-title" style="margin-top: 10px;">${state.lang === 'ar' ? 'ماذا يقول مسافرونا؟' : 'What Our Travelers Say'}</h2>
            </div>
          </div>
          
          <div class="testimonials-grid">
            <div class="testimonial-card">
              <p class="testimonial-quote">
                ${state.lang === 'ar' ? 'منصة جدول سهلت علي تخطيط عطلة نهاية الأسبوع في العلا بالكامل! خوارزمية الذكاء الاصطناعي اقترحت علي جلسات جبل الفيل بالمساء وكان التوقيت دقيقاً جداً.' : 'Jadwal made planning my weekend in AlUla incredibly seamless! The AI suggested visiting Elephant Rock during sunset and it was absolute perfection.'}
              </p>
              <div class="testimonial-author">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" alt="Sara" class="testimonial-avatar">
                <div class="testimonial-info">
                  <h4>${state.lang === 'ar' ? 'سارة الفهد' : 'Sara Al-Fahad'}</h4>
                  <span>${state.lang === 'ar' ? 'مسافرة محلية، الرياض' : 'Local Traveler, Riyadh'}</span>
                </div>
              </div>
            </div>
            
            <div class="testimonial-card">
              <p class="testimonial-quote">
                ${state.lang === 'ar' ? 'كشخص يزور المملكة للمرة الأولى، كان مخطط الرحلات بمثابة مرشد شخصي لي. اقترح علي مطاعم نجدية ومواقع تراثية مدهشة!' : 'As a first-time visitor to Saudi Arabia, the Planner was like a personal local guide. It recommended amazing traditional dining and heritage sites!'}
              </p>
              <div class="testimonial-author">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" alt="John" class="testimonial-avatar">
                <div class="testimonial-info">
                  <h4>${state.lang === 'ar' ? 'جون ديفيد' : 'John David'}</h4>
                  <span>${state.lang === 'ar' ? 'سائح دولي، لندن' : 'International Tourist, London'}</span>
                </div>
              </div>
            </div>
            
            <div class="testimonial-card">
              <p class="testimonial-quote">
                ${state.lang === 'ar' ? 'إعادة ترتيب الأنشطة بالسحب والإفلات وتعديل الفترات اليومية أعطانا مرونة عالية جداً أثناء التجول في حواري البلد التاريخية في جدة.' : 'The drag-and-drop flexibility and real-time distance calculations saved us hours of routing while exploring the historic alleys of Al-Balad.'}
              </p>
              <div class="testimonial-author">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" alt="Fahad" class="testimonial-avatar">
                <div class="testimonial-info">
                  <h4>${state.lang === 'ar' ? 'فهد السديري' : 'Fahad Al-Sudairy'}</h4>
                  <span>${state.lang === 'ar' ? 'مسافر، الخبر' : 'Frequent Traveler, Khobar'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    lucide.createIcons();
    this.bindPlaceCardEvents();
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

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
              <div class="form-group">
                <label>${state.t("questionTravelers")}</label>
                <input type="number" id="q-travelers" min="1" max="20" value="${this.plannerAnswers.travelers}">
              </div>
              <div class="form-group">
                <label>${state.t("questionDays")}</label>
                <input type="number" id="q-days" min="1" max="7" value="${this.plannerAnswers.daysCount}">
              </div>
            </div>

            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
              <div class="form-group">
                <label>${state.t("questionStartDate")}</label>
                <input type="date" id="q-start-date" value="${this.plannerAnswers.startDate}">
              </div>
              <div class="form-group">
                <label>${state.t("questionStartTime")}</label>
                <input type="time" id="q-start-time" value="${this.plannerAnswers.startTime}">
              </div>
              <div class="form-group">
                <label>${state.t("questionEndTime")}</label>
                <input type="time" id="q-end-time" value="${this.plannerAnswers.endTime}">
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
            ${state.lang==='ar'?'السابق &rarr;':'&larr; Back'}
          </button>
          
          ${this.plannerStep === 4 ? `
            <button class="btn btn-primary" id="plan-gen-btn">
              <i data-lucide="sparkles"></i> ${state.t("generatePlanBtn")}
            </button>
          ` : `
            <button class="btn btn-primary" id="plan-next-btn">
              ${state.lang==='ar'?'&larr; التالي':'Next &rarr;'}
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
        document.getElementById("q-start-date").addEventListener("input", (e) => {
          this.plannerAnswers.startDate = e.target.value;
        });
        document.getElementById("q-start-time").addEventListener("input", (e) => {
          this.plannerAnswers.startTime = e.target.value;
        });
        document.getElementById("q-end-time").addEventListener("input", (e) => {
          this.plannerAnswers.endTime = e.target.value;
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
            <span style="font-size:0.75rem; color:var(--text-muted);">&#9733; ${localizeNumber(place.rating)} (${localizeNumber(state.lang === 'ar' ? (place.openingHours?.ar || '9 ص - 9 م') : (place.openingHours?.en || '9 AM - 9 PM'))})</span>
            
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
        showShareModal(link, trip);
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
                          <strong>${localizeNumber(startTime)} - ${localizeNumber(endTime)}</strong>: ${name} (${place.category})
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

function showShareModal(link, trip) {
  let modal = document.getElementById("custom-share-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "custom-share-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }
  
  const isAr = state.lang === 'ar';
  
  modal.innerHTML = `
    <div class="modal-content" style="max-width: 500px; padding: 24px;">
      <button class="modal-close-btn">&times;</button>
      <h2 style="font-size: 1.5rem; font-weight: 800; color: var(--primary); margin-bottom: 8px;">
        ${isAr ? 'مشاركة جدول الرحلة' : 'Share Itinerary'}
      </h2>
      
      <!-- Preview Image Area -->
      <div id="share-card-preview-container" style="min-height: 250px; display: flex; align-items: center; justify-content: center; background-color: var(--bg); border-radius: var(--radius-sm); margin-bottom: 20px; overflow: hidden; border: 1px solid var(--border-color);">
        <div style="text-align: center; color: var(--text-muted); padding: 20px;">
          <div class="btn-loading-spinner" style="border-top-color: var(--primary); width: 28px; height: 28px; margin-bottom: 12px;"></div>
          <p style="font-size: 0.85rem;">${isAr ? 'جاري إنشاء بطاقة المشاركة الذكية...' : 'Generating smart share card...'}</p>
        </div>
      </div>

      <div style="display: flex; gap: 12px; margin-bottom: 20px;">
        <button class="btn btn-primary" id="btn-download-share-card" style="flex: 1; padding: 10px; display: flex; align-items: center; justify-content: center; gap: 8px;" disabled>
          <i data-lucide="download" style="width: 16px; height: 16px;"></i> ${isAr ? 'تحميل كصورة' : 'Download Image'}
        </button>
        <button class="btn btn-secondary" id="btn-close-share-modal" style="flex: 1; padding: 10px; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <i data-lucide="x" style="width: 16px; height: 16px;"></i> ${isAr ? 'إغلاق' : 'Close'}
        </button>
      </div>

      <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">
        ${isAr ? 'أو انسخ رابط الرحلة التفاعلي المباشر:' : 'Or copy the live interactive trip link:'}
      </p>
      <div class="share-link-box">
        <input type="text" class="share-link-input" value="${link}" readonly id="share-link-val">
        <button class="btn btn-secondary" id="btn-copy-share-link" style="padding: 6px 12px; font-size: 0.85rem;">
          ${isAr ? 'نسخ' : 'Copy'}
        </button>
      </div>
    </div>
  `;
  modal.classList.add("active");
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
  
  modal.querySelector(".modal-close-btn").addEventListener("click", () => modal.classList.remove("active"));
  modal.querySelector("#btn-close-share-modal").addEventListener("click", () => modal.classList.remove("active"));
  
  // Copy link functionality
  modal.querySelector("#btn-copy-share-link").addEventListener("click", () => {
    const input = document.getElementById("share-link-val");
    input.select();

    const onCopySuccess = () => {
      state.notify("تم نسخ الرابط بنجاح", "Share link copied to clipboard", "success");
    };
    const onCopyFailure = (err) => {
      console.error("Failed to copy share link to clipboard:", err);
      state.notify(
        "تعذّر النسخ تلقائياً، يرجى نسخ الرابط يدوياً.",
        "Couldn't copy automatically; please copy the link manually.",
        "error"
      );
    };

    // navigator.clipboard is unavailable on insecure origins and can reject
    // (e.g. permission denied); previously the success toast fired regardless
    // and the rejection was left unhandled. Await the result and fall back to
    // the legacy execCommand path before reporting failure.
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value).then(onCopySuccess).catch((err) => {
        try {
          if (document.execCommand("copy")) {
            onCopySuccess();
          } else {
            onCopyFailure(err);
          }
        } catch (fallbackErr) {
          onCopyFailure(fallbackErr);
        }
      });
    } else {
      try {
        if (document.execCommand("copy")) {
          onCopySuccess();
        } else {
          onCopyFailure(new Error("execCommand copy returned false"));
        }
      } catch (fallbackErr) {
        onCopyFailure(fallbackErr);
      }
    }
  });

  // Generate Share Card
  generateShareCard(trip, link, (dataUrl) => {
    const previewContainer = document.getElementById("share-card-preview-container");
    if (previewContainer) {
      previewContainer.innerHTML = `
        <img src="${dataUrl}" alt="Share Card" style="width: 100%; height: auto; display: block; border-radius: inherit;">
      `;
    }
    const downloadBtn = document.getElementById("btn-download-share-card");
    if (downloadBtn) {
      downloadBtn.disabled = false;
      
      // Clean up previous listeners if any
      const newBtn = downloadBtn.cloneNode(true);
      downloadBtn.parentNode.replaceChild(newBtn, downloadBtn);
      
      newBtn.addEventListener("click", () => {
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = `${trip.name || (isAr ? 'جدول_رحلتي' : 'my_itinerary')}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        state.notify("تم تحميل الصورة بنجاح", "Image downloaded successfully", "success");
      });
    }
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



// --- HTML5 Canvas Share Card Generator ---
function generateShareCard(trip, link, callback) {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 850;
  const ctx = canvas.getContext("2d");

  // 1. Draw background gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#2563EB");    // Vibrant Blue
  gradient.addColorStop(0.5, "#7C3AED");  // Purple
  gradient.addColorStop(1, "#EC4899");    // Pink
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 2. Draw card overlay glassmorphic frame
  ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(30, 30, canvas.width - 60, canvas.height - 60, 20);
  } else {
    ctx.rect(30, 30, canvas.width - 60, canvas.height - 60);
  }
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 3. Draw App Logo (Map and Pin)
  ctx.save();
  ctx.translate(canvas.width / 2 - 22, 60);
  
  // Draw map paths
  ctx.strokeStyle = "#7C3AED";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(15, 0);
  ctx.lineTo(30, 10);
  ctx.lineTo(45, 0);
  ctx.lineTo(45, 35);
  ctx.lineTo(30, 45);
  ctx.lineTo(15, 35);
  ctx.lineTo(0, 45);
  ctx.closePath();
  ctx.stroke();
  
  // Draw route
  ctx.strokeStyle = "#F59E0B";
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(8, 28);
  ctx.quadraticCurveTo(22, 18, 38, 12);
  ctx.stroke();
  ctx.restore();

  // 4. Draw Brand Title
  const isAr = state.lang === "ar";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  
  ctx.font = `800 24px Cairo, Outfit, sans-serif`;
  ctx.fillText(isAr ? "جدول" : "Jadwal", canvas.width / 2, 140);
  
  // Subtitle under logo removed

  // Divider
  ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  ctx.beginPath();
  ctx.moveTo(80, 185);
  ctx.lineTo(canvas.width - 80, 185);
  ctx.stroke();

  // 5. Draw Plan Info
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 30px Cairo, Outfit, sans-serif`;
  const planName = trip.name || (isAr ? "خطة رحلتي السياحية" : "My Tourist Itinerary");
  ctx.fillText(planName, canvas.width / 2, 235);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = `600 18px Cairo, Outfit, sans-serif`;
  const cityLabel = isAr ? `الوجهة: ${trip.cityName.ar}` : `Destination: ${trip.cityName.en}`;
  ctx.fillText(cityLabel, canvas.width / 2, 275);

  const dateLabel = isAr 
    ? `التاريخ: ${trip.startDate || new Date().toLocaleDateString('ar-SA')}` 
    : `Date: ${trip.startDate || new Date().toLocaleDateString('en-US')}`;
  ctx.font = `500 15px Cairo, Outfit, sans-serif`;
  ctx.fillStyle = "#a0aec0";
  ctx.fillText(dateLabel, canvas.width / 2, 310);

  // 6. Draw Highlighted Places (Top 3 places)
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 19px Cairo, Outfit, sans-serif`;
  ctx.fillText(isAr ? "أبرز المعالم والوجهات" : "Highlight Attractions", canvas.width / 2, 365);

  const highlights = [];
  trip.days.forEach(day => {
    if (day.morning && highlights.length < 3) highlights.push(day.morning);
    if (day.afternoon && highlights.length < 3) highlights.push(day.afternoon);
    if (day.evening && highlights.length < 3) highlights.push(day.evening);
  });

  highlights.forEach((place, index) => {
    const yPos = 415 + index * 70;
    
    // Draw place container background
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(70, yPos - 30, canvas.width - 140, 55, 12);
    } else {
      ctx.rect(70, yPos - 30, canvas.width - 140, 55);
    }
    ctx.fill();

    // Draw index badge
    ctx.fillStyle = "#10B981";
    ctx.beginPath();
    ctx.arc(isAr ? canvas.width - 105 : 105, yPos - 2, 14, 0, 2 * Math.PI);
    ctx.fill();
    
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold 13px Cairo, Outfit, sans-serif`;
    ctx.fillText(index + 1, isAr ? canvas.width - 105 : 105, yPos + 3);

    // Draw place name
    ctx.textAlign = isAr ? "right" : "left";
    ctx.font = `bold 16px Cairo, Outfit, sans-serif`;
    const placeName = isAr ? place.name.ar : place.name.en;
    if (isAr) {
      ctx.fillText(placeName, canvas.width - 135, yPos + 3);
    } else {
      ctx.fillText(placeName, 135, yPos + 3);
    }
  });

  // 7. Load and Draw QR Code
  ctx.textAlign = "center";
  const qrSize = 130;
  const qrX = canvas.width / 2 - qrSize / 2;
  const qrY = 620;

  const drawQRPlaceholder = () => {
    ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(qrX, qrY, qrSize, qrSize, 10);
    } else {
      ctx.rect(qrX, qrY, qrSize, qrSize);
    }
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold 12px Cairo, Outfit, sans-serif`;
    ctx.fillText("[QR Code]", canvas.width / 2, qrY + qrSize / 2);
    
    ctx.fillStyle = "#e2e8f0";
    ctx.font = `600 13px Cairo, Outfit, sans-serif`;
    ctx.fillText(
      isAr ? "امسح الرمز المربع لاستعراض كامل الخطة وتفاصيلها" : "Scan QR code to view full plan & details",
      canvas.width / 2,
      qrY + qrSize + 30
    );
    
    callback(canvas.toDataURL("image/png"));
  };

  const qrImg = new Image();
  qrImg.crossOrigin = "anonymous";
  qrImg.onload = () => {
    try {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20, 10);
      } else {
        ctx.rect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
      }
      ctx.fill();
      
      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = `600 13px Cairo, Outfit, sans-serif`;
      ctx.fillText(
        isAr ? "امسح الرمز المربع لاستعراض كامل الخطة وتفاصيلها" : "Scan QR code to view full plan & details",
        canvas.width / 2,
        qrY + qrSize + 30
      );

      callback(canvas.toDataURL("image/png"));
    } catch (e) {
      console.error("CORS issue drawing QR code on canvas, using fallback placeholder", e);
      drawQRPlaceholder();
    }
  };
  qrImg.onerror = () => {
    drawQRPlaceholder();
  };
  
  qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(link)}`;
}
