// js/admin.js

import { state, escapeHtml } from './state.js';
import { CITIES, CATEGORIES } from './db.js';

export function renderAdminView(container) {
  container.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
      <div>
        <h1 style="font-size:2.2rem; font-weight:800; color:var(--primary);">${state.t("adminTitle")}</h1>
        <p style="color:var(--text-muted); font-size:0.9rem;">${state.t("adminSubtitle")}</p>
      </div>
      <span class="vibrant-badge" style="margin-bottom:0;">
        <span style="font-weight:800;">${state.lang==='ar'?'التحكم الآمن':'Secure Panel'}</span>
      </span>
    </div>

    <div style="display:grid; grid-template-columns: 1fr 3fr; gap:32px; align-items:start;">
      <!-- Sidebar Navigation -->
      <div style="display:flex; flex-direction:column; gap:12px;">
        <button class="profile-tab-btn active" data-admin-tab="stats">
          <i data-lucide="bar-chart-3"></i> ${state.t("adminTabStats")}
        </button>
        <button class="profile-tab-btn" data-admin-tab="users">
          <i data-lucide="users"></i> ${state.t("adminTabUsers")}
        </button>
        <button class="profile-tab-btn" data-admin-tab="content">
          <i data-lucide="file-edit"></i> ${state.t("adminTabContent")}
        </button>
        <button class="profile-tab-btn" data-admin-tab="logs">
          <i data-lucide="shield-alert"></i> ${state.t("adminTabLogs")}
        </button>
      </div>

      <!-- Dashboard Content Box -->
      <div class="glass-panel" style="padding:32px;" id="admin-view-content">
        <!-- Rendered Dynamically -->
      </div>
    </div>
  `;

  lucide.createIcons();

  const tabs = container.querySelectorAll("[data-admin-tab]");
  const switchAdminTab = (tabId) => {
    tabs.forEach(t => t.classList.remove("active"));
    const activeBtn = Array.from(tabs).find(t => t.dataset.adminTab === tabId);
    if (activeBtn) activeBtn.classList.add("active");

    const contentBox = document.getElementById("admin-view-content");
    
    if (tabId === "stats") {
      renderStatsTab(contentBox);
    } else if (tabId === "users") {
      renderUsersTab(contentBox);
    } else if (tabId === "content") {
      renderContentTab(contentBox);
    } else if (tabId === "logs") {
      renderLogsTab(contentBox);
    }
  };

  // Bind tabs clicks
  tabs.forEach(t => {
    t.addEventListener("click", () => switchAdminTab(t.dataset.adminTab));
  });

  // Load stats first
  switchAdminTab("stats");
}

// --- TAB RENDERING FUNCTIONS ---

function renderStatsTab(box) {
  const users = JSON.parse(localStorage.getItem("jadwal_users")) || [];
  const trips = JSON.parse(localStorage.getItem("jadwal_trips")) || [];
  const logs = JSON.parse(localStorage.getItem("jadwal_logs")) || [];
  
  const loginsCount = logs.filter(l => l.action.includes("Login")).length + 124; // adding mock base
  const aiTripsCount = trips.length + 86; // adding base

  box.innerHTML = `
    <h2 style="font-weight:800; margin-bottom:24px;">${state.t("adminTabStats")}</h2>

    <div class="admin-metrics-grid">
      <div class="metric-card">
        <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">${state.t("statUsersCount")}</span>
        <span class="metric-value">${users.length}</span>
      </div>
      <div class="metric-card" style="--primary: var(--secondary);">
        <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">${state.t("statTripsCreated")}</span>
        <span class="metric-value">${aiTripsCount}</span>
      </div>
      <div class="metric-card" style="--primary: var(--accent);">
        <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">${state.t("statAvgRating")}</span>
        <span class="metric-value">98.4%</span>
      </div>
      <div class="metric-card">
        <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">${state.t("statLoginsCount")}</span>
        <span class="metric-value">${loginsCount}</span>
      </div>
    </div>

    <div class="admin-charts-grid">
      <div class="chart-card">
        <h3 style="font-weight:700; font-size:1rem; margin-bottom:16px;">${state.t("topAttractionsChart")}</h3>
        <svg viewBox="0 0 400 220" style="width:100%; height:200px;">
          <!-- SVG Bar Chart -->
          <!-- grid lines -->
          <line x1="40" y1="180" x2="380" y2="180" stroke="var(--border-color)" stroke-width="2"/>
          <line x1="40" y1="130" x2="380" y2="130" stroke="var(--border-color)" stroke-dasharray="4"/>
          <line x1="40" y1="80" x2="380" y2="80" stroke="var(--border-color)" stroke-dasharray="4"/>
          <line x1="40" y1="30" x2="380" y2="30" stroke="var(--border-color)" stroke-dasharray="4"/>
          
          <!-- bars -->
          <rect class="chart-bar" x="70" y="50" width="30" height="130" rx="4"/>
          <rect class="chart-bar" x="140" y="80" width="30" height="100" rx="4" style="fill: var(--secondary);"/>
          <rect class="chart-bar" x="210" y="40" width="30" height="140" rx="4" style="fill: var(--accent);"/>
          <rect class="chart-bar" x="280" y="90" width="30" height="90" rx="4"/>
          <rect class="chart-bar" x="350" y="110" width="30" height="70" rx="4" style="fill: var(--secondary);"/>
          
          <!-- labels -->
          <text x="85" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">درعية</text>
          <text x="155" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">مصمك</text>
          <text x="225" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">حجر</text>
          <text x="295" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">بلد</text>
          <text x="365" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">هاف مون</text>
        </svg>
      </div>

      <div class="chart-card">
        <h3 style="font-weight:700; font-size:1rem; margin-bottom:16px;">${state.t("visitsTrendChart")}</h3>
        <svg viewBox="0 0 400 220" style="width:100%; height:200px;">
          <!-- SVG Line Chart -->
          <line x1="40" y1="180" x2="380" y2="180" stroke="var(--border-color)" stroke-width="2"/>
          <line x1="40" y1="130" x2="380" y2="130" stroke="var(--border-color)" stroke-dasharray="4"/>
          <line x1="40" y1="80" x2="380" y2="80" stroke="var(--border-color)" stroke-dasharray="4"/>
          <line x1="40" y1="30" x2="380" y2="30" stroke="var(--border-color)" stroke-dasharray="4"/>

          <!-- Line path -->
          <path class="chart-line" d="M 60,160 L 110,140 L 160,80 L 210,110 L 260,60 L 310,40 L 360,30" 
                style="stroke: var(--primary); stroke-width: 4; fill: none;" />
          
          <!-- dots -->
          <circle cx="60" cy="160" r="5" fill="var(--primary)" />
          <circle cx="110" cy="140" r="5" fill="var(--primary)" />
          <circle cx="160" cy="80" r="5" fill="var(--primary)" />
          <circle cx="210" cy="110" r="5" fill="var(--primary)" />
          <circle cx="260" cy="60" r="5" fill="var(--primary)" />
          <circle cx="310" cy="40" r="5" fill="var(--primary)" />
          <circle cx="360" cy="30" r="5" fill="var(--primary)" />

          <!-- labels -->
          <text x="60" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">أسبوع 1</text>
          <text x="160" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">أسبوع 3</text>
          <text x="260" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">أسبوع 5</text>
          <text x="360" y="200" font-size="9" fill="var(--text-muted)" text-anchor="middle">أسبوع 7</text>
        </svg>
      </div>
    </div>
  `;
}

function renderUsersTab(box) {
  const users = JSON.parse(localStorage.getItem("jadwal_users")) || [];
  
  box.innerHTML = `
    <h2 style="font-weight:800; margin-bottom:16px;">${state.t("adminTabUsers")}</h2>
    <p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:24px;">
      ${state.lang==='ar'?'تحكم بأدوار المشرفين أو قم بحظر حسابات المستخدمين المسيئة لضمان سلامة وأمان المنصة.':'Control administrator roles or block abusive user accounts to ensure security.'}
    </p>

    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>${state.t("colName")}</th>
            <th>${state.t("colEmail")}</th>
            <th>${state.t("colRole")}</th>
            <th>${state.t("colStatus")}</th>
            <th>${state.t("colActions")}</th>
          </tr>
        </thead>
        <tbody>
          ${users.map(u => `
            <tr>
              <td><strong>${escapeHtml(u.name)}</strong></td>
              <td>${escapeHtml(u.email)}</td>
              <td>
                <select class="dropdown-filter change-role-select" data-id="${u.id}" style="padding:6px; font-size:0.8rem;">
                  <option value="user" ${u.role==='user'?'selected':''}>${state.t("roleUser")}</option>
                  <option value="editor" ${u.role==='editor'?'selected':''}>${state.t("roleEditor")}</option>
                  <option value="moderator" ${u.role==='moderator'?'selected':''}>${state.t("roleModerator")}</option>
                  <option value="admin" ${u.role==='admin'?'selected':''}>${state.t("roleAdmin")}</option>
                </select>
              </td>
              <td>
                <span style="font-weight:700; color:${u.status==='active'?'var(--color-success)':'var(--color-error)'};">
                  ${u.status==='active'?state.t("statusActive"):state.t("statusBlocked")}
                </span>
              </td>
              <td>
                ${u.id === 'u1' ? '-' : `
                  <button class="btn btn-secondary toggle-block-btn" data-id="${u.id}" style="padding:6px 12px; font-size:0.8rem; color:${u.status==='active'?'var(--color-error)':'var(--color-success)'}">
                    ${u.status==='active'?state.t("btnBlock"):state.t("btnUnblock")}
                  </button>
                `}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- Role Permissions mapping overview matrix -->
    <div style="margin-top:32px; border-top:1px solid var(--border-color); padding-top:24px;">
      <h3 style="font-weight:800; font-size:1.1rem; margin-bottom:16px;">${state.lang==='ar'?'صلاحيات الأدوار والمشرفين':'Role Permissions Board'}</h3>
      <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:16px;">
        <div class="glass-panel" style="padding:16px; font-size:0.85rem;">
          <h4 style="color:var(--primary); font-weight:800; margin-bottom:8px;">${state.t("roleAdmin")}</h4>
          <p>&#10004; ${state.lang==='ar'?'إدارة المستخدمين بالكامل':'Manage users fully'}</p>
          <p>&#10004; ${state.lang==='ar'?'تعديل المحتوى والمعالم':'Edit content & places'}</p>
          <p>&#10004; ${state.lang==='ar'?'قراءة سجلات الأمان والتدقيق':'Read audit security logs'}</p>
        </div>
        <div class="glass-panel" style="padding:16px; font-size:0.85rem;">
          <h4 style="color:var(--secondary); font-weight:800; margin-bottom:8px;">${state.t("roleEditor")}</h4>
          <p style="color:var(--text-muted);">&#10008; ${state.lang==='ar'?'إدارة المستخدمين':'Manage users'}</p>
          <p>&#10004; ${state.lang==='ar'?'تعديل المحتوى والمعالم':'Edit content & places'}</p>
          <p style="color:var(--text-muted);">&#10008; ${state.lang==='ar'?'قراءة سجلات الأمان':'Read audit logs'}</p>
        </div>
        <div class="glass-panel" style="padding:16px; font-size:0.85rem;">
          <h4 style="color:var(--accent); font-weight:800; margin-bottom:8px;">${state.t("roleModerator")}</h4>
          <p>&#10004; ${state.lang==='ar'?'تعديل حالة المستخدم (حظر)':'Change user status (Block)'}</p>
          <p style="color:var(--text-muted);">&#10008; ${state.lang==='ar'?'تعديل المحتوى والمعالم':'Edit content & places'}</p>
          <p>&#10004; ${state.lang==='ar'?'قراءة سجلات الأمان':'Read audit logs'}</p>
        </div>
      </div>
    </div>
  `;

  // Bind Status Action
  box.querySelectorAll(".toggle-block-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const uId = btn.dataset.id;
      const user = users.find(u => u.id === uId);
      if (user) {
        user.status = user.status === "active" ? "blocked" : "active";
        localStorage.setItem("jadwal_users", JSON.stringify(users));
        state.addLog(state.activeUser.email, "Modified User Status", `User: ${user.email}, Status: ${user.status}`);
        state.notify(state.t("toastUserStatusUpdated"), state.t("toastUserStatusUpdated"), "success");
        renderUsersTab(box);
      }
    });
  });

  // Bind Role change
  box.querySelectorAll(".change-role-select").forEach(select => {
    select.addEventListener("change", (e) => {
      const uId = select.dataset.id;
      const newRole = e.target.value;
      const user = users.find(u => u.id === uId);
      if (user) {
        user.role = newRole;
        localStorage.setItem("jadwal_users", JSON.stringify(users));
        state.addLog(state.activeUser.email, "Modified User Role", `User: ${user.email}, Role: ${newRole}`);
        state.notify(state.t("toastRoleUpdated"), state.t("toastRoleUpdated"), "success");
        renderUsersTab(box);
      }
    });
  });
}

function renderContentTab(box) {
  const places = state.getPlaces();

  box.innerHTML = `
    <h2 style="font-weight:800; margin-bottom:20px;">${state.t("adminTabContent")}</h2>
    
    <div style="display:grid; grid-template-columns: 3fr 2fr; gap:32px; align-items:start;">
      <!-- Attractions list with deletion trigger -->
      <div>
        <div class="admin-table-container">
          <table class="admin-table">
            <thead>
              <tr>
                <th>${state.lang==='ar'?'المعلم':'Landmark'}</th>
                <th>${state.lang==='ar'?'المدينة':'City'}</th>
                <th>${state.lang==='ar'?'التصنيف':'Category'}</th>
                <th>${state.t("colActions")}</th>
              </tr>
            </thead>
            <tbody>
              ${places.map(p => `
                <tr>
                  <td><strong>${escapeHtml(state.lang==='ar'?p.name.ar:p.name.en)}</strong></td>
                  <td>${escapeHtml(p.cityId.toUpperCase())}</td>
                  <td>${escapeHtml(p.category)}</td>
                  <td>
                    <button class="btn btn-secondary btn-admin-delete-place" data-id="${p.id}" style="padding:6px 12px; font-size:0.8rem; color:var(--color-error);">
                      ${state.lang==='ar'?'حذف':'Delete'}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add landmark form -->
      <div class="glass-panel" style="padding:24px;">
        <h3 style="font-weight:800; font-size:1.1rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:8px;">
          ${state.t("contentAddPlace")}
        </h3>
        
        <form id="admin-add-place-form" style="display:flex; flex-direction:column; gap:16px;">
          <div class="form-group">
            <label>${state.t("formPlaceNameAr")}</label>
            <input type="text" id="add-name-ar" required placeholder="مثال: برج المملكة">
          </div>
          <div class="form-group">
            <label>${state.t("formPlaceNameEn")}</label>
            <input type="text" id="add-name-en" required placeholder="e.g. Kingdom Centre">
          </div>
          <div class="form-group">
            <label>${state.t("formPlaceDescAr")}</label>
            <textarea id="add-desc-ar" required placeholder="وصف ملموس..."></textarea>
          </div>
          <div class="form-group">
            <label>${state.t("formPlaceDescEn")}</label>
            <textarea id="add-desc-en" required placeholder="Detailed descriptions..."></textarea>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
            <div class="form-group">
              <label>${state.t("formPlaceCity")}</label>
              <select id="add-city" class="dropdown-filter">
                ${CITIES.map(c => `<option value="${c.id}">${state.lang==='ar'?c.name.ar:c.name.en}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>${state.t("formPlaceCategory")}</label>
              <select id="add-category" class="dropdown-filter">
                <option value="heritage">Heritage</option>
                <option value="nature">Nature</option>
                <option value="food">Food</option>
                <option value="entertainment">Entertainment</option>
                <option value="shopping">Shopping</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>${state.t("formPlaceHoursAr")}</label>
            <input type="text" id="add-hours-ar" required placeholder="9:00 ص - 10:00 م">
          </div>
          <div class="form-group">
            <label>${state.t("formPlaceHoursEn")}</label>
            <input type="text" id="add-hours-en" required placeholder="9:00 AM - 10:00 PM">
          </div>

          <div class="form-group">
            <label>${state.t("formPlacePriceTextAr")}</label>
            <input type="text" id="add-price-ar" required placeholder="دخول مجاني أو 50 ريال">
          </div>
          <div class="form-group">
            <label>${state.t("formPlacePriceTextEn")}</label>
            <input type="text" id="add-price-en" required placeholder="Free entry / 50 SAR">
          </div>

          <div class="form-group">
            <label>${state.t("formPlaceGoogleUrl")}</label>
            <input type="url" id="add-google-url" required placeholder="https://maps.google.com/?q=...">
          </div>

          <div class="form-group">
            <label>${state.t("formPlaceImage")}</label>
            <input type="url" id="add-image" required placeholder="https://images.unsplash.com/...">
          </div>

          <button type="submit" class="btn btn-primary" style="width:100%; padding:12px;">${state.t("formSubmit")}</button>
        </form>
      </div>
    </div>
  `;

  // Bind delete content
  box.querySelectorAll(".btn-admin-delete-place").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (confirm(state.t("formDeleteConfirm"))) {
        state.deletePlace(id);
        renderContentTab(box);
      }
    });
  });

  // Bind Form Submit
  document.getElementById("admin-add-place-form").addEventListener("submit", (e) => {
    e.preventDefault();
    
    const newPlace = {
      id: "place_" + Date.now(),
      cityId: document.getElementById("add-city").value,
      name: {
        ar: document.getElementById("add-name-ar").value.trim(),
        en: document.getElementById("add-name-en").value.trim()
      },
      description: {
        ar: document.getElementById("add-desc-ar").value.trim(),
        en: document.getElementById("add-desc-en").value.trim()
      },
      category: document.getElementById("add-category").value,
      image: document.getElementById("add-image").value.trim(),
      rating: 4.8,
      coordinates: { lat: 24.7, lng: 46.7 }, // Default Riyadh coords
      address: {
        ar: "شارع عام، المملكة العربية السعودية",
        en: "Public St, Saudi Arabia"
      },
      openingHours: {
        ar: document.getElementById("add-hours-ar").value.trim(),
        en: document.getElementById("add-hours-en").value.trim()
      },
      priceRange: 2,
      priceText: {
        ar: document.getElementById("add-price-ar").value.trim(),
        en: document.getElementById("add-price-en").value.trim()
      },
      googleMapsUrl: document.getElementById("add-google-url").value.trim(),
      reviews: []
    };

    state.addCustomPlace(newPlace);
    renderContentTab(box);
  });
}

function renderLogsTab(box) {
  const logs = JSON.parse(localStorage.getItem("jadwal_logs")) || [];

  box.innerHTML = `
    <h2 style="font-weight:800; margin-bottom:16px;">${state.t("adminTabLogs")}</h2>
    <p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:24px;">
      ${state.lang==='ar'?'سجل التدقيق الأمني ومراقبة الجلسات وتفاعلات المستخدمين مع النظام والذكاء الاصطناعي.':'Audit security log monitoring active session interactions.'}
    </p>

    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>${state.t("auditTime")}</th>
            <th>${state.t("auditUser")}</th>
            <th>${state.t("auditAction")}</th>
            <th>${state.t("auditDetails")}</th>
          </tr>
        </thead>
        <tbody>
          ${logs.map(l => `
            <tr>
              <td style="font-family:monospace; font-size:0.8rem; white-space:nowrap;">${escapeHtml(new Date(l.time).toLocaleString())}</td>
              <td><span style="font-weight:700; color:var(--primary);">${escapeHtml(l.user)}</span></td>
              <td><span class="vibrant-badge" style="margin-bottom:0; padding:3px 10px; font-size:0.75rem;">${escapeHtml(l.action)}</span></td>
              <td style="color:var(--text-muted);">${escapeHtml(l.details)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}
