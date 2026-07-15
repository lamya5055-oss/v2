// js/state.js

import { CITIES, PLACES, EVENTS } from './db.js';

// Escape a value for safe interpolation into HTML (prevents XSS from
// user-controlled data rendered via innerHTML across the app).
export function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Default mock database state to seed localStorage if empty
const DEFAULT_USERS = [
  { id: "u1", email: "admin@jadwal.sa", mobile: "+966500000001", password: "admin123", name: "مدير المنصة", role: "admin", status: "active" },
  { id: "u2", email: "editor@jadwal.sa", mobile: "+966500000002", password: "editor123", name: "محرر المحتوى", role: "editor", status: "active" },
  { id: "u3", email: "moderator@jadwal.sa", mobile: "+966500000003", password: "moderator123", name: "مراقب النظام", role: "moderator", status: "active" },
  { id: "u4", email: "user@jadwal.sa", mobile: "+966509999999", password: "user123", name: "سارة الفهد", role: "user", status: "active" }
];

const TRANSLATIONS = {
  ar: {
    // Navbar
    logo: "جدول",
    logoSub: "",
    navSearchPlaceholder: "ابحث عن مدينة، معلم...",
    newsletterTitle: "النشرة البريدية",
    newsletterDesc: "اشترك للحصول على آخر الفعاليات والوجهات والخصومات الحصرية.",
    newsletterBtn: "اشترك الآن",
    newsletterSuccess: "شكراً لاشتراكك في نشرتنا البريدية!",
    navHome: "الرئيسية",
    navExplore: "استكشف",
    navPlanner: "مخطط الرحلات",
    navProfile: "الملف الشخصي",
    navAdmin: "لوحة التحكم",
    navLogin: "تسجيل الدخول",
    navLogout: "تسجيل الخروج",

    // Authentication Modal
    authTitle: "مرحباً بك في جدول",
    authSubtitle: "سجل الدخول لتخصيص رحلتك، وحفظ مفضلتك، وجدول أوقاتك",
    emailPlaceholder: "البريد الإلكتروني",
    phonePlaceholder: "رقم الجوال (+966xxxxxxxxx)",
    passwordPlaceholder: "كلمة المرور",
    loginBtn: "دخول",
    signupBtn: "إنشاء حساب جديد",
    googleLoginBtn: "تسجيل الدخول بواسطة Google",
    switchToSignup: "ليس لديك حساب؟ سجل الآن",
    switchToLogin: "لديك حساب بالفعل؟ سجل دخولك",
    fullNamePlaceholder: "الاسم الكامل",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    loginRequired: "يرجى تسجيل الدخول أولاً لإجراء هذه العملية",

    // Home View
    heroTitle: "اكتشف السعودية",
    heroSubtitle: "خطط لرحلتك القادمة بمساعد الذكاء الاصطناعي الذكي، واستكشف أفضل الوجهات السياحية والفعاليات الحالية.",
    startPlanning: "ابدأ التخطيط الآن",
    exploreCities: "استكشف وجهاتنا",
    popularAttractions: "أشهر الوجهات والمعالم",
    upcomingEvents: "الفعاليات الحالية والقادمة",
    viewAll: "عرض الكل",
    searchHeroPlaceholder: "ابحث عن مدينة، معلم، أو مطعم...",
    vibrantTag: "",

    // Explorer / Cities View
    explorerTitle: "استكشف الوجهات السياحية",
    explorerSubtitle: "تصفح المدن والوجهات الأكثر جاذبية في المملكة وتعرف على معالمها.",
    allRegions: "كل المناطق",
    searchLabel: "البحث عن معالم وأنشطة",
    filterCategory: "التصنيف",
    filterBudget: "الميزانية",
    filterRating: "التقييم",
    budgetAll: "كل الميزانيات",
    budgetFree: "مجاني / منخفض",
    budgetMedium: "متوسط",
    budgetHigh: "مرتفع",
    budgetLuxury: "فاخر جداً",
    ratingAll: "كل التقييمات",
    rating45: "4.5 نجمة فما فوق",
    rating48: "4.8 نجمة فما فوق",
    noResults: "لم يتم العثور على نتائج تطابق معايير البحث.",
    attractionsTab: "المعالم السياحية",
    eventsTab: "الفعاليات الحالية",

    // Place / Event Details
    backButton: "العودة للخلف",
    address: "العنوان",
    openingHours: "أوقات العمل",
    price: "الأسعار والتذاكر",
    ratingLabel: "التقييم من خرائط جوجل",
    nearbyAttractions: "معالم قريبة ونقاط اهتمام",
    km: "كم",
    startNavigation: "بدء الملاحة والاتجاهات",
    viewOnMaps: "عرض على خرائط Google",
    reviewsTitle: "آراء الزوار والمراجعات",
    writeReviewPlaceholder: "اكتب تقييمك وملاحظاتك هنا...",
    submitReview: "إرسال التقييم",
    noReviewsYet: "لا توجد مراجعات بعد. كن أول من يضيف تقييماً!",
    reviewSuccess: "شكراً لك! تم نشر مراجعتك بنجاح.",

    // AI Planner
    plannerTitle: "مخطط الرحلات",
    plannerIntro: "أجب عن بضعة أسئلة بسيطة، ودع ذكاءنا الاصطناعي يولد لك جدولاً سياحياً مخصصاً بالكامل لرحلتك القادمة.",
    questionCity: "اختر المدينة",
    questionTripType: "هل الرحلة سياحة داخل مدينتك الحالية أم سفر؟",
    tripTypeLocal: "سياحة محلية (داخل مدينتي)",
    tripTypeTravel: "سفر وسياحة خارجية",
    questionBudget: "ما هي فئة الميزانية المحددة للرحلة؟",
    questionTravelers: "كم عدد الأشخاص المشاركين في الرحلة؟",
    questionDays: "كم عدد أيام الرحلة؟",
    questionStartDate: "ما هو تاريخ بدء الرحلة؟",
    questionStartTime: "ما هو وقت البدء اليومي المفضل للأنشطة؟",
    questionEndTime: "ما هو وقت الانتهاء اليومي المفضل للأنشطة؟",
    questionInterests: "ما هي اهتماماتك المفضلة؟ (اختر ما تشاء)",
    questionActivityLevel: "ما هو مستوى النشاط البدني المفضل؟",
    activityLow: "مريح (مشاهدة واسترخاء)",
    activityMedium: "نشط (مشي وتسوق متوسط)",
    activityHigh: "حيوي ومغامر (هايكنج وتنقل مستمر)",
    questionFavorites: "هل ترغب بالاستفادة من الأماكن الموجودة في قائمة المفضلة؟",
    favOnly: "الاعتماد الكامل على المفضلة",
    favMerge: "الدمج بين المفضلة والاقتراحات الجديدة",
    favIgnore: "تجاهل المفضلة والاعتماد على ذكاء المنصة",
    generatePlanBtn: "توليد الجدول السياحي الذكي",
    generating: "جاري توليد جدولك الذكي... الرجاء الانتظار",
    recreateBtn: "إعادة توليد الجدول بالكامل",
    saveItineraryBtn: "حفظ خطة الرحلة في حسابي",
    itineraryReady: "جدولك السياحي جاهز ومخصص لك!",
    day: "اليوم",
    slotMorning: "الفترة الصباحية (9:00 ص - 12:00 م)",
    slotAfternoon: "الفترة بعد الظهر (1:00 م - 5:00 م)",
    slotEvening: "الفترة المسائية (6:00 م - 11:00 م)",
    deleteActivity: "حذف النشاط",
    swapActivity: "استبدال النشاط",
    regenerateDay: "تعديل هذا اليوم فقط",
    dragAndDropTip: "تلميح: يمكنك سحب الأنشطة وإفلاتها لإعادة ترتيب الأوقات المفضلة لك.",
    feedbackRecorded: "تم تسجيل تفضيلك ليتعلم منها الذكاء الاصطناعي.",

    // Profile View
    profileTitle: "الملف الشخصي والرحلات",
    tabMyTrips: "رحلاتي وجداولي",
    tabMyFavorites: "قائمة المفضلة",
    tabSettings: "الإعدادات العامة",
    noSavedTrips: "لم تقم بحفظ أي جداول رحلات بعد. جرب مخطط الذكاء الاصطناعي!",
    noFavorites: "قائمة المفضلة فارغة. تصفح المعالم وأضف ما يعجبك.",
    themeLabel: "مظهر التطبيق",
    langLabel: "لغة التطبيق",
    languageName: "العربية (تغيير للإنجليزية)",
    themeLight: "الوضع الفاتح المشرق",
    themeDark: "الوضع الداكن الفخم",
    accountDetails: "بيانات الحساب والملف الشخصي",
    userRole: "الصلاحية في المنصة",
    notificationSettings: "إعدادات الإشعارات السياحية",
    notifyOnEvents: "إرسال تنبيهات الفعاليات الموسمية الجديدة",
    notifyOnAiUpdates: "تنبيهات عند تحسن خوارزمية توصيات الذكاء الاصطناعي",

    // Admin Dashboard
    adminTitle: "لوحة التحكم الإدارية (جدول)",
    adminSubtitle: "إدارة المستخدمين، الصلاحيات، محتوى المدن والمعالم، ومراقبة أداء الذكاء الاصطناعي والإحصائيات.",
    adminTabStats: "الإحصائيات والتحليلات",
    adminTabUsers: "المستخدمين والصلاحيات",
    adminTabContent: "إدارة المحتوى المعالم",
    adminTabLogs: "سجلات النظام والتحذيرات",
    
    statUsersCount: "إجمالي المستخدمين",
    statTripsCreated: "الجداول المنشأة بـ AI",
    statAvgRating: "معدل الرضا عن الجداول",
    statLoginsCount: "زيارات الموقع اليومية",
    topAttractionsChart: "الوجهات الأكثر تفضيلاً للمستخدمين",
    visitsTrendChart: "معدل توليد الجداول الأسبوعي",

    colName: "الاسم",
    colEmail: "البريد الإلكتروني",
    colRole: "الدور والصلاحية",
    colStatus: "الحالة",
    colActions: "العمليات",
    statusActive: "نشط",
    statusBlocked: "محظور",
    roleAdmin: "مدير كامل",
    roleEditor: "محرر محتوى",
    roleModerator: "مشرف مراقب",
    roleUser: "عضو سياحي",
    btnBlock: "حظر",
    btnUnblock: "تفعيل",
    btnChangeRole: "تعديل الصلاحية",
    
    contentAddPlace: "إضافة معلم سياحي جديد",
    formPlaceNameAr: "اسم المعلم (بالعربية)",
    formPlaceNameEn: "اسم المعلم (بالإنجليزية)",
    formPlaceDescAr: "الوصف (بالعربية)",
    formPlaceDescEn: "الوصف (بالإنجليزية)",
    formPlaceCity: "المدينة",
    formPlaceCategory: "التصنيف",
    formPlaceHoursAr: "ساعات العمل (عربي)",
    formPlaceHoursEn: "ساعات العمل (إنجليزي)",
    formPlacePriceTextAr: "تفاصيل السعر (عربي)",
    formPlacePriceTextEn: "تفاصيل السعر (إنجليزي)",
    formPlaceGoogleUrl: "رابط خرائط جوجل",
    formPlaceImage: "رابط الصورة",
    formSubmit: "حفظ البيانات",
    formDeleteConfirm: "هل أنت متأكد من حذف هذا المعلم؟",

    auditTime: "الوقت والتاريخ",
    auditUser: "المستخدم",
    auditAction: "الإجراء المتخذ",
    auditDetails: "التفاصيل الجانبية",

    // Notifications toast alerts
    toastLoggedOut: "تم تسجيل الخروج بنجاح. نراك قريباً!",
    toastLoggedIn: "أهلاً بك مجدداً في منصة جدول!",
    toastSignedUp: "تم إنشاء حسابك بنجاح وسجلت دخولك!",
    toastFavAdded: "تمت إضافة المعلم إلى قائمتك المفضلة.",
    toastFavRemoved: "تمت إزالة المعلم من المفضلة.",
    toastTripSaved: "تم حفظ جدول رحلتك بنجاح في ملفك الشخصي.",
    toastTripDeleted: "تم حذف الجدول بنجاح.",
    toastRoleUpdated: "تم تحديث دور المستخدم بنجاح.",
    toastUserStatusUpdated: "تم تحديث حالة المستخدم بنجاح.",
    toastContentAdded: "تم إضافة المعلم السياحي بنجاح وقابل للعرض الفوري.",
    toastReviewAdded: "تم نشر تقييمك بنجاح، شكراً لمشاركتك."
  },
  en: {
    // Navbar
    logo: "Jadwal",
    logoSub: "",
    navSearchPlaceholder: "Search cities, landmarks, cafes...",
    newsletterTitle: "Newsletter",
    newsletterDesc: "Subscribe to receive the latest updates, peak events, and exclusive travel guides.",
    newsletterBtn: "Subscribe",
    newsletterSuccess: "Thank you for subscribing to our newsletter!",
    navHome: "Home",
    navExplore: "Explore",
    navPlanner: "Itinerary",
    navProfile: "My Profile",
    navAdmin: "Dashboard",
    navLogin: "Login",
    navLogout: "Logout",

    // Authentication Modal
    authTitle: "Welcome to Jadwal",
    authSubtitle: "Log in to personalize your schedules, save favorites, and manage trips",
    emailPlaceholder: "Email Address",
    phonePlaceholder: "Mobile Number (+966xxxxxxxxx)",
    passwordPlaceholder: "Password",
    loginBtn: "Log In",
    signupBtn: "Create New Account",
    googleLoginBtn: "Log In with Google",
    switchToSignup: "Don't have an account? Sign up now",
    switchToLogin: "Already have an account? Log in",
    fullNamePlaceholder: "Full Name",
    invalidCredentials: "The email address or password you entered is incorrect",
    loginRequired: "Please log in first to perform this action",

    // Home View
    heroTitle: "Discover Saudi",
    heroSubtitle: "Plan your next journey with our advanced AI assistant, exploring peak attractions and seasonal events.",
    startPlanning: "Start AI Planning",
    exploreCities: "Explore Destinations",
    popularAttractions: "Iconic Attractions & Landmarks",
    upcomingEvents: "Current & Upcoming Events",
    viewAll: "View All",
    searchHeroPlaceholder: "Search cities, landmarks, restaurants...",
    vibrantTag: "",

    // Explorer / Cities View
    explorerTitle: "Explore Saudi Destinations",
    explorerSubtitle: "Browse the most beautiful cities, filter attractions, and view current festivals.",
    allRegions: "All Regions",
    searchLabel: "Search landmarks & events",
    filterCategory: "Category",
    filterBudget: "Budget",
    filterRating: "Rating",
    budgetAll: "All Budgets",
    budgetFree: "Free / Low",
    budgetMedium: "Moderate",
    budgetHigh: "High",
    budgetLuxury: "Luxury",
    ratingAll: "All Ratings",
    rating45: "4.5 Stars & above",
    rating48: "4.8 Stars & above",
    noResults: "No locations found matching your search parameters.",
    attractionsTab: "Attractions",
    eventsTab: "Active Events",

    // Place / Event Details
    backButton: "Go Back",
    address: "Address",
    openingHours: "Opening Hours",
    price: "Prices & Tickets",
    ratingLabel: "Google Maps Rating",
    nearbyAttractions: "Nearby Attractions & Points of Interest",
    km: "km",
    startNavigation: "Start GPS Navigation",
    viewOnMaps: "View on Google Maps",
    reviewsTitle: "Visitor Reviews",
    writeReviewPlaceholder: "Write your rating and comments here...",
    submitReview: "Submit Review",
    noReviewsYet: "No reviews yet. Be the first to leave feedback!",
    reviewSuccess: "Thank you! Your review has been posted successfully.",

    // AI Planner
    plannerTitle: "Travel Planner",
    plannerIntro: "Answer a few quick questions, and let our custom AI generate a highly detailed, personalized travel plan.",
    questionCity: "Select City",
    questionTripType: "Is this trip within your home city or travel?",
    tripTypeLocal: "Local Tourism (Inside home city)",
    tripTypeTravel: "Travel / Exploration",
    questionBudget: "What is your budget tier?",
    questionTravelers: "How many travelers are participating?",
    questionDays: "How many days is the trip?",
    questionStartDate: "What is the trip start date?",
    questionStartTime: "Preferred daily activity start time?",
    questionEndTime: "Preferred daily activity end time?",
    questionInterests: "Select your interests (Choose multiple)",
    questionActivityLevel: "Preferred physical activity level?",
    activityLow: "Relaxed (Leisure sightseeing)",
    activityMedium: "Active (Moderate walking & shopping)",
    activityHigh: "Vibrant & Adventurous (Hiking & full schedules)",
    questionFavorites: "Would you like to include places from your Favorites list?",
    favOnly: "Rely strictly on Favorites",
    favMerge: "Blend Favorites with new AI suggestions",
    favIgnore: "Ignore Favorites (Pure discovery mode)",
    generatePlanBtn: "Generate Custom Itinerary",
    generating: "Generating your smart schedule... Please wait",
    recreateBtn: "Re-generate Whole Schedule",
    saveItineraryBtn: "Save Itinerary to Profile",
    itineraryReady: "Your smart itinerary is ready!",
    day: "Day",
    slotMorning: "Morning Session (9:00 AM - 12:00 PM)",
    slotAfternoon: "Afternoon Session (1:00 PM - 5:00 PM)",
    slotEvening: "Evening Session (6:00 PM - 11:00 PM)",
    deleteActivity: "Remove Event",
    swapActivity: "Replace Event",
    regenerateDay: "Modify this Day Only",
    dragAndDropTip: "Tip: Drag and drop cards to reorder activities and match your timing preferences.",
    feedbackRecorded: "Preferences recorded. The AI is learning from your choices.",

    // Profile View
    profileTitle: "My Profile & Plans",
    tabMyTrips: "Saved Itineraries",
    tabMyFavorites: "My Favorites",
    tabSettings: "Settings",
    noSavedTrips: "No saved itineraries yet. Try the AI Planner now!",
    noFavorites: "Your favorites list is empty. Explore places to add them here.",
    themeLabel: "Application Theme",
    langLabel: "Language",
    languageName: "English (Change to Arabic)",
    themeLight: "Bright Light Mode",
    themeDark: "Luxury Dark Mode",
    accountDetails: "Account Details & Profile",
    userRole: "Account Role",
    notificationSettings: "Tourism Notification Settings",
    notifyOnEvents: "Notify me about new seasonal events",
    notifyOnAiUpdates: "Notify me when the AI recommendation engine updates",

    // Admin Dashboard
    adminTitle: "Jadwal Admin Control Panel",
    adminSubtitle: "Manage users, customize roles/permissions, update attractions, and track AI performance.",
    adminTabStats: "Analytics & Trends",
    adminTabUsers: "Users & Roles",
    adminTabContent: "Content Management",
    adminTabLogs: "Audit & System Logs",
    
    statUsersCount: "Total Users",
    statTripsCreated: "AI Itineraries Built",
    statAvgRating: "AI Plan Satisfaction",
    statLoginsCount: "Daily Active Sessions",
    topAttractionsChart: "Most Favorited Destinations",
    visitsTrendChart: "Weekly AI Itineraries Generated",

    colName: "Name",
    colEmail: "Email",
    colRole: "Role & Permission",
    colStatus: "Status",
    colActions: "Actions",
    statusActive: "Active",
    statusBlocked: "Blocked",
    roleAdmin: "Full Administrator",
    roleEditor: "Content Editor",
    roleModerator: "System Moderator",
    roleUser: "Tourist Member",
    btnBlock: "Block",
    btnUnblock: "Activate",
    btnChangeRole: "Modify Role",
    
    contentAddPlace: "Add New Tourist Attraction",
    formPlaceNameAr: "Name (Arabic)",
    formPlaceNameEn: "Name (English)",
    formPlaceDescAr: "Description (Arabic)",
    formPlaceDescEn: "Description (English)",
    formPlaceCity: "City",
    formPlaceCategory: "Category",
    formPlaceHoursAr: "Opening Hours (Arabic)",
    formPlaceHoursEn: "Opening Hours (English)",
    formPlacePriceTextAr: "Pricing Details (Arabic)",
    formPlacePriceTextEn: "Pricing Details (English)",
    formPlaceGoogleUrl: "Google Maps URL",
    formPlaceImage: "Image Link",
    formSubmit: "Save Attraction",
    formDeleteConfirm: "Are you sure you want to delete this attraction?",

    auditTime: "Time & Date",
    auditUser: "User",
    auditAction: "Action",
    auditDetails: "Details",

    // Notifications toast alerts
    toastLoggedOut: "Logged out successfully. See you soon!",
    toastLoggedIn: "Welcome back to Jadwal!",
    toastSignedUp: "Account created successfully. You are now logged in!",
    toastFavAdded: "Added to your favorites list.",
    toastFavRemoved: "Removed from your favorites list.",
    toastTripSaved: "Itinerary saved successfully to your profile.",
    toastTripDeleted: "Itinerary deleted successfully.",
    toastRoleUpdated: "User role updated successfully.",
    toastUserStatusUpdated: "User status updated successfully.",
    toastContentAdded: "New attraction added successfully and is live.",
    toastReviewAdded: "Your review has been posted successfully. Thanks!"
  }
};

class StateManager {
  constructor() {
    this.listeners = [];
    this.initDatabase();
    
    this.lang = localStorage.getItem("jadwal_lang") || "ar";
    this.theme = localStorage.getItem("jadwal_theme") || "light";
    this.activeUser = JSON.parse(localStorage.getItem("jadwal_session")) || null;
  }

  initDatabase() {
    if (!localStorage.getItem("jadwal_users")) {
      const hashedDefaultUsers = DEFAULT_USERS.map(u => {
        const hashedPassword = (typeof dcodeIO !== 'undefined' && dcodeIO.bcrypt)
          ? dcodeIO.bcrypt.hashSync(u.password, 10)
          : u.password;
        return { ...u, password: hashedPassword };
      });
      localStorage.setItem("jadwal_users", JSON.stringify(hashedDefaultUsers));
    } else {
      // In case they exist in localStorage but passwords are not hashed yet, migrate them
      try {
        const users = JSON.parse(localStorage.getItem("jadwal_users")) || [];
        let updated = false;
        users.forEach(u => {
          if (u.password && !u.password.startsWith('$2') && typeof dcodeIO !== 'undefined' && dcodeIO.bcrypt) {
            u.password = dcodeIO.bcrypt.hashSync(u.password, 10);
            updated = true;
          }
        });
        if (updated) {
          localStorage.setItem("jadwal_users", JSON.stringify(users));
        }
      } catch (e) {
        console.error("Error migrating passwords to bcrypt:", e);
      }
    }
    if (!localStorage.getItem("jadwal_favorites")) {
      localStorage.setItem("jadwal_favorites", JSON.stringify([]));
    }
    if (!localStorage.getItem("jadwal_trips")) {
      localStorage.setItem("jadwal_trips", JSON.stringify([]));
    }
    if (!localStorage.getItem("jadwal_logs")) {
      localStorage.setItem("jadwal_logs", JSON.stringify([
        { time: new Date().toISOString(), user: "System", action: "Database Initialized", details: "Default user accounts and logs setup completed." }
      ]));
    }
    if (!localStorage.getItem("jadwal_invitations")) {
      localStorage.setItem("jadwal_invitations", JSON.stringify([]));
    }
    if (!localStorage.getItem("jadwal_search_history")) {
      localStorage.setItem("jadwal_search_history", JSON.stringify([]));
    }
    if (!localStorage.getItem("jadwal_ai_profile")) {
      localStorage.setItem("jadwal_ai_profile", JSON.stringify({
        interests: {},
        deletedPlaceIds: [],
        viewedIds: []
      }));
    }
    if (!localStorage.getItem("jadwal_custom_places")) {
      localStorage.setItem("jadwal_custom_places", JSON.stringify([]));
    }
  }

  // Get combined static + dynamic places
  getPlaces() {
    const customPlaces = JSON.parse(localStorage.getItem("jadwal_custom_places")) || [];
    return [...PLACES, ...customPlaces];
  }

  addCustomPlace(place) {
    const customPlaces = JSON.parse(localStorage.getItem("jadwal_custom_places")) || [];
    customPlaces.push(place);
    localStorage.setItem("jadwal_custom_places", JSON.stringify(customPlaces));
    this.addLog("admin", "Added Attraction", `${place.name.en} / ${place.name.ar}`);
    this.notify("تمت إضافة المعلم بنجاح", "Attraction added successfully", "success");
    this.notifyListeners();
  }

  deletePlace(placeId) {
    const customPlaces = JSON.parse(localStorage.getItem("jadwal_custom_places")) || [];
    const filtered = customPlaces.filter(p => p.id !== placeId);
    localStorage.setItem("jadwal_custom_places", JSON.stringify(filtered));
    this.addLog("admin", "Deleted Attraction", `ID: ${placeId}`);
    this.notify("تم حذف المعلم بنجاح", "Attraction deleted successfully", "success");
    this.notifyListeners();
  }

  // Localization translator
  t(key) {
    return TRANSLATIONS[this.lang][key] || key;
  }

  setLanguage(newLang) {
    this.lang = newLang;
    localStorage.setItem("jadwal_lang", newLang);
    this.notifyListeners();
  }

  setTheme(newTheme) {
    this.theme = newTheme;
    localStorage.setItem("jadwal_theme", newTheme);
    this.notifyListeners();
  }

  // Users Auth Methods
  login(emailOrPhone, password) {
    const emailKey = emailOrPhone.trim().toLowerCase();
    
    // Check brute-force rate limit
    let failedAttempts = JSON.parse(localStorage.getItem("jadwal_failed_attempts")) || {};
    const record = failedAttempts[emailKey];
    if (record && record.lockUntil && record.lockUntil > Date.now()) {
      const remainingSecs = Math.ceil((record.lockUntil - Date.now()) / 1000);
      const msgAr = `تم حظر محاولات الدخول مؤقتاً. يرجى المحاولة بعد ${remainingSecs} ثانية.`;
      const msgEn = `Too many failed attempts. Please try again in ${remainingSecs} seconds.`;
      this.notify(msgAr, msgEn, "error");
      return { success: false, errorField: "email", messageAr: msgAr, messageEn: msgEn };
    }

    const users = JSON.parse(localStorage.getItem("jadwal_users")) || [];
    const user = users.find(u => u.email.trim().toLowerCase() === emailKey || u.mobile.trim() === emailOrPhone.trim());
    
    if (!user) {
      const msgAr = "هذا البريد الإلكتروني غير مسجل.";
      const msgEn = "This email is not registered.";
      this.notify(msgAr, msgEn, "error");
      
      // Track failed attempt
      this.registerFailedAttempt(emailKey);
      
      return { success: false, errorField: "email", messageAr: msgAr, messageEn: msgEn };
    }

    // Verify Password using bcrypt
    const isPasswordCorrect = (typeof dcodeIO !== 'undefined' && dcodeIO.bcrypt)
      ? (user.password.startsWith('$2') ? dcodeIO.bcrypt.compareSync(password, user.password) : user.password === password)
      : user.password === password;

    if (!isPasswordCorrect) {
      const msgAr = "كلمة المرور غير صحيحة.";
      const msgEn = "Incorrect password.";
      this.notify(msgAr, msgEn, "error");
      
      // Track failed attempt
      this.registerFailedAttempt(emailKey);
      
      return { success: false, errorField: "password", messageAr: msgAr, messageEn: msgEn };
    }
    
    if (user.status === "blocked") {
      const msgAr = "هذا الحساب محظور حالياً.";
      const msgEn = "This account is currently blocked.";
      this.notify(msgAr, msgEn, "error");
      return { success: false, errorField: "email", messageAr: msgAr, messageEn: msgEn };
    }

    if (user.status === "disabled" || user.status === "inactive") {
      const msgAr = "هذا الحساب غير نشط أو معطل.";
      const msgEn = "This account is inactive or disabled.";
      this.notify(msgAr, msgEn, "error");
      return { success: false, errorField: "email", messageAr: msgAr, messageEn: msgEn };
    }

    // Success: Reset rate limit
    if (failedAttempts[emailKey]) {
      delete failedAttempts[emailKey];
      localStorage.setItem("jadwal_failed_attempts", JSON.stringify(failedAttempts));
    }

    this.activeUser = user;
    localStorage.setItem("jadwal_session", JSON.stringify(user));
    this.addLog(user.email, "User Login", "Successful authentication session");
    this.notify(this.t("toastLoggedIn"), this.t("toastLoggedIn"), "success");
    this.notifyListeners();
    return { success: true };
  }

  registerFailedAttempt(emailKey) {
    let failedAttempts = JSON.parse(localStorage.getItem("jadwal_failed_attempts")) || {};
    const record = failedAttempts[emailKey] || { count: 0, lockUntil: 0 };
    record.count += 1;
    if (record.count >= 5) {
      record.lockUntil = Date.now() + 60 * 1000; // 60 seconds lock
    }
    failedAttempts[emailKey] = record;
    localStorage.setItem("jadwal_failed_attempts", JSON.stringify(failedAttempts));
  }

  signup(name, email, phone, password) {
    const emailKey = email.trim().toLowerCase();
    const users = JSON.parse(localStorage.getItem("jadwal_users")) || [];
    
    // Check if email already exists
    if (users.find(u => u.email.trim().toLowerCase() === emailKey)) {
      const msgAr = "يوجد حساب مسجل بهذا البريد الإلكتروني.";
      const msgEn = "There is an account registered with this email.";
      this.notify(msgAr, msgEn, "error");
      return { success: false, errorField: "email", messageAr: msgAr, messageEn: msgEn };
    }

    // Check if mobile already exists
    if (users.find(u => u.mobile.trim() === phone.trim())) {
      const msgAr = "رقم الجوال مسجل مسبقاً.";
      const msgEn = "This mobile number is already registered.";
      this.notify(msgAr, msgEn, "error");
      return { success: false, errorField: "phone", messageAr: msgAr, messageEn: msgEn };
    }

    // Hash the password with bcrypt
    const hashedPassword = (typeof dcodeIO !== 'undefined' && dcodeIO.bcrypt)
      ? dcodeIO.bcrypt.hashSync(password, 10)
      : password;

    const newUser = {
      id: "u_" + Date.now(),
      email: email.trim(),
      mobile: phone.trim(),
      password: hashedPassword,
      name: name.trim(),
      role: "user",
      status: "active"
    };

    users.push(newUser);
    localStorage.setItem("jadwal_users", JSON.stringify(users));
    
    this.activeUser = newUser;
    localStorage.setItem("jadwal_session", JSON.stringify(newUser));
    this.addLog(email.trim(), "Account Registration", "New account created");
    this.notify(this.t("toastSignedUp"), this.t("toastSignedUp"), "success");
    this.notifyListeners();
    return { success: true };
  }

  logout() {
    if (this.activeUser) {
      this.addLog(this.activeUser.email, "User Logout", "Authentication session closed");
    }
    this.activeUser = null;
    localStorage.removeItem("jadwal_session");
    this.notify(this.t("toastLoggedOut"), this.t("toastLoggedOut"), "success");
    this.notifyListeners();
  }

  // Favorites Operations
  toggleFavorite(placeId) {
    if (!this.activeUser) {
      this.notify(this.t("loginRequired"), this.t("loginRequired"), "warning");
      this.showAuthModal();
      return false;
    }

    let favs = JSON.parse(localStorage.getItem("jadwal_favorites")) || [];
    const index = favs.indexOf(placeId);
    
    if (index === -1) {
      favs.push(placeId);
      this.addLog(this.activeUser.email, "Added Favorite", `Landmark: ${placeId}`);
      this.notify(this.t("toastFavAdded"), this.t("toastFavAdded"), "success");
    } else {
      favs.splice(index, 1);
      this.addLog(this.activeUser.email, "Removed Favorite", `Landmark: ${placeId}`);
      this.notify(this.t("toastFavRemoved"), this.t("toastFavRemoved"), "success");
    }

    localStorage.setItem("jadwal_favorites", JSON.stringify(favs));
    this.notifyListeners();
    return true;
  }

  isFavorite(placeId) {
    if (!this.activeUser) return false;
    const favs = JSON.parse(localStorage.getItem("jadwal_favorites")) || [];
    return favs.includes(placeId);
  }

  getFavorites() {
    const favs = JSON.parse(localStorage.getItem("jadwal_favorites")) || [];
    const places = this.getPlaces();
    return places.filter(p => favs.includes(p.id));
  }

  // Saved Itineraries Operations
  saveTrip(trip) {
    if (!this.activeUser) {
      this.notify(this.t("loginRequired"), this.t("loginRequired"), "warning");
      this.showAuthModal();
      return false;
    }

    let trips = JSON.parse(localStorage.getItem("jadwal_trips")) || [];
    trip.userId = this.activeUser.email; // bind to active user
    trip.savedAt = new Date().toISOString();
    
    // Check if replacing existing trip or adding new
    const existingIndex = trips.findIndex(t => t.id === trip.id);
    if (existingIndex > -1) {
      trips[existingIndex] = trip;
    } else {
      trips.push(trip);
    }

    localStorage.setItem("jadwal_trips", JSON.stringify(trips));
    this.addLog(this.activeUser.email, "Saved Itinerary", `City: ${trip.cityId}, Days: ${trip.daysCount}`);
    this.notify(this.t("toastTripSaved"), this.t("toastTripSaved"), "success");
    this.notifyListeners();
    return true;
  }

  getSavedTrips() {
    if (!this.activeUser) return [];
    const trips = JSON.parse(localStorage.getItem("jadwal_trips")) || [];
    return trips.filter(t => t.userId === this.activeUser.email);
  }

  deleteTrip(tripId) {
    let trips = JSON.parse(localStorage.getItem("jadwal_trips")) || [];
    const filtered = trips.filter(t => t.id !== tripId);
    localStorage.setItem("jadwal_trips", JSON.stringify(filtered));
    if (this.activeUser) {
      this.addLog(this.activeUser.email, "Deleted Itinerary", `ID: ${tripId}`);
    }
    this.notify(this.t("toastTripDeleted"), this.t("toastTripDeleted"), "success");
    this.notifyListeners();
  }

  // AI profile feedback logs (for learning weights)
  logAILearn(type, payload) {
    let aiProfile = JSON.parse(localStorage.getItem("jadwal_ai_profile")) || { interests: {}, deletedPlaceIds: [], viewedIds: [] };
    
    if (type === "delete_activity") {
      aiProfile.deletedPlaceIds.push(payload.placeId);
      // Downweight interest category of deleted place
      const place = this.getPlaces().find(p => p.id === payload.placeId);
      if (place) {
        aiProfile.interests[place.category] = (aiProfile.interests[place.category] || 0) - 1.5;
      }
    } else if (type === "click_landmark") {
      if (!aiProfile.viewedIds.includes(payload.placeId)) {
        aiProfile.viewedIds.push(payload.placeId);
        const place = this.getPlaces().find(p => p.id === payload.placeId);
        if (place) {
          aiProfile.interests[place.category] = (aiProfile.interests[place.category] || 0) + 0.5;
        }
      }
    } else if (type === "search_landmark") {
      // Upweight based on search terms
      const query = payload.query.toLowerCase();
      if (query.includes("تراث") || query.includes("تاريخ") || query.includes("heritage") || query.includes("history")) {
        aiProfile.interests["heritage"] = (aiProfile.interests["heritage"] || 0) + 1.0;
      }
      if (query.includes("طبيعة") || query.includes("مغامرة") || query.includes("nature") || query.includes("adventure")) {
        aiProfile.interests["nature"] = (aiProfile.interests["nature"] || 0) + 1.0;
      }
      if (query.includes("اكل") || query.includes("مطعم") || query.includes("قهوة") || query.includes("cafe") || query.includes("restaurant")) {
        aiProfile.interests["food"] = (aiProfile.interests["food"] || 0) + 1.0;
      }
      if (query.includes("ترفيه") || query.includes("فعالية") || query.includes("event") || query.includes("entertainment")) {
        aiProfile.interests["entertainment"] = (aiProfile.interests["entertainment"] || 0) + 1.0;
      }
    }

    localStorage.setItem("jadwal_ai_profile", JSON.stringify(aiProfile));
  }

  // System logs
  addLog(user, action, details) {
    let logs = JSON.parse(localStorage.getItem("jadwal_logs")) || [];
    logs.unshift({
      time: new Date().toISOString(),
      user: user,
      action: action,
      details: details
    });
    // Keep max 200 logs
    if (logs.length > 200) logs.pop();
    localStorage.setItem("jadwal_logs", JSON.stringify(logs));
  }

  // UI Event Delegation & Listeners
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb());
  }

  // Toast Notification System
  notify(messageAr, messageEn, type = "info") {
    const text = this.lang === "ar" ? messageAr : messageEn;
    const toast = document.createElement("div");
    toast.className = `toast-alert toast-${type}`;
    toast.innerHTML = `
      <div class="toast-body">
        <span class="toast-icon"></span>
        <span class="toast-text">${text}</span>
      </div>
      <div class="toast-progress"></div>
    `;
    
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      document.body.appendChild(container);
    }
    
    container.appendChild(toast);
    
    // Add close animation and remove
    setTimeout(() => {
      toast.classList.add("toast-fade-out");
      toast.addEventListener("animationend", () => toast.remove());
    }, 3800);
  }

    addReview(itemId, type, rating, text) {
      if (!this.activeUser) {
        this.notify(this.t("loginRequired"), this.t("loginRequired"), "warning");
        this.showAuthModal();
        return false;
      }
      
      let source = type === "event" ? EVENTS : this.getPlaces();
      const item = source.find(p => p.id === itemId);
      if (!item) return false;

      const newReview = {
        username: this.activeUser.name,
        rating: rating,
        comment: { ar: text, en: text },
        date: new Date().toISOString().split('T')[0]
      };

      if (!item.reviews) item.reviews = [];
      item.reviews.unshift(newReview);
      
      this.addLog(this.activeUser.email, "Added Review", `Landmark: ${itemId}, Rating: ${rating}`);
      this.notify(this.t("toastReviewAdded"), this.t("toastReviewAdded"), "success");
      this.notifyListeners();
      return true;
    }

    createInvitation(receiverPhone, trip) {
      if (!this.activeUser) {
        this.notify(this.t("loginRequired"), this.t("loginRequired"), "warning");
        this.showAuthModal();
        return null;
      }

      const invitations = JSON.parse(localStorage.getItem("jadwal_invitations")) || [];
      
      const newInv = {
        id: "inv_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
        senderEmail: this.activeUser.email,
        senderName: this.activeUser.name,
        receiverPhone: receiverPhone,
        trip: trip,
        status: "pending", // "pending", "accepted", "declined"
        timestamp: new Date().toISOString()
      };

      invitations.push(newInv);
      localStorage.setItem("jadwal_invitations", JSON.stringify(invitations));
      
      this.addLog(this.activeUser.email, "SMS Invitation Sent", `To: ${receiverPhone}, Trip: ${trip.cityName.en}`);
      
      this.notify("تم إرسال دعوة SMS بنجاح", "SMS invitation sent successfully", "success");
      this.notifyListeners();
      return newInv;
    }

    getInvitations() {
      const invitations = JSON.parse(localStorage.getItem("jadwal_invitations")) || [];
      if (!this.activeUser) return [];
      return invitations.filter(inv => inv.senderEmail === this.activeUser.email);
    }

    getInvitationById(invId) {
      const invitations = JSON.parse(localStorage.getItem("jadwal_invitations")) || [];
      return invitations.find(inv => inv.id === invId) || null;
    }

    respondInvitation(invId, status) {
      const invitations = JSON.parse(localStorage.getItem("jadwal_invitations")) || [];
      const inv = invitations.find(i => i.id === invId);
      
      if (!inv) {
        this.notify("الدعوة غير موجودة", "Invitation not found", "error");
        return false;
      }

      if (inv.status !== "pending") {
        this.notify("تم الرد مسبقاً على هذه الدعوة", "This invitation has already been responded to", "warning");
        return false;
      }

      inv.status = status; // "accepted" or "declined"
      localStorage.setItem("jadwal_invitations", JSON.stringify(invitations));
      
      this.addLog("Guest / Recipient", `SMS Invitation ${status.toUpperCase()}`, `InvID: ${invId}`);
      
      const msgAr = status === "accepted" ? "تم قبول الدعوة بنجاح" : "تم رفض الدعوة";
      const msgEn = status === "accepted" ? "Invitation accepted successfully" : "Invitation declined";
      this.notify(msgAr, msgEn, "success");
      this.notifyListeners();
      return true;
    }

  showAuthModal() {
    const event = new CustomEvent("show-auth-modal");
    window.dispatchEvent(event);
  }
}

export const state = new StateManager();
window.state = state; // Make globally accessible
