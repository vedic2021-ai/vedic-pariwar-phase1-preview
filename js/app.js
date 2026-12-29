/* ============================================================================
   VEDIC PARIWAR — Final Phase 1 Interactive App Engine
   OM SHREE VEDIC PARIWAR FOUNDATION (100% Free-First Vanilla JS)
   ============================================================================ */

(() => {
  'use strict';

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    groups: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    map: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    video: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
    user: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
  };

  const VIEW_META = {
    home: { title: 'केंद्रीय डिजिटल प्रबंधन मंच', sub: 'OM SHREE VEDIC PARIWAR FOUNDATION • Final Phase 1 Prototype' },
    groups: { title: 'Groups Hub & स्वतंत्र Dashboards', sub: 'SHG, Gaushala, JAI GOUMATA, MJKYPPA और भविष्य के प्रकल्प' },
    listings: { title: 'Universal Listings & Map Explorer', sub: '100% Free OpenStreetMap + Leaflet.js + Cached GPS' },
    media: { title: 'YouTube वीडियो, गैलरी एवं Documents', sub: 'YouTube Embed + Photo Compressor (1 GB Free Storage)' },
    profile: { title: 'Member Registration, Profile & ID', sub: 'WhatsApp Identity + Duplicate Protection + Honest Verification' },
    admin: { title: 'Main Admin Studio (17 Modules)', sub: 'Full No-Code Control • Audit Logs • Free Usage Monitor' },
    architecture: { title: 'Strict Zero-Cost Limits & Matrix', sub: 'Verified Free Limits — No Hidden Costs, No Cards' }
  };

  let state = loadState();
  let activeListingGroup = 'all';
  let activeListingCat = 'all';
  let activeListingSearch = '';
  let userGps = null;
  let leafletMap = null;
  let leafletMarkersLayer = null;
  let deferredInstallPrompt = null;

  /* ===================== HELPERS ===================== */
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractYouTubeId(url) {
    if (!url) return '';
    const t = url.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(t)) return t;
    const m = t.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function toast(msg) {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3600);
  }

  function getGroup(id) {
    return state.groups.find((g) => g.id === id);
  }

  function makeQrSvg(seed) {
    const size = 11;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    let rects = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const corner = (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
        const on = corner || (((h >>> ((r * size + c) % 29)) ^ (r * 7 + c * 13)) & 1);
        if (on) rects += `<rect x="${c}" y="${r}" width="0.92" height="0.92" rx="0.15" fill="#082114"/>`;
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" aria-label="Digital ID Matrix">${rects}</svg>`;
  }

  function applyBranding() {
    const b = state.branding;
    document.querySelectorAll('.js-brand-om').forEach((el) => (el.textContent = b.omText));
    document.querySelectorAll('.js-brand-title').forEach((el) => (el.textContent = b.titleText));
    document.querySelectorAll('.js-brand-sub').forEach((el) => (el.textContent = b.subText));
    document.querySelectorAll('.js-brand-tagline').forEach((el) => (el.textContent = b.tagline.split('|')[0].trim()));
    document.querySelectorAll('.js-brand-logo').forEach((el) => (el.src = b.logoUrl || './assets/vedic-logo.jpg'));
  }

  function hydrateIcons() {
    document.querySelectorAll('[data-ico]').forEach((el) => {
      const k = el.getAttribute('data-ico');
      if (ICONS[k]) el.innerHTML = ICONS[k];
    });
  }

  function commit(auditMessage) {
    if (auditMessage) addAudit(state, auditMessage);
    saveState(state);
    renderAll();
  }

  function replaceState(newState) {
    state = newState;
    addAudit(state, 'Restored state from JSON Backup');
    saveState(state);
    applyBranding();
    renderAll();
  }

  /* ===================== NAVIGATION ===================== */
  function navigateTo(view, adminMod) {
    document.querySelectorAll('.view-panel').forEach((p) => p.classList.remove('active'));
    const target = document.getElementById(`view-${view}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      if (btn.classList.contains('nav-btn') || btn.classList.contains('bnav-btn')) {
        btn.classList.toggle('active', btn.getAttribute('data-nav') === view);
      }
    });

    const meta = VIEW_META[view] || VIEW_META.home;
    document.getElementById('topbar-title').textContent = meta.title;
    document.getElementById('topbar-sub').textContent = meta.sub;

    if (view === 'admin') {
      if (adminMod) VedicAdmin.setModule(adminMod);
      renderAdminWrapper();
    }
    if (view === 'listings') {
      setTimeout(initOrRefreshMap, 120);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchMediaTab(tab) {
    document.querySelectorAll('#media-tabs .tab-btn').forEach((b) => b.classList.toggle('active', b.getAttribute('data-media-tab') === tab));
    ['videos', 'photos', 'docs'].forEach((k) => document.getElementById(`media-panel-${k}`).classList.toggle('active', k === tab));
  }

  /* ===================== MODAL ===================== */
  function openModal(title, html, wide = false) {
    const card = document.getElementById('generic-modal-card');
    card.classList.toggle('wide', wide);
    document.getElementById('generic-modal-title').textContent = title;
    document.getElementById('generic-modal-body').innerHTML = html;
    document.getElementById('generic-modal').classList.add('open');
  }

  function closeModal() {
    document.getElementById('generic-modal').classList.remove('open');
    document.getElementById('generic-modal-body').innerHTML = '';
  }

  /* ===================== WELCOME POPUP ===================== */
  function buildPopupMarkup(cfg, isPreview = false) {
    const themeClass = cfg.theme === 'ivory' ? 'theme-ivory' : cfg.theme === 'saffron' ? 'theme-saffron' : '';
    const animClass = !isPreview ? `anim-${cfg.animation || 'zoom'}` : '';
    const titleFont = cfg.fontStyle === 'sans' ? 'var(--font-body)' : 'var(--font-display)';
    const accent = cfg.accentColor || '#c9972c';
    const ytId = extractYouTubeId(cfg.youtubeUrl);

    let mediaHtml = '';
    if (ytId) {
      mediaHtml = `<div class="welcome-media-slot"><iframe width="100%" height="175" src="https://www.youtube.com/embed/${esc(ytId)}?rel=0" title="Intro video" frameborder="0" allowfullscreen style="display:block;"></iframe></div>`;
    } else if (cfg.introImage) {
      mediaHtml = `<div class="welcome-media-slot"><img src="${esc(cfg.introImage)}" alt="Vedic Pariwar Banner" /></div>`;
    }

    const ytChanBtn = cfg.youtubeChannelUrl
      ? `<a class="btn btn-sm ${cfg.theme === 'ivory' ? 'btn-outline' : 'btn-outline-light'}" href="${esc(cfg.youtubeChannelUrl)}" target="_blank" rel="noopener noreferrer">YouTube Channel ↗</a>`
      : '';

    return `
      <div class="welcome-modal-box ${themeClass} ${animClass}" style="border-color:${esc(accent)};">
        ${isPreview ? '' : '<button class="welcome-close" id="welcome-close-btn" aria-label="Close popup">&times;</button>'}
        <div class="welcome-inner">
          <div class="brand-lockup center" style="margin-bottom:14px;">
            <img src="${esc(cfg.logoUrl || state.branding.logoUrl)}" alt="Vedic Pariwar" class="brand-logo-img" style="width:68px;height:68px;border-color:${esc(accent)};" />
            <div class="brand-text">
              <span class="brand-om" style="${cfg.theme === 'ivory' ? 'color:var(--gold-700);' : ''}">${esc(state.branding.omText)}</span>
              <span class="brand-title" style="font-size:1.34rem;font-family:${titleFont};${cfg.theme === 'ivory' ? 'color:var(--emerald-900);' : ''}">${esc(state.branding.titleText)}</span>
              <span class="brand-sub" style="${cfg.theme === 'ivory' ? 'color:var(--gold-700);' : ''}">${esc(state.branding.subText)}</span>
            </div>
          </div>
          <h2 style="font-family:${titleFont};font-size:1.28rem;margin-bottom:6px;letter-spacing:0.04em;">${esc(cfg.headline)}</h2>
          <p style="font-size:0.86rem;opacity:0.9;line-height:1.55;">${esc(cfg.message)}</p>
          ${mediaHtml}
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:18px;">
            <button class="btn" style="background:${esc(accent)};color:#082114;font-weight:700;" ${isPreview ? 'type="button"' : 'id="welcome-primary-btn"'}>${esc(cfg.primaryBtnText)}</button>
            <button class="btn ${cfg.theme === 'ivory' ? 'btn-outline' : 'btn-outline-light'}" ${isPreview ? 'type="button"' : 'id="welcome-secondary-btn"'}>${esc(cfg.secondaryBtnText)}</button>
          </div>
          <div style="margin-top:10px;">${ytChanBtn}</div>
          <div style="margin-top:10px;font-size:0.7rem;opacity:0.7;">स्वस्थ परिवार • समृद्ध संसार • Strictly Zero-Cost Platform</div>
        </div>
      </div>`;
  }

  function showWelcomePopup(force = false) {
    const cfg = state.popupConfig;
    if (!force && (!cfg.enabled || !cfg.published)) return;

    if (!force) {
      const f = cfg.frequency;
      if (f === 'once_ever' && localStorage.getItem('vp_pop_ever')) return;
      if (f === 'once_per_session' && sessionStorage.getItem('vp_pop_sess')) return;
      if (f === 'once_per_day' && localStorage.getItem('vp_pop_day') === new Date().toISOString().slice(0, 10)) return;
      localStorage.setItem('vp_pop_ever', '1');
      sessionStorage.setItem('vp_pop_sess', '1');
      localStorage.setItem('vp_pop_day', new Date().toISOString().slice(0, 10));
    }

    const mount = document.getElementById('welcome-popup-mount');
    mount.innerHTML = buildPopupMarkup(cfg, false);
    const backdrop = document.getElementById('welcome-backdrop');
    backdrop.classList.add('open');

    const closePopup = () => { backdrop.classList.remove('open'); mount.innerHTML = ''; };
    document.getElementById('welcome-close-btn').onclick = closePopup;
    document.getElementById('welcome-secondary-btn').onclick = closePopup;
    document.getElementById('welcome-primary-btn').onclick = () => { closePopup(); navigateTo(cfg.primaryBtnTarget || 'profile'); };
  }

  /* ===================== GROUP DASHBOARD MODAL ===================== */
  function openGroupDashboardModal(groupId) {
    const g = getGroup(groupId);
    if (!g) return;
    const joined = state.currentUser.joinedGroupIds.includes(g.id);
    const mid = state.currentUser.groupMemberIds[g.id];
    const gListings = state.listings.filter((l) => l.groupId === g.id);
    const gVideos = state.videos.filter((v) => v.groupId === g.id);
    const gMedia = state.mediaAlbums.filter((m) => m.groupId === g.id);
    const sec = g.sections || { listings: true, videos: true, media: true, notifications: true, reports: true };

    openModal(
      `${g.nameHi} — स्वतंत्र Group Dashboard`,
      `<div>
        <div style="position:relative;border-radius:14px;overflow:hidden;height:145px;margin-bottom:14px;">
          <img src="${esc(g.image)}" alt="${esc(g.nameHi)}" style="width:100%;height:100%;object-fit:cover;" />
          <div style="position:absolute;inset:0;background:linear-gradient(0deg,rgba(5,22,13,0.85),transparent);display:flex;align-items:flex-end;padding:14px;color:#fff;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <div style="font-size:0.72rem;color:#f2d586;font-weight:700;">PREFIX: ${esc(g.prefix)} • ${esc(g.leadOfficer)}</div>
              <div style="font-size:1.1rem;font-weight:700;">${esc(g.nameHi)}</div>
            </div>
            ${joined ? `<span class="badge badge-free">ID: ${esc(mid)}</span>` : ''}
          </div>
        </div>
        <p style="font-size:0.86rem;color:var(--ink-700);margin-bottom:14px;">${esc(g.desc)}</p>
        <div class="stats-row" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px;">
          <div class="stat-card" style="padding:12px;"><div><div class="stat-value" style="font-size:1.1rem;">${g.membersCount}</div><div class="stat-label">Members</div></div></div>
          <div class="stat-card" style="padding:12px;"><div><div class="stat-value" style="font-size:1.1rem;">${gListings.length}</div><div class="stat-label">Listings</div></div></div>
          <div class="stat-card" style="padding:12px;"><div><div class="stat-value" style="font-size:1.1rem;">${gVideos.length + gMedia.length}</div><div class="stat-label">Videos & Media</div></div></div>
        </div>
        <h4 style="font-size:0.9rem;color:var(--emerald-900);margin-bottom:8px;">Group Sections नियंत्रण (Independent Settings)</h4>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
          ${Object.entries(sec).map(([k, on]) => `<button class="chip ${on ? 'active' : ''}" data-grp-sec-toggle="${esc(g.id)}:${k}">${on ? '✓ ' : ''}${k}</button>`).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ${joined ? 'btn-outline' : 'btn-gold'} btn-sm" data-toggle-group="${esc(g.id)}">${joined ? 'Group छोड़ें' : 'इस Group से जुड़ें'}</button>
          <button class="btn btn-emerald btn-sm" id="gd-view-listings">Listings देखें</button>
        </div>
      </div>`,
      true
    );
    document.getElementById('gd-view-listings').onclick = () => {
      closeModal();
      activeListingGroup = g.id;
      navigateTo('listings');
      renderListingsView();
    };
  }

  /* ===================== REGISTRATION DEMO MODAL (DUPLICATE BLOCK) ===================== */
  function openRegisterModal() {
    openModal(
      '+ नया Member Registration Demo (Duplicate Check)',
      `<p style="font-size:0.82rem;color:var(--ink-500);margin-bottom:12px;">
        <strong>ईमानदार सुरक्षा नोट:</strong> कोई Paid OTP नहीं है। Duplicate WhatsApp नंबर तुरंत ब्लॉक होगा और <code>wa.me</code> लिंक केवल मानव-सत्यापन (Officer Approval) के लिए उपयोग होगा।
      </p>
      <form id="reg-demo-form" class="form-grid">
        <div class="form-group full"><label class="form-label">पूरा नाम *</label><input class="form-control" id="rg-name" required /></div>
        <div class="form-group"><label class="form-label">WhatsApp नंबर *</label><input class="form-control" id="rg-wa" required placeholder="9826012345 (Duplicate जांच होगी)" /></div>
        <div class="form-group"><label class="form-label">वैकल्पिक PIN (Optional)</label><input class="form-control" id="rg-pin" type="password" maxlength="6" placeholder="जरूरी नहीं" /></div>
        <div class="form-group"><label class="form-label">राज्य</label><input class="form-control" id="rg-state" value="Madhya Pradesh" /></div>
        <div class="form-group"><label class="form-label">जिला</label><input class="form-control" id="rg-dist" value="Indore" /></div>
        <div class="form-group full"><label class="form-label">ग्राम / पंचायत</label><input class="form-control" id="rg-vil" value="Kodariya" /></div>
        <div class="form-group full" id="rg-error" style="color:var(--danger);font-size:0.82rem;font-weight:600;display:none;"></div>
        <div class="form-group full"><button type="submit" class="btn btn-gold">Registration Test करें</button></div>
      </form>`
    );

    document.getElementById('reg-demo-form').onsubmit = (e) => {
      e.preventDefault();
      const errEl = document.getElementById('rg-error');
      const norm = VedicBackend.normalizeWhatsApp(document.getElementById('rg-wa').value);
      if (!norm) {
        errEl.textContent = 'कृपया 10 अंकों का मान्य WhatsApp नंबर दर्ज करें।';
        errEl.style.display = 'block';
        return;
      }
      const dup = state.members.find((m) => VedicBackend.normalizeWhatsApp(m.whatsapp) === norm);
      if (dup) {
        errEl.textContent = `DUPLICATE BLOCKED: यह WhatsApp नंबर पहले से ${dup.mainVpId} (${dup.fullName}) के नाम पंजीकृत है!`;
        errEl.style.display = 'block';
        return;
      }
      const newVpId = `VP-IN-${1008 + state.members.length + 1}`;
      state.members.unshift({
        id: `mem-${Date.now()}`,
        mainVpId: newVpId,
        fullName: document.getElementById('rg-name').value.trim(),
        whatsapp: norm,
        state: document.getElementById('rg-state').value.trim(),
        district: document.getElementById('rg-dist').value.trim(),
        village: document.getElementById('rg-vil').value.trim(),
        verificationStatus: 'pending_wa',
        joinedGroupIds: [],
        role: 'Member'
      });
      closeModal();
      commit(`Registered demo member ${newVpId} (pending free verification)`);
      toast(`नया Account बना: ${newVpId} — Verification Pending`);
    };
  }

  /* ===================== RENDERERS ===================== */
  function renderGroupCard(g) {
    const joined = state.currentUser.joinedGroupIds.includes(g.id);
    const grpId = state.currentUser.groupMemberIds[g.id];
    return `
      <article class="group-card">
        <div class="group-media">
          <img src="${esc(g.image)}" alt="${esc(g.nameHi)}" />
          <span class="group-media-tag">${esc(g.prefix)} • ${g.active ? 'सक्रिय' : 'बंद'}</span>
        </div>
        <div class="group-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
            <div>
              <h3 class="group-title">${esc(g.nameHi)}</h3>
              <div style="font-size:0.74rem;color:var(--gold-700);font-weight:600;">${esc(g.name)}</div>
            </div>
            ${joined ? `<span class="badge badge-free">✓ Joined</span>` : ''}
          </div>
          <p class="group-desc">${esc(g.desc)}</p>
          ${joined && grpId ? `<div style="font-size:0.74rem;color:var(--emerald-800);background:var(--leaf-soft);padding:4px 8px;border-radius:8px;font-weight:600;">Group ID: ${esc(grpId)}</div>` : ''}
          <div class="group-meta">
            <span>👥 ${g.membersCount}</span>
            <span>📍 ${g.listingsCount}</span>
            <span>${g.requireApproval ? '🔒 Approval' : '⚡ Direct'}</span>
          </div>
          <div class="group-actions">
            <button class="btn ${joined ? 'btn-outline' : 'btn-gold'} btn-sm" style="flex:1;" data-toggle-group="${esc(g.id)}">${joined ? 'छोड़ें' : 'जुड़ें'}</button>
            <button class="btn btn-emerald btn-sm" data-open-grp-dash="${esc(g.id)}">Dashboard</button>
          </div>
        </div>
      </article>`;
  }

  function renderVideoCard(v) {
    const grp = getGroup(v.groupId);
    return `
      <article class="video-card" data-play-video="${esc(v.id)}">
        <div class="video-thumb">
          <img src="${esc(v.thumb || `https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg`)}" alt="${esc(v.title)}" />
          <div class="play-overlay"><div class="play-circle">${ICONS.play}</div></div>
        </div>
        <div class="video-body">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px;">
            <span class="badge badge-gold">${esc(grp ? grp.prefix : 'VP')} • ${esc(v.playlist)}</span>
            <span class="badge badge-free">YouTube</span>
          </div>
          <h3 style="font-size:0.93rem;color:var(--emerald-900);margin-bottom:4px;">${esc(v.title)}</h3>
          <p style="font-size:0.78rem;color:var(--ink-500);">${esc(v.desc)}</p>
        </div>
      </article>`;
  }

  function renderListingCard(l) {
    const grp = getGroup(l.groupId);
    const dist = userGps ? `${haversineKm(userGps.lat, userGps.lng, l.lat, l.lng).toFixed(1)} km दूर` : '';
    const customTags = Object.entries(l.custom || {}).filter(([, val]) => val).map(([, val]) => `<span class="kv-tag">${esc(val)}</span>`).join('');
    return `
      <article class="listing-card">
        <div class="listing-top">
          <div>
            <span class="badge badge-emerald" style="margin-bottom:6px;">${esc(grp ? grp.prefix : 'VP')} • ${esc(l.category)}</span>
            <h3 class="listing-title">${esc(l.title)}</h3>
          </div>
          <span class="badge ${l.status === 'approved' ? 'badge-free' : 'badge-limited'}">${l.status === 'approved' ? '✓ सत्यापित' : '⏳ Pending'}</span>
        </div>
        <div class="listing-loc">📍 ${esc(l.village)}, ${esc(l.block)}, ${esc(l.district)}, ${esc(l.state)} ${dist ? `<strong>• ${dist}</strong>` : ''} ${l.locationVerified ? '<span class="badge badge-info">GPS Verified</span>' : ''}</div>
        <p style="font-size:0.83rem;color:var(--ink-700);">${esc(l.description)}</p>
        <div class="listing-kv">${customTags}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:6px;border-top:1px dashed var(--ivory-200);">
          <button class="btn btn-outline btn-sm" data-focus-pin="${esc(l.id)}">Map पर दिखाएँ</button>
          ${l.status === 'pending' ? `<button class="btn btn-gold btn-sm" data-approve-listing="${esc(l.id)}">Admin Approve</button>` : ''}
        </div>
      </article>`;
  }

  function renderHome() {
    const activeGroups = state.groups.filter((g) => g.active);
    const totalMembers = state.groups.reduce((s, g) => s + Number(g.membersCount || 0), 0);
    document.getElementById('nav-groups-count').textContent = activeGroups.length;
    document.getElementById('home-stats').innerHTML = `
      <div class="stat-card"><div class="stat-icon">👥</div><div><div class="stat-value">${totalMembers.toLocaleString('en-IN')}</div><div class="stat-label">सदस्य (Demo Total)</div></div></div>
      <div class="stat-card"><div class="stat-icon green">🌿</div><div><div class="stat-value">${activeGroups.length}</div><div class="stat-label">सक्रिय Groups</div></div></div>
      <div class="stat-card"><div class="stat-icon">⚙️</div><div><div class="stat-value">17</div><div class="stat-label">Admin Modules</div></div></div>
      <div class="stat-card"><div class="stat-icon green">₹0</div><div><div class="stat-value">Zero</div><div class="stat-label">Paid Services / Cards</div></div></div>`;

    document.getElementById('home-groups-grid').innerHTML = activeGroups.slice(0, 6).map(renderGroupCard).join('');
    document.getElementById('home-videos-grid').innerHTML = state.videos.filter((v) => v.active).slice(0, 3).map(renderVideoCard).join('');
    document.getElementById('home-listings-grid').innerHTML = state.listings.filter((l) => l.active !== false).slice(0, 4).map(renderListingCard).join('');
  }

  function renderGroups() {
    document.getElementById('all-groups-grid').innerHTML = state.groups.map(renderGroupCard).join('');
  }

  function renderListingsView() {
    const catSel = document.getElementById('listing-cat-filter');
    if (catSel) {
      catSel.innerHTML = `<option value="all">सभी श्रेणियाँ (Categories)</option>` + state.listingCategories.map((c) => `<option value="${esc(c)}" ${activeListingCat === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
    }
    const filters = [{ id: 'all', label: 'सभी Groups' }, ...state.groups.map((g) => ({ id: g.id, label: g.prefix }))];
    document.getElementById('listing-filters').innerHTML = filters.map((f) => `<button class="chip ${activeListingGroup === f.id ? 'active' : ''}" data-filter-group="${esc(f.id)}">${esc(f.label)}</button>`).join('');

    const q = activeListingSearch.toLowerCase();
    let items = state.listings.filter((l) => {
      if (l.active === false) return false;
      if (activeListingGroup !== 'all' && l.groupId !== activeListingGroup) return false;
      if (activeListingCat !== 'all' && l.category !== activeListingCat) return false;
      if (q && !`${l.title} ${l.village} ${l.district} ${l.state} ${l.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (userGps) items = [...items].sort((a, b) => haversineKm(userGps.lat, userGps.lng, a.lat, a.lng) - haversineKm(userGps.lat, userGps.lng, b.lat, b.lng));

    document.getElementById('listings-stack').innerHTML = items.length
      ? items.map(renderListingCard).join('')
      : '<div class="surface-card">फ़िल्टर के अनुसार कोई Listing नहीं मिली।</div>';

    if (leafletMap) updateMapPins(items);
  }

  function initOrRefreshMap() {
    const el = document.getElementById('osm-map');
    if (!el) return;
    if (typeof window.L === 'undefined') {
      el.innerHTML = `<div class="map-fallback"><h3>OpenStreetMap (Offline Fallback)</h3><p style="font-size:0.84rem;color:var(--ink-500);margin-top:8px;">इंटरनेट उपलब्ध होने पर यहाँ लाइव Leaflet + OpenStreetMap मैप दिखेगा। नीचे सभी ${state.listings.length} लोकेशन कार्ड्स सक्रिय हैं।</p></div>`;
      return;
    }
    if (!leafletMap) {
      leafletMap = L.map('osm-map').setView([22.9734, 78.6569], 5);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 18 }).addTo(leafletMap);
      leafletMarkersLayer = L.layerGroup().addTo(leafletMap);
    } else {
      leafletMap.invalidateSize();
    }
    renderListingsView();
  }

  function updateMapPins(items) {
    if (!leafletMap || !leafletMarkersLayer) return;
    leafletMarkersLayer.clearLayers();
    items.forEach((l) => {
      L.marker([l.lat, l.lng]).bindPopup(`<strong>${esc(l.title)}</strong><br/>${esc(l.village)}, ${esc(l.district)}, ${esc(l.state)}`).addTo(leafletMarkersLayer);
    });
    if (userGps) {
      L.circleMarker([userGps.lat, userGps.lng], { radius: 8, color: '#c9972c', fillColor: '#e2b853', fillOpacity: 0.9 }).bindPopup('आपकी वर्तमान GPS लोकेशन').addTo(leafletMarkersLayer);
    }
  }

  function renderMedia() {
    document.getElementById('all-videos-grid').innerHTML = state.videos.filter((v) => v.active).map(renderVideoCard).join('');
    document.getElementById('photo-albums-grid').innerHTML = state.mediaAlbums.map((m) => `
      <div class="media-card">
        <img src="${esc(m.image)}" alt="${esc(m.title)}" />
        <div style="padding:14px 16px;">
          <span class="badge badge-gold" style="margin-bottom:6px;">${esc(m.album)}</span>
          <h4 style="color:var(--emerald-900);margin-bottom:4px;">${esc(m.title)}</h4>
          <div style="font-size:0.78rem;color:var(--ink-500);">${esc(m.sizeKb || 160)} KB WebP • ✓ Approved</div>
        </div>
      </div>`).join('');
    document.getElementById('documents-list').innerHTML = state.documents.map((d) => `
      <div class="doc-row">
        <div><strong style="color:var(--emerald-900);">📄 ${esc(d.title)}</strong><div style="font-size:0.78rem;color:var(--ink-500);">${esc(d.type)} • ${esc(d.size)}</div></div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" data-share-doc="${esc(d.title)}">Share</button>
          <button class="btn btn-emerald btn-sm" data-demo-doc="${esc(d.title)}">Preview / Download</button>
        </div>
      </div>`).join('');
  }

  function renderProfile() {
    const u = state.currentUser;
    const verifiedBadge = u.verificationStatus === 'verified' ? '<span class="badge badge-free">✓ Officer Verified</span>' : '<span class="badge badge-limited">⏳ Verification Pending</span>';

    document.getElementById('digital-id-card').innerHTML = `
      <div class="id-card-header">
        <div class="brand-lockup" style="gap:10px;">
          <img src="${esc(state.branding.logoUrl)}" alt="Logo" class="brand-logo-img" style="width:40px;height:40px;" />
          <div class="brand-text">
            <span class="brand-om">${esc(state.branding.omText)}</span>
            <span class="brand-title" style="font-size:0.95rem;">${esc(state.branding.titleText)}</span>
            <span class="brand-sub">${esc(state.branding.subText)}</span>
          </div>
        </div>
        ${verifiedBadge}
      </div>
      <div class="id-card-body">
        <div>
          <div style="font-size:0.7rem;color:var(--gold-300);text-transform:uppercase;letter-spacing:0.12em;">Main Member Identity</div>
          <div style="font-size:1.15rem;font-weight:700;margin-top:2px;">${esc(u.fullName)}</div>
          <div class="id-number">${esc(u.mainVpId)}</div>
          <div style="font-size:0.78rem;opacity:0.84;margin-top:6px;">${esc(u.village)}, ${esc(u.district)}, ${esc(u.state)}</div>
          <div style="font-size:0.74rem;color:var(--gold-300);margin-top:3px;">${esc(u.role)} • Privacy: ${esc(maskWhatsApp(u.whatsapp))}</div>
        </div>
        <div class="qr-box">${makeQrSvg(u.mainVpId + u.whatsapp)}</div>
      </div>`;

    document.getElementById('member-joined-groups').innerHTML = u.joinedGroupIds.length
      ? u.joinedGroupIds.map((gid) => {
          const g = getGroup(gid);
          if (!g) return '';
          return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--ivory-50);border:1px solid var(--ivory-200);border-radius:10px;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
            <div><strong style="color:var(--emerald-900);font-size:0.9rem;">${esc(g.nameHi)}</strong><div style="font-size:0.76rem;color:var(--ink-500);">Membership ID: <strong>${esc(u.groupMemberIds[gid] || 'PENDING')}</strong></div></div>
            <button class="btn btn-outline btn-sm" data-open-grp-dash="${esc(g.id)}">Dashboard</button>
          </div>`;
        }).join('')
      : '<div style="font-size:0.84rem;color:var(--ink-500);">अभी किसी Group से नहीं जुड़े हैं।</div>';

    const waHref = VedicBackend.buildWhatsAppVerifyUrl({ officialNumber: state.branding.officialWhatsApp, code: u.verificationCode, memberName: u.fullName, mainVpId: u.mainVpId });
    document.getElementById('wa-verify-card').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="font-size:1rem;color:var(--emerald-900);">Free Verification (₹0 Paid OTP)</h3>
        ${verifiedBadge}
      </div>
      <p style="font-size:0.8rem;color:var(--ink-500);margin-bottom:10px;">
        <strong>महत्वपूर्ण सुरक्षा स्पष्टीकरण:</strong> WhatsApp Deep Link (<code>wa.me</code>) अपने-आप Automatic Verification <strong>नहीं</strong> है। यूज़र अपने नंबर से कोड भेजता है, और Officer मैन्युअल जाँच कर सत्यापित करता है।
      </p>
      <div style="background:var(--ivory-100);padding:10px 12px;border-radius:10px;font-size:0.85rem;margin-bottom:12px;">
        Code: <strong>${esc(u.verificationCode)}</strong>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp पर कोड भेजें</a>
        <button class="btn btn-outline btn-sm" id="btn-toggle-wa-verify">${u.verificationStatus === 'verified' ? 'Pending करें (Demo)' : 'Officer Approve (Demo)'}</button>
      </div>`;
    document.getElementById('btn-toggle-wa-verify').onclick = () => {
      u.verificationStatus = u.verificationStatus === 'verified' ? 'pending_wa' : 'verified';
      commit(`Toggled member verification → ${u.verificationStatus}`);
      toast('सत्यापन स्थिति अपडेट हुई!');
    };

    const dynProf = state.dynamicProfileFields
      .filter((pf) => pf.enabled)
      .map((pf) => `<div class="form-group full"><label class="form-label">${esc(pf.label)}${pf.required ? ' *' : ''}</label><input class="form-control" name="pf_${esc(pf.key)}" value="${esc(u.profileExtras?.[pf.key] || '')}" ${pf.required ? 'required' : ''} /></div>`)
      .join('');

    document.getElementById('profile-form').innerHTML = `
      <div class="form-group full"><label class="form-label">पूरा नाम *</label><input class="form-control" id="prof-name" value="${esc(u.fullName)}" required /></div>
      <div class="form-group"><label class="form-label">WhatsApp नंबर (Private) *</label><input class="form-control" id="prof-wa" value="${esc(u.whatsapp)}" required /></div>
      <div class="form-group"><label class="form-label">वैकल्पिक PIN (Optional)</label><input class="form-control" id="prof-pin" type="password" maxlength="6" placeholder="4-6 अंक (जरूरी नहीं)" /></div>
      <div class="form-group"><label class="form-label">राज्य</label><input class="form-control" id="prof-state" value="${esc(u.state)}" /></div>
      <div class="form-group"><label class="form-label">जिला</label><input class="form-control" id="prof-district" value="${esc(u.district)}" /></div>
      <div class="form-group"><label class="form-label">ब्लॉक</label><input class="form-control" id="prof-block" value="${esc(u.block)}" /></div>
      <div class="form-group"><label class="form-label">ग्राम / पंचायत</label><input class="form-control" id="prof-village" value="${esc(u.village)}" /></div>
      ${dynProf}
      <div class="form-group full" style="display:flex;gap:8px;flex-direction:row;flex-wrap:wrap;margin-top:4px;">
        <button type="submit" class="btn btn-gold">प्रोफ़ाइल सहेजें</button>
        <button type="button" class="btn btn-outline" id="btn-gen-wa-code">नया Verification कोड</button>
      </div>`;
    document.getElementById('btn-gen-wa-code').onclick = () => {
      u.verificationCode = `VP-${Math.floor(100000 + Math.random() * 899999)}`;
      u.verificationStatus = 'pending_wa';
      commit('Generated new free verification code');
      toast(`नया कोड: ${u.verificationCode}`);
    };
  }

  function renderAdminWrapper() {
    VedicAdmin.render({ state, esc, commit, toast, showWelcomePopup, applyBranding, buildPopupMarkup, openRegisterModal, replaceState });
  }

  function renderArchitecture() {
    document.getElementById('arch-provider-cards').innerHTML = state.providerLimits.map((p) => `
      <div class="surface-card">
        <span class="badge badge-limited" style="margin-bottom:6px;">${esc(p.provider)}</span>
        <div style="font-weight:700;color:var(--emerald-900);margin-bottom:4px;font-size:0.86rem;">Plan Limit: ${esc(p.planLimit)}</div>
        <div style="font-size:0.78rem;color:var(--danger);font-weight:600;margin-bottom:4px;">Live Usage: ${esc(p.actualLiveUsage)}</div>
        <div style="font-size:0.75rem;color:var(--ink-500);">${esc(p.note)}</div>
      </div>`).join('');

    document.getElementById('feasibility-body').innerHTML = state.feasibilityMatrix.map((row) => {
      const cls = row.status === 'FREE' ? 'badge-free' : row.status === 'LIMITED FREE' ? 'badge-limited' : 'badge-paid';
      return `<tr><td><strong>${esc(row.feature)}</strong></td><td><span class="badge ${cls}">${esc(row.status)}</span></td><td>${esc(row.note)}</td></tr>`;
    }).join('');
  }

  function renderAll() {
    renderHome();
    renderGroups();
    renderListingsView();
    renderMedia();
    renderProfile();
    renderAdminWrapper();
    renderArchitecture();
    document.getElementById('notif-dot').style.display = state.notifications.some((n) => !n.read) ? 'block' : 'none';
  }

  /* ===================== NEW LISTING / VIDEO / NOTIFS ===================== */
  function openNewListingModal() {
    const grpOpts = state.groups.filter((g) => g.active).map((g) => `<option value="${esc(g.id)}">${esc(g.nameHi)}</option>`).join('');
    const catOpts = state.listingCategories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    const dynInputs = state.dynamicListingFields.map((f) => {
      if (f.type === 'select') {
        const opts = (f.options || ['निःशुल्क सेवा', 'लागत मूल्य पर']).map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
        return `<div class="form-group"><label class="form-label">${esc(f.label)}${f.required ? ' *' : ''}</label><select class="form-control" name="dyn_${esc(f.key)}" ${f.required ? 'required' : ''}>${opts}</select></div>`;
      }
      return `<div class="form-group"><label class="form-label">${esc(f.label)}${f.required ? ' *' : ''}</label><input class="form-control" type="${f.type === 'number' ? 'number' : 'text'}" name="dyn_${esc(f.key)}" ${f.required ? 'required' : ''} /></div>`;
    }).join('');

    openModal('+ नई Dynamic Listing जोड़ें', `
      <form id="new-listing-form" class="form-grid">
        <div class="form-group full"><label class="form-label">Group *</label><select class="form-control" id="nl-group">${grpOpts}</select></div>
        <div class="form-group full"><label class="form-label">शीर्षक *</label><input class="form-control" id="nl-title" required /></div>
        <div class="form-group"><label class="form-label">श्रेणी *</label><select class="form-control" id="nl-cat">${catOpts}</select></div>
        <div class="form-group"><label class="form-label">राज्य *</label><input class="form-control" id="nl-state" value="${esc(state.currentUser.state)}" required /></div>
        <div class="form-group"><label class="form-label">जिला *</label><input class="form-control" id="nl-dist" value="${esc(state.currentUser.district)}" required /></div>
        <div class="form-group"><label class="form-label">ग्राम *</label><input class="form-control" id="nl-vil" value="${esc(state.currentUser.village)}" required /></div>
        <div class="form-group full"><label class="form-label">विवरण *</label><textarea class="form-control" id="nl-desc" required></textarea></div>
        ${dynInputs}
        <div class="form-group full"><button type="submit" class="btn btn-gold">Listing Submit करें</button></div>
      </form>`, true);

    document.getElementById('new-listing-form').onsubmit = (e) => {
      e.preventDefault();
      const gId = document.getElementById('nl-group').value;
      const g = getGroup(gId);
      const custom = {};
      state.dynamicListingFields.forEach((f) => { const el = e.target.elements[`dyn_${f.key}`]; if (el) custom[f.key] = el.value.trim(); });
      const entry = {
        id: `lst-${Date.now()}`,
        order: state.listings.length + 1,
        active: true,
        groupId: gId,
        title: document.getElementById('nl-title').value.trim(),
        category: document.getElementById('nl-cat').value,
        state: document.getElementById('nl-state').value.trim(),
        district: document.getElementById('nl-dist').value.trim(),
        block: state.currentUser.block || 'Central',
        village: document.getElementById('nl-vil').value.trim(),
        lat: userGps ? userGps.lat : 22.7196 + (Math.random() - 0.5) * 3,
        lng: userGps ? userGps.lng : 75.8577 + (Math.random() - 0.5) * 3,
        locationVerified: !!userGps,
        status: g && g.requireApproval ? 'pending' : 'approved',
        description: document.getElementById('nl-desc').value.trim(),
        custom
      };
      state.listings.unshift(entry);
      if (g) g.listingsCount += 1;
      closeModal();
      commit(`Submitted listing: ${entry.title} (${entry.status})`);
      toast(entry.status === 'approved' ? 'Listing Publish हो गई!' : 'Listing Approval हेतु भेजी गई!');
      navigateTo('listings');
    };
  }

  function openAddVideoModal() {
    const grpOpts = state.groups.map((g) => `<option value="${esc(g.id)}">${esc(g.nameHi)}</option>`).join('');
    openModal('+ YouTube Video Link जोड़ें (₹0 Streaming)', `
      <form id="add-video-form" class="form-grid">
        <div class="form-group full"><label class="form-label">YouTube URL या Video ID *</label><input class="form-control" id="av-url" required placeholder="https://www.youtube.com/watch?v=..." /></div>
        <div class="form-group full"><label class="form-label">शीर्षक *</label><input class="form-control" id="av-title" required /></div>
        <div class="form-group"><label class="form-label">Group *</label><select class="form-control" id="av-group">${grpOpts}</select></div>
        <div class="form-group"><label class="form-label">Playlist</label><input class="form-control" id="av-playlist" value="सामान्य सत्र" /></div>
        <div class="form-group full"><label class="form-label">विवरण</label><textarea class="form-control" id="av-desc"></textarea></div>
        <div class="form-group full"><button type="submit" class="btn btn-gold">वीडियो लिस्ट करें</button></div>
      </form>`);
    document.getElementById('add-video-form').onsubmit = (e) => {
      e.preventDefault();
      const ytId = extractYouTubeId(document.getElementById('av-url').value);
      if (!ytId) return toast('मान्य YouTube लिंक या 11-अक्षर की Video ID डालें।');
      const title = document.getElementById('av-title').value.trim();
      state.videos.unshift({ id: `vid-${Date.now()}`, order: 1, groupId: document.getElementById('av-group').value, playlist: document.getElementById('av-playlist').value.trim(), youtubeId: ytId, title, desc: document.getElementById('av-desc').value.trim(), thumb: `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`, status: 'approved', active: true });
      closeModal();
      commit(`Added YouTube video: ${title}`);
      toast('YouTube वीडियो जुड़ गया!');
    };
  }

  function openNotificationsModal() {
    const html = state.notifications.map((n) => `
      <div style="padding:12px 14px;border-radius:12px;border:1px solid var(--ivory-200);background:${n.read ? 'var(--white)' : 'var(--gold-soft)'};margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;gap:8px;"><strong style="color:var(--emerald-900);font-size:0.9rem;">${esc(n.title)}</strong><span style="font-size:0.72rem;color:var(--ink-500);">${esc(n.time)}</span></div>
        <div style="font-size:0.72rem;color:var(--gold-700);margin-top:2px;">Target: ${esc(n.target || 'All')}</div>
        <p style="font-size:0.82rem;color:var(--ink-700);margin-top:4px;">${esc(n.body)}</p>
      </div>`).join('');
    openModal('In-App Notification Center', `${html}<button class="btn btn-outline btn-sm" id="btn-mark-all-read">सभी पढ़े हुए चिह्नित करें</button>`);
    document.getElementById('btn-mark-all-read').onclick = () => { state.notifications.forEach((n) => (n.read = true)); commit(); closeModal(); toast('सभी सूचनाएँ पढ़ी गईं।'); };
  }

  /* ===================== EVENTS ===================== */
  function bindEvents() {
    document.body.addEventListener('click', (e) => {
      const navEl = e.target.closest('[data-nav]');
      if (navEl) return navigateTo(navEl.getAttribute('data-nav'), navEl.getAttribute('data-admin-mod'));

      const admMod = e.target.closest('[data-adm-mod]');
      if (admMod) { VedicAdmin.setModule(admMod.getAttribute('data-adm-mod')); renderAdminWrapper(); return; }

      const grpDash = e.target.closest('[data-open-grp-dash]');
      if (grpDash) return openGroupDashboardModal(grpDash.getAttribute('data-open-grp-dash'));

      const grpSec = e.target.closest('[data-grp-sec-toggle]');
      if (grpSec) {
        const [gid, secKey] = grpSec.getAttribute('data-grp-sec-toggle').split(':');
        const g = getGroup(gid);
        if (g) { g.sections = g.sections || {}; g.sections[secKey] = !g.sections[secKey]; commit(`Group ${g.prefix} section "${secKey}" → ${g.sections[secKey]}`); openGroupDashboardModal(gid); }
        return;
      }

      const grpToggle = e.target.closest('[data-toggle-group]');
      if (grpToggle) {
        const id = grpToggle.getAttribute('data-toggle-group');
        const g = getGroup(id);
        if (!g) return;
        const idx = state.currentUser.joinedGroupIds.indexOf(id);
        if (idx >= 0) {
          state.currentUser.joinedGroupIds.splice(idx, 1);
          g.membersCount = Math.max(0, g.membersCount - 1);
          commit(`Left group: ${g.nameHi}`);
          toast(`आप "${g.nameHi}" से बाहर हो गए।`);
        } else {
          state.currentUser.joinedGroupIds.push(id);
          if (!state.currentUser.groupMemberIds[id]) state.currentUser.groupMemberIds[id] = `VPG-${g.prefix}-${Math.floor(1000 + Math.random() * 8999)}`;
          g.membersCount += 1;
          commit(`Joined group: ${g.nameHi} (${state.currentUser.groupMemberIds[id]})`);
          toast(`नई Membership ID: ${state.currentUser.groupMemberIds[id]}`);
        }
        return;
      }

      const filterBtn = e.target.closest('[data-filter-group]');
      if (filterBtn) { activeListingGroup = filterBtn.getAttribute('data-filter-group'); renderListingsView(); return; }

      const pinBtn = e.target.closest('[data-focus-pin]');
      if (pinBtn) {
        const l = state.listings.find((x) => x.id === pinBtn.getAttribute('data-focus-pin'));
        if (l && leafletMap) { leafletMap.setView([l.lat, l.lng], 11); toast(`Map केंद्रित: ${l.village}, ${l.district}`); }
        return;
      }

      const approveLst = e.target.closest('[data-approve-listing]');
      if (approveLst) {
        const l = state.listings.find((x) => x.id === approveLst.getAttribute('data-approve-listing'));
        if (l) { l.status = 'approved'; commit(`Approved listing: ${l.title}`); toast('Listing Approved!'); }
        return;
      }

      const delLst = e.target.closest('[data-del-listing]');
      if (delLst) { state.listings = state.listings.filter((x) => x.id !== delLst.getAttribute('data-del-listing')); commit('Deleted listing'); return; }

      const moveLst = e.target.closest('[data-lst-move]');
      if (moveLst) {
        const [iStr, dStr] = moveLst.getAttribute('data-lst-move').split(':');
        const i = Number(iStr), j = i + Number(dStr);
        if (j >= 0 && j < state.listings.length) { [state.listings[i], state.listings[j]] = [state.listings[j], state.listings[i]]; commit('Reordered listings'); }
        return;
      }

      const moveVid = e.target.closest('[data-vid-move]');
      if (moveVid) {
        const [iStr, dStr] = moveVid.getAttribute('data-vid-move').split(':');
        const i = Number(iStr), j = i + Number(dStr);
        if (j >= 0 && j < state.videos.length) { [state.videos[i], state.videos[j]] = [state.videos[j], state.videos[i]]; commit('Reordered videos'); }
        return;
      }

      const vidCard = e.target.closest('[data-play-video]');
      if (vidCard) {
        const v = state.videos.find((x) => x.id === vidCard.getAttribute('data-play-video'));
        if (v) openModal(v.title, `<div style="position:relative;aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden;margin-bottom:14px;"><iframe width="100%" height="100%" src="https://www.youtube.com/embed/${esc(v.youtubeId)}?autoplay=1&rel=0" frameborder="0" allowfullscreen></iframe></div><p style="font-size:0.86rem;color:var(--ink-700);margin-bottom:12px;">${esc(v.desc)}</p><a class="btn btn-emerald btn-sm" href="https://www.youtube.com/watch?v=${esc(v.youtubeId)}" target="_blank" rel="noopener noreferrer">Go to YouTube ↗</a>`, true);
        return;
      }

      const medTab = e.target.closest('[data-media-tab]');
      if (medTab) return switchMediaTab(medTab.getAttribute('data-media-tab'));

      const docShare = e.target.closest('[data-share-doc]');
      if (docShare) { navigator.clipboard?.writeText(docShare.getAttribute('data-share-doc')).catch(() => {}); return toast('Document शीर्षक Share हेतु कॉपी हुआ!'); }

      const docBtn = e.target.closest('[data-demo-doc]');
      if (docBtn) return toast(`Phase 1 Demo: "${docBtn.getAttribute('data-demo-doc')}" — Live PDF Supabase Storage से Phase 2 में जुड़ेगा।`);

      const toggleAppr = e.target.closest('[data-toggle-grp-approval]');
      if (toggleAppr) { const g = getGroup(toggleAppr.getAttribute('data-toggle-grp-approval')); if (g) { g.requireApproval = !g.requireApproval; commit(`Group ${g.prefix} mode → ${g.requireApproval ? 'Approval' : 'Direct'}`); } return; }

      const verMem = e.target.closest('[data-adm-verify-mem]');
      if (verMem) { const m = state.members.find((x) => x.id === verMem.getAttribute('data-adm-verify-mem')); if (m) { m.verificationStatus = m.verificationStatus === 'verified' ? 'pending_wa' : 'verified'; commit(`Member ${m.mainVpId} verification → ${m.verificationStatus}`); } return; }

      const delOff = e.target.closest('[data-adm-del-off]');
      if (delOff) { state.officers = state.officers.filter((x) => x.id !== delOff.getAttribute('data-adm-del-off')); commit('Removed officer'); return; }

      const togLoc = e.target.closest('[data-toggle-loc-verify]');
      if (togLoc) { const l = state.locations.find((x) => x.id === togLoc.getAttribute('data-toggle-loc-verify')); if (l) { l.verified = !l.verified; commit(`Location ${l.code} verified → ${l.verified}`); } return; }

      const reqPf = e.target.closest('[data-toggle-pf-req]');
      if (reqPf) { const p = state.dynamicProfileFields.find((x) => x.id === reqPf.getAttribute('data-toggle-pf-req')); if (p) { p.required = !p.required; commit(`Profile field ${p.key} required → ${p.required}`); } return; }

      const reqFld = e.target.closest('[data-toggle-field-req]');
      if (reqFld) { const f = state.dynamicListingFields.find((x) => x.id === reqFld.getAttribute('data-toggle-field-req')); if (f) { f.required = !f.required; commit(`Field ${f.label} required → ${f.required}`); } return; }

      const delFld = e.target.closest('[data-del-field]');
      if (delFld) { state.dynamicListingFields = state.dynamicListingFields.filter((x) => x.id !== delFld.getAttribute('data-del-field')); commit('Removed dynamic listing field'); return; }

      const delCat = e.target.closest('[data-del-cat]');
      if (delCat) { state.listingCategories.splice(Number(delCat.getAttribute('data-del-cat')), 1); commit('Deleted listing category'); return; }

      const delMed = e.target.closest('[data-del-media]');
      if (delMed) { state.mediaAlbums = state.mediaAlbums.filter((x) => x.id !== delMed.getAttribute('data-del-media')); commit('Removed media item'); return; }

      const permBtn = e.target.closest('[data-off-perm]');
      if (permBtn) {
        const [offId, pKey] = permBtn.getAttribute('data-off-perm').split(':');
        const o = state.officers.find((x) => x.id === offId);
        if (o) { o.perms[pKey] = !o.perms[pKey]; commit(`Officer ${o.name} perm ${pKey} → ${o.perms[pKey]}`); }
        return;
      }

      const loadDes = e.target.closest('[data-load-design]');
      if (loadDes) {
        const d = state.popupDesigns.find((x) => x.id === loadDes.getAttribute('data-load-design'));
        if (d) { state.popupConfig = { ...state.popupConfig, ...d, designName: d.name }; commit(`Loaded popup design: ${d.name}`); toast(`Design "${d.name}" लोड हुआ!`); }
        return;
      }

      const delDes = e.target.closest('[data-del-design]');
      if (delDes) { state.popupDesigns = state.popupDesigns.filter((x) => x.id !== delDes.getAttribute('data-del-design')); commit('Deleted saved popup design'); }
    });

    document.body.addEventListener('change', (e) => {
      const grpSw = e.target.closest('[data-toggle-grp-active]');
      if (grpSw) { const g = getGroup(grpSw.getAttribute('data-toggle-grp-active')); if (g) { g.active = grpSw.checked; commit(`Group ${g.prefix} active → ${g.active}`); } return; }

      const lstSw = e.target.closest('[data-toggle-lst-active]');
      if (lstSw) { const l = state.listings.find((x) => x.id === lstSw.getAttribute('data-toggle-lst-active')); if (l) { l.active = lstSw.checked; commit(`Listing ${l.title} active → ${l.active}`); } return; }

      const vidSw = e.target.closest('[data-toggle-vid-active]');
      if (vidSw) { const v = state.videos.find((x) => x.id === vidSw.getAttribute('data-toggle-vid-active')); if (v) { v.active = vidSw.checked; commit(`Video ${v.title} active → ${v.active}`); } return; }

      const psSw = e.target.closest('[data-toggle-plat-sec]');
      if (psSw) { const k = psSw.getAttribute('data-toggle-plat-sec'); state.platformSections[k] = psSw.checked; commit(`Section ${k} → ${psSw.checked}`); return; }

      const pfSw = e.target.closest('[data-toggle-pf-on]');
      if (pfSw) { const p = state.dynamicProfileFields.find((x) => x.id === pfSw.getAttribute('data-toggle-pf-on')); if (p) { p.enabled = pfSw.checked; commit(`Profile field ${p.key} enabled → ${p.enabled}`); } return; }

      const nsSw = e.target.closest('[data-toggle-ns]');
      if (nsSw) { const k = nsSw.getAttribute('data-toggle-ns'); state.notifSettings[k] = nsSw.checked; commit(`Notification channel ${k} → ${nsSw.checked}`); return; }

      const gsSw = e.target.closest('[data-toggle-gs]');
      if (gsSw) { const k = gsSw.getAttribute('data-toggle-gs'); state.globalSettings[k] = gsSw.checked; commit(`Global setting ${k} → ${gsSw.checked}`); }
    });

    document.getElementById('listing-search-input').addEventListener('input', (e) => { activeListingSearch = e.target.value; renderListingsView(); });
    document.getElementById('listing-cat-filter').addEventListener('change', (e) => { activeListingCat = e.target.value; renderListingsView(); });

    document.getElementById('photo-compress-input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      const out = document.getElementById('photo-compress-result');
      if (!file) return;
      try {
        const res = await VedicImageCompress.compress(file, { maxWidth: 1200, targetKb: 180 });
        out.textContent = `✓ ${res.originalKb} KB → ${res.sizeKb} KB WebP (${res.width}×${res.height})`;
        toast(`फोटो कंप्रेस हुआ: ${res.sizeKb} KB!`);
      } catch (err) {
        out.textContent = err.message;
      }
    });

    document.getElementById('profile-form').onsubmit = (e) => {
      e.preventDefault();
      const u = state.currentUser;
      u.fullName = document.getElementById('prof-name').value.trim();
      u.whatsapp = document.getElementById('prof-wa').value.trim();
      u.state = document.getElementById('prof-state').value.trim();
      u.district = document.getElementById('prof-district').value.trim();
      u.block = document.getElementById('prof-block').value.trim();
      u.village = document.getElementById('prof-village').value.trim();
      state.dynamicProfileFields.forEach((pf) => {
        const el = e.target.elements[`pf_${pf.key}`];
        if (el) { u.profileExtras = u.profileExtras || {}; u.profileExtras[pf.key] = el.value.trim(); }
      });
      commit(`Updated profile: ${u.fullName}`);
      toast('प्रोफ़ाइल सहेजा गया!');
    };

    document.getElementById('generic-modal-close').onclick = closeModal;
    document.getElementById('generic-modal').addEventListener('click', (e) => { if (e.target.id === 'generic-modal') closeModal(); });
    document.getElementById('welcome-backdrop').addEventListener('click', (e) => { if (e.target.id === 'welcome-backdrop') { e.target.classList.remove('open'); document.getElementById('welcome-popup-mount').innerHTML = ''; } });

    document.getElementById('btn-show-popup-side').onclick = () => showWelcomePopup(true);
    document.getElementById('btn-replay-popup').onclick = () => showWelcomePopup(true);
    document.getElementById('btn-open-notifications').onclick = openNotificationsModal;
    document.getElementById('btn-new-listing').onclick = openNewListingModal;
    document.getElementById('btn-submit-video').onclick = openAddVideoModal;
    document.getElementById('btn-open-register').onclick = openRegisterModal;
    document.getElementById('btn-short-clip-info').onclick = () => openModal('Direct Short Video Upload सीमा', '<p style="font-size:0.86rem;color:var(--ink-700);">Supabase Free Storage की कुल सीमा <strong>1 GB</strong> है (कोई Unlimited Storage नहीं)। इसलिए Direct Upload केवल <strong>≤ 5 MB शॉर्ट क्लिप</strong> तक सीमित रखा गया है। सभी मुख्य व लंबे वीडियो हमेशा <strong>YouTube Embed</strong> से जोड़े जाएँगे।</p>');

    document.getElementById('btn-push-test').onclick = () => {
      if (!('Notification' in window)) return toast('इस ब्राउज़र में Web Push उपलब्ध नहीं है।');
      Notification.requestPermission().then((p) => toast(`Browser Push Permission: ${p} (Phase 2 में VAPID/FCM से लाइव होगा)`));
    };

    document.getElementById('btn-find-nearby').onclick = () => {
      if (!navigator.geolocation) return toast('GPS उपलब्ध नहीं है।');
      navigator.geolocation.getCurrentPosition(
        (pos) => { userGps = { lat: pos.coords.latitude, lng: pos.coords.longitude }; renderListingsView(); if (leafletMap) leafletMap.setView([userGps.lat, userGps.lng], 8); toast('GPS मिल गया! दूरी के अनुसार क्रमबद्ध।'); },
        () => { userGps = { lat: 22.7196, lng: 75.8577 }; renderListingsView(); if (leafletMap) leafletMap.setView([userGps.lat, userGps.lng], 6); toast('GPS अनुपलब्ध — डेमो केंद्र (इंदौर) से दूरी दिखाई गई।'); }
      );
    };

    document.getElementById('btn-reset-demo').onclick = () => {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem('vp_pop_sess');
      localStorage.removeItem('vp_pop_ever');
      localStorage.removeItem('vp_pop_day');
      state = loadState();
      applyBranding();
      renderAll();
      toast('Demo डेटा रीसेट हो गया।');
    };
  }

  function setupPwa() {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById('btn-install-pwa');
      btn.style.display = 'inline-flex';
      btn.onclick = async () => { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; btn.style.display = 'none'; };
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateIcons();
    applyBranding();
    renderAll();
    bindEvents();
    setupPwa();
    setTimeout(() => showWelcomePopup(false), 320);
  });
})();
