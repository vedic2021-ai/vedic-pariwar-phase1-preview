/* ============================================================================
   VEDIC PARIWAR — 17-Module Main Admin Studio Renderer & Handlers
   Handles ALL 17 modules requested in Final Phase 1 Spec
   ============================================================================ */

window.VedicAdmin = (function () {
  'use strict';

  const MODULES = [
    { id: 'overview', ico: '📊', title: '1. Dashboard Overview', sub: 'KPIs & त्वरित नियंत्रण' },
    { id: 'groups', ico: '🌿', title: '2. Groups Management', sub: 'SHG, Gaushala, JAI GOUMATA' },
    { id: 'members', ico: '👥', title: '3. Members Management', sub: 'Search, Verify, Duplicate' },
    { id: 'officers', ico: '🎖️', title: '4. Officer Management', sub: 'National → Village' },
    { id: 'locations', ico: '📍', title: '5. Location Management', sub: '6-Level Hierarchy & Verify' },
    { id: 'sections', ico: '🧩', title: '6. Dynamic Sections', sub: 'Site & Profile Fields' },
    { id: 'listings', ico: '📋', title: '7. Posts & Listings', sub: 'Fields, Order, Approve' },
    { id: 'media', ico: '🖼️', title: '8. Media Gallery', sub: 'Albums & 1 GB Cap' },
    { id: 'videos', ico: '▶️', title: '9. YouTube Videos', sub: 'Order, Approve, Roles' },
    { id: 'popup', ico: '✨', title: '10. Welcome Popup', sub: 'Studio, Designs, Preview' },
    { id: 'notifications', ico: '🔔', title: '11. Notifications', sub: 'Send & ON/OFF Channels' },
    { id: 'permissions', ico: '🔐', title: '12. Permissions Matrix', sub: '9 Granular Flags' },
    { id: 'reports', ico: '📈', title: '13. Reports & Analytics', sub: 'Group & District Charts' },
    { id: 'usage', ico: '🛡️', title: '14. Free Usage Monitor', sub: 'Zero-Billing Safe Stop' },
    { id: 'audit', ico: '📜', title: '15. Audit Logs', sub: 'Immutable Action Trail' },
    { id: 'backup', ico: '💾', title: '16. Backup & Recovery', sub: 'JSON, CSV & Restore' },
    { id: 'settings', ico: '⚙️', title: '17. Global Settings', sub: 'Branding & Zero-Cost Lock' }
  ];

  const PERM_LABELS = {
    members: 'Members',
    posts: 'Posts',
    listings: 'Listings',
    approval: 'Approval',
    media: 'Media',
    videos: 'Videos',
    notifications: 'Notify',
    reports: 'Reports',
    regional: 'AreaLock'
  };

  let activeMod = 'overview';
  let previewMode = 'desktop';

  function setModule(modId) {
    if (MODULES.some((m) => m.id === modId)) activeMod = modId;
  }

  function render(ctx) {
    const { state, esc } = ctx;
    const grid = document.getElementById('admin-module-grid');
    const body = document.getElementById('admin-module-body');
    if (!grid || !body) return;

    grid.innerHTML = MODULES.map(
      (m) => `
      <button type="button" class="admin-mod-card ${activeMod === m.id ? 'active' : ''}" data-adm-mod="${m.id}">
        <span class="admin-mod-ico">${m.ico}</span>
        <span class="admin-mod-title">${esc(m.title)}</span>
        <span class="admin-mod-sub">${esc(m.sub)}</span>
      </button>`
    ).join('');

    switch (activeMod) {
      case 'overview': body.innerHTML = renderOverview(ctx); break;
      case 'groups': body.innerHTML = renderGroups(ctx); break;
      case 'members': body.innerHTML = renderMembers(ctx); break;
      case 'officers': body.innerHTML = renderOfficers(ctx); break;
      case 'locations': body.innerHTML = renderLocations(ctx); break;
      case 'sections': body.innerHTML = renderSections(ctx); break;
      case 'listings': body.innerHTML = renderListings(ctx); break;
      case 'media': body.innerHTML = renderMedia(ctx); break;
      case 'videos': body.innerHTML = renderVideos(ctx); break;
      case 'popup': body.innerHTML = renderPopupStudio(ctx); break;
      case 'notifications': body.innerHTML = renderNotifications(ctx); break;
      case 'permissions': body.innerHTML = renderPermissions(ctx); break;
      case 'reports': body.innerHTML = renderReports(ctx); break;
      case 'usage': body.innerHTML = renderUsage(ctx); break;
      case 'audit': body.innerHTML = renderAudit(ctx); break;
      case 'backup': body.innerHTML = renderBackup(ctx); break;
      case 'settings': body.innerHTML = renderSettings(ctx); break;
      default: body.innerHTML = renderOverview(ctx);
    }

    bindModuleForms(ctx);
    if (activeMod === 'popup') {
      updateLivePreview(ctx);
    }
  }

  function renderOverview({ state, esc }) {
    const pendingLst = state.listings.filter((l) => l.status === 'pending').length;
    const pendingMem = state.members.filter((m) => m.verificationStatus !== 'verified').length;
    const activeGrps = state.groups.filter((g) => g.active).length;
    return `
      <div class="stats-row">
        <div class="stat-card"><div class="stat-icon">🌿</div><div><div class="stat-value">${activeGrps} / ${state.groups.length}</div><div class="stat-label">सक्रिय Groups</div></div></div>
        <div class="stat-card"><div class="stat-icon green">👥</div><div><div class="stat-value">${state.members.length}</div><div class="stat-label">पंजीकृत Demo Members</div></div></div>
        <div class="stat-card"><div class="stat-icon">⏳</div><div><div class="stat-value">${pendingLst + pendingMem}</div><div class="stat-label">Pending Approvals</div></div></div>
        <div class="stat-card"><div class="stat-icon green">₹0</div><div><div class="stat-value">${state.globalSettings.strictZeroCostLock ? 'LOCKED' : 'OPEN'}</div><div class="stat-label">Zero-Cost Guard</div></div></div>
      </div>
      <div class="surface-card">
        <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:8px;">मुख्य स्थिति (Honest Phase 1 Status)</h3>
        <p style="font-size:0.86rem;color:var(--ink-700);margin-bottom:12px;">
          ऊपर दिए गए सभी <strong>17 Admin Modules</strong> लोकल ब्राउज़र में कार्यशील हैं। लाइव PostgreSQL DB, Auth और RLS Policies <strong>Phase 2</strong> में आपकी लिखित अनुमति मिलने पर जुड़ेंगे।
        </p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-gold btn-sm" data-adm-mod="popup">Welcome Popup Studio खोलें</button>
          <button class="btn btn-outline btn-sm" data-adm-mod="permissions">9-Permission RBAC देखें</button>
          <button class="btn btn-outline btn-sm" data-adm-mod="usage">Free Usage Monitor</button>
          <button class="btn btn-emerald btn-sm" data-adm-mod="backup">JSON/CSV Backup</button>
        </div>
      </div>`;
  }

  function renderGroups({ state, esc }) {
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">+ नया Group बनाएँ</h3>
          <form id="adm-create-group-form" class="form-grid">
            <div class="form-group full"><label class="form-label">Group नाम (हिंदी) *</label><input class="form-control" id="ag-name" required placeholder="जैसे: महिला कृषि सखी समूह" /></div>
            <div class="form-group"><label class="form-label">ID Prefix (2-5 अक्षर) *</label><input class="form-control" id="ag-prefix" maxlength="5" required placeholder="KRS" /></div>
            <div class="form-group"><label class="form-label">प्रभारी Officer</label><input class="form-control" id="ag-lead" placeholder="श्रीमती अनीता शर्मा" /></div>
            <div class="form-group full"><label class="form-label">विवरण *</label><textarea class="form-control" id="ag-desc" required></textarea></div>
            <div class="form-group full"><button type="submit" class="btn btn-gold">Group बनाएँ</button></div>
          </form>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">मौजूदा Groups नियंत्रण (Activate / Sections)</h3>
          ${state.groups.map((g) => `
            <div class="toggle-row">
              <div>
                <strong style="color:var(--emerald-900);">${esc(g.nameHi)}</strong>
                <div style="font-size:0.75rem;color:var(--ink-500);">Prefix: ${esc(g.prefix)} • ${g.membersCount} सदस्य • ${g.requireApproval ? 'Approval Mode' : 'Direct Publish'}</div>
              </div>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm" data-open-grp-dash="${esc(g.id)}">Dashboard</button>
                <button class="btn btn-outline btn-sm" data-toggle-grp-approval="${esc(g.id)}">${g.requireApproval ? 'Approval' : 'Direct'}</button>
                <label class="switch"><input type="checkbox" data-toggle-grp-active="${esc(g.id)}" ${g.active ? 'checked' : ''} /><span class="slider"></span></label>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderMembers({ state, esc }) {
    return `
      <div class="surface-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <div>
            <h3 style="font-size:1rem;color:var(--emerald-900);">Members Directory (Private Admin View)</h3>
            <p style="font-size:0.78rem;color:var(--ink-500);">पब्लिक व्यू में WhatsApp नंबर छिपा (masked) रहता है। Admin यहाँ से Verify/Suspend कर सकता है।</p>
          </div>
          <button class="btn btn-gold btn-sm" id="adm-btn-new-mem">+ नया Member Demo</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Main ID</th><th>नाम</th><th>WhatsApp (Private)</th><th>क्षेत्र</th><th>Groups</th><th>स्थिति</th><th>कार्य</th></tr></thead>
            <tbody>
              ${state.members.map((m) => `
                <tr>
                  <td><strong>${esc(m.mainVpId)}</strong></td>
                  <td>${esc(m.fullName)}</td>
                  <td>${esc(m.whatsapp)}</td>
                  <td>${esc(m.village)}, ${esc(m.district)}</td>
                  <td>${m.joinedGroupIds.length}</td>
                  <td><span class="badge ${m.verificationStatus === 'verified' ? 'badge-free' : 'badge-limited'}">${esc(m.verificationStatus)}</span></td>
                  <td><button class="btn btn-outline btn-sm" data-adm-verify-mem="${esc(m.id)}">${m.verificationStatus === 'verified' ? 'Pending' : 'Verify'}</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderOfficers({ state, esc }) {
    const grpOpts = `<option value="All Groups">All Groups</option>` + state.groups.map((g) => `<option value="${esc(g.name)}">${esc(g.nameHi)}</option>`).join('');
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">+ Officer नियुक्त करें</h3>
          <form id="adm-add-officer-form" class="form-grid">
            <div class="form-group full"><label class="form-label">अधिकारी का नाम *</label><input class="form-control" id="ao-name" required /></div>
            <div class="form-group"><label class="form-label">स्तर (Hierarchy) *</label>
              <select class="form-control" id="ao-level">
                <option value="National:0">National</option>
                <option value="State:1">State</option>
                <option value="District:2">District</option>
                <option value="Block:3">Block</option>
                <option value="Panchayat:4">Panchayat</option>
                <option value="Village:5">Village</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Group दायरा</label><select class="form-control" id="ao-group">${grpOpts}</select></div>
            <div class="form-group full"><label class="form-label">क्षेत्र नाम (जैसे: उज्जैन जिला) *</label><input class="form-control" id="ao-area" required /></div>
            <div class="form-group full"><button type="submit" class="btn btn-gold">Officer जोड़ें</button></div>
          </form>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">6-Level Officer Hierarchy</h3>
          <div class="hierarchy-list">
            ${state.officers.map((o) => `
              <div class="hier-node" data-depth="${o.depth}">
                <div>
                  <span class="badge badge-gold">${esc(o.level)}</span>
                  <strong style="margin-left:6px;color:var(--emerald-900);">${esc(o.name)}</strong>
                  <div style="font-size:0.75rem;color:var(--ink-500);">${esc(o.area)} • ${esc(o.groupName)}</div>
                </div>
                <button class="btn btn-danger btn-sm" data-adm-del-off="${esc(o.id)}">हटाएँ</button>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderLocations({ state, esc }) {
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">+ Location जोड़ें (Nominatim Cache Safe)</h3>
          <form id="adm-add-loc-form" class="form-grid">
            <div class="form-group"><label class="form-label">स्तर</label>
              <select class="form-control" id="al-level">
                <option value="State:1">State</option>
                <option value="District:2">District</option>
                <option value="Block:3">Block</option>
                <option value="Panchayat:4">Panchayat</option>
                <option value="Village:5">Village</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Path Code *</label><input class="form-control" id="al-code" required placeholder="IN/MP/UJJ" /></div>
            <div class="form-group full"><label class="form-label">नाम (हिंदी/अंग्रेज़ी) *</label><input class="form-control" id="al-name" required placeholder="उज्जैन जिला (Ujjain)" /></div>
            <div class="form-group full"><button type="submit" class="btn btn-gold">Location जोड़ें</button></div>
          </form>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">National → Village Tree</h3>
          <div class="hierarchy-list">
            ${state.locations.map((loc) => `
              <div class="hier-node" data-depth="${loc.depth}">
                <div>
                  <span class="badge badge-emerald">${esc(loc.level)}</span>
                  <strong style="margin-left:6px;color:var(--emerald-900);">${esc(loc.name)}</strong>
                  <div style="font-size:0.74rem;color:var(--ink-500);">Code: <code>${esc(loc.code)}</code></div>
                </div>
                <button class="badge ${loc.verified ? 'badge-free' : 'badge-limited'}" style="border:0;cursor:pointer;" data-toggle-loc-verify="${esc(loc.id)}">
                  ${loc.verified ? '✓ Verified' : 'Verify करें'}
                </button>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderSections({ state, esc }) {
    const secLabels = {
      groupsHub: 'Groups Hub Section',
      listingsAndMap: 'Listings & OpenStreetMap',
      youtubeGallery: 'YouTube Video Gallery',
      mediaGallery: 'Photo Gallery & Albums',
      documents: 'PDF & Documents',
      digitalIdCard: 'Digital ID Card',
      browserPushDemo: 'Browser Push Notification Option'
    };
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Platform Sections ON/OFF</h3>
          ${Object.entries(secLabels).map(([k, lbl]) => `
            <div class="toggle-row">
              <strong>${lbl}</strong>
              <label class="switch"><input type="checkbox" data-toggle-plat-sec="${k}" ${state.platformSections[k] ? 'checked' : ''} /><span class="slider"></span></label>
            </div>`).join('')}
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Dynamic Member Profile Fields</h3>
          ${state.dynamicProfileFields.map((pf) => `
            <div class="toggle-row">
              <div>
                <strong>${esc(pf.label)}</strong>
                <div style="font-size:0.74rem;color:var(--ink-500);">Key: <code>${esc(pf.key)}</code></div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <button class="badge ${pf.required ? 'badge-gold' : 'badge-emerald'}" style="border:0;cursor:pointer;" data-toggle-pf-req="${esc(pf.id)}">${pf.required ? 'Required' : 'Optional'}</button>
                <label class="switch"><input type="checkbox" data-toggle-pf-on="${esc(pf.id)}" ${pf.enabled ? 'checked' : ''} /><span class="slider"></span></label>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderListings({ state, esc }) {
    const grpOpts = `<option value="all">All Groups</option>` + state.groups.map((g) => `<option value="${esc(g.id)}">${esc(g.nameHi)}</option>`).join('');
    return `
      <div class="grid-2" style="align-items:start;margin-bottom:18px;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">+ Dynamic Listing Field जोड़ें</h3>
          <form id="adm-add-field-form" class="form-grid">
            <div class="form-group full"><label class="form-label">Field Label *</label><input class="form-control" id="af-label" required placeholder="जैसे: संपर्क समय / फोटो" /></div>
            <div class="form-group"><label class="form-label">Type</label>
              <select class="form-control" id="af-type">
                <option value="text">Text</option>
                <option value="number">Number</option>
                <option value="select">Dropdown</option>
                <option value="photo">Photo</option>
                <option value="document">Document</option>
                <option value="location">Location</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Group Scope</label><select class="form-control" id="af-grp">${grpOpts}</select></div>
            <div class="form-group full"><label style="display:flex;gap:8px;align-items:center;font-size:0.85rem;font-weight:600;"><input type="checkbox" id="af-req" /> Required (अनिवार्य)</label></div>
            <div class="form-group full"><button type="submit" class="btn btn-gold">Field जोड़ें</button></div>
          </form>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Active Dynamic Listing Fields</h3>
          ${state.dynamicListingFields.map((f) => `
            <div class="toggle-row">
              <div><strong>${esc(f.label)}</strong><div style="font-size:0.74rem;color:var(--ink-500);">${esc(f.type)} • Scope: ${esc(f.groupId)}</div></div>
              <div style="display:flex;gap:6px;">
                <button class="badge ${f.required ? 'badge-gold' : 'badge-emerald'}" style="border:0;cursor:pointer;" data-toggle-field-req="${esc(f.id)}">${f.required ? 'Required' : 'Optional'}</button>
                <button class="btn btn-danger btn-sm" data-del-field="${esc(f.id)}">✕</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
      <div class="surface-card">
        <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Listing Categories</h3>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
          ${state.listingCategories.map((c, i) => `<span class="badge badge-gold">${esc(c)} <button style="border:0;background:transparent;cursor:pointer;font-weight:700;" data-del-cat="${i}">×</button></span>`).join('')}
        </div>
        <form id="adm-add-cat-form" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
          <input class="form-control" id="ac-name" style="max-width:260px;" required placeholder="नई श्रेणी जोड़ें..." />
          <button type="submit" class="btn btn-emerald btn-sm">+ Category</button>
        </form>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Order</th><th>शीर्षक</th><th>श्रेणी</th><th>स्थिति</th><th>ON/OFF</th><th>कार्य</th></tr></thead>
            <tbody>
              ${state.listings.map((l, idx) => `
                <tr>
                  <td><button class="btn btn-outline btn-sm" data-lst-move="${idx}:-1">↑</button> <button class="btn btn-outline btn-sm" data-lst-move="${idx}:1">↓</button></td>
                  <td><strong>${esc(l.title)}</strong></td>
                  <td>${esc(l.category)}</td>
                  <td><span class="badge ${l.status === 'approved' ? 'badge-free' : 'badge-limited'}">${esc(l.status)}</span></td>
                  <td><label class="switch"><input type="checkbox" data-toggle-lst-active="${esc(l.id)}" ${l.active !== false ? 'checked' : ''} /><span class="slider"></span></label></td>
                  <td>${l.status === 'pending' ? `<button class="btn btn-gold btn-sm" data-approve-listing="${esc(l.id)}">Approve</button>` : ''} <button class="btn btn-danger btn-sm" data-del-listing="${esc(l.id)}">Delete</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderMedia({ state, esc }) {
    return `
      <div class="surface-card">
        <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:6px;">Media Gallery & Storage Guard</h3>
        <p style="font-size:0.82rem;color:var(--ink-500);margin-bottom:14px;">Supabase Free Storage: <strong>1 GB कुल (No Card)</strong> — कोई Unlimited Storage दावा नहीं। Photo Compression ≤ 200 KB अनुशंसित।</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>शीर्षक</th><th>Album</th><th>आकार</th><th>स्थिति</th><th>कार्य</th></tr></thead>
            <tbody>
              ${state.mediaAlbums.map((m) => `
                <tr>
                  <td><strong>${esc(m.title)}</strong></td>
                  <td>${esc(m.album)}</td>
                  <td>${esc(m.sizeKb || 160)} KB</td>
                  <td><span class="badge ${m.status === 'approved' ? 'badge-free' : 'badge-limited'}">${esc(m.status)}</span></td>
                  <td><button class="btn btn-danger btn-sm" data-del-media="${esc(m.id)}">Delete</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderVideos({ state, esc }) {
    const vp = state.videoRolePolicy;
    return `
      <div class="surface-card" style="margin-bottom:16px;">
        <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:8px;">Video Role Policy & Copyright Rules</h3>
        <div class="form-grid">
          <div class="form-group"><span class="form-label">Submit कौन कर सकता है</span><div class="kv-tag">${esc(vp.submitRole)}</div></div>
          <div class="form-group"><span class="form-label">Direct Upload (≤5 MB clip)</span><div class="kv-tag">${esc(vp.uploadRole)}</div></div>
          <div class="form-group"><span class="form-label">Approve कौन करेगा</span><div class="kv-tag">${esc(vp.approveRole)}</div></div>
          <div class="form-group"><span class="form-label">Publish नियंत्रण</span><div class="kv-tag">${esc(vp.publishRole)}</div></div>
        </div>
      </div>
      <div class="surface-card">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Order</th><th>शीर्षक</th><th>YouTube ID</th><th>ON/OFF</th><th>स्थिति</th></tr></thead>
            <tbody>
              ${state.videos.map((v, idx) => `
                <tr>
                  <td><button class="btn btn-outline btn-sm" data-vid-move="${idx}:-1">↑</button> <button class="btn btn-outline btn-sm" data-vid-move="${idx}:1">↓</button></td>
                  <td><strong>${esc(v.title)}</strong></td>
                  <td><code>${esc(v.youtubeId)}</code></td>
                  <td><label class="switch"><input type="checkbox" data-toggle-vid-active="${esc(v.id)}" ${v.active ? 'checked' : ''} /><span class="slider"></span></label></td>
                  <td><span class="badge badge-free">${esc(v.status)}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderPopupStudio({ state, esc }) {
    const p = state.popupConfig;
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <div class="toggle-row" style="padding-top:0;">
            <div>
              <strong style="color:var(--emerald-900);">Welcome Popup ON/OFF</strong>
              <div style="font-size:0.75rem;color:var(--ink-500);">स्थिति: <span class="badge ${p.published ? 'badge-free' : 'badge-limited'}">${p.published ? 'PUBLISHED' : 'DRAFT / UNPUBLISHED'}</span></div>
            </div>
            <label class="switch"><input type="checkbox" id="pop-enabled" ${p.enabled ? 'checked' : ''} /><span class="slider"></span></label>
          </div>
          <div class="form-grid" style="margin-top:12px;">
            <div class="form-group full"><label class="form-label">Design Name</label><input class="form-control" id="pop-design-name" value="${esc(p.designName || '')}" /></div>
            <div class="form-group full"><label class="form-label">Headline</label><input class="form-control" id="pop-headline" value="${esc(p.headline)}" /></div>
            <div class="form-group full"><label class="form-label">Welcome Message</label><textarea class="form-control" id="pop-message">${esc(p.message)}</textarea></div>
            <div class="form-group"><label class="form-label">Primary Button</label><input class="form-control" id="pop-btn1" value="${esc(p.primaryBtnText)}" /></div>
            <div class="form-group"><label class="form-label">Secondary Button</label><input class="form-control" id="pop-btn2" value="${esc(p.secondaryBtnText)}" /></div>
            <div class="form-group"><label class="form-label">Background Theme</label>
              <select class="form-control" id="pop-theme">
                <option value="emerald" ${p.theme === 'emerald' ? 'selected' : ''}>Royal Emerald</option>
                <option value="ivory" ${p.theme === 'ivory' ? 'selected' : ''}>Warm Ivory</option>
                <option value="saffron" ${p.theme === 'saffron' ? 'selected' : ''}>Deep Vedic Saffron</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Accent Color</label><input class="form-control" id="pop-color" type="color" value="${esc(p.accentColor || '#c9972c')}" style="height:40px;padding:4px;" /></div>
            <div class="form-group"><label class="form-label">Font</label>
              <select class="form-control" id="pop-font">
                <option value="cinzel" ${p.fontStyle === 'cinzel' ? 'selected' : ''}>Heritage Serif (Cinzel)</option>
                <option value="sans" ${p.fontStyle === 'sans' ? 'selected' : ''}>Modern Sans</option>
              </select>
            </div>
            <div class="form-group"><label class="form-label">Animation</label>
              <select class="form-control" id="pop-anim">
                <option value="zoom" ${p.animation === 'zoom' ? 'selected' : ''}>Smooth Zoom</option>
                <option value="slide" ${p.animation === 'slide' ? 'selected' : ''}>Slide Up</option>
                <option value="fade" ${p.animation === 'fade' ? 'selected' : ''}>Serene Fade</option>
              </select>
            </div>
            <div class="form-group full"><label class="form-label">Display Frequency</label>
              <select class="form-control" id="pop-freq">
                <option value="once_per_session" ${p.frequency === 'once_per_session' ? 'selected' : ''}>Once per Session</option>
                <option value="once_per_day" ${p.frequency === 'once_per_day' ? 'selected' : ''}>Once per Day</option>
                <option value="once_ever" ${p.frequency === 'once_ever' ? 'selected' : ''}>First Visit Only</option>
                <option value="every_visit" ${p.frequency === 'every_visit' ? 'selected' : ''}>Every Refresh</option>
              </select>
            </div>
            <div class="form-group full"><label class="form-label">Banner / Intro Image URL</label><input class="form-control" id="pop-img" value="${esc(p.introImage || '')}" /></div>
            <div class="form-group full"><label class="form-label">Intro YouTube Video Link (वैकल्पिक)</label><input class="form-control" id="pop-yt" value="${esc(p.youtubeUrl || '')}" placeholder="https://www.youtube.com/watch?v=..." /></div>
            <div class="form-group full"><label class="form-label">YouTube Channel Link</label><input class="form-control" id="pop-yt-chan" value="${esc(p.youtubeChannelUrl || '')}" /></div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" class="btn btn-gold btn-sm" id="btn-pop-publish">Publish</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-pop-unpublish">Unpublish</button>
            <button type="button" class="btn btn-emerald btn-sm" id="btn-pop-save-design">+ नया Design Save करें</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-pop-live">Live Popup खोलें</button>
          </div>
        </div>
        <div>
          <div class="surface-card" style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h3 style="font-size:1rem;color:var(--emerald-900);">Live Preview</h3>
              <div style="display:flex;gap:6px;">
                <button type="button" class="chip ${previewMode === 'desktop' ? 'active' : ''}" id="prev-desktop">Desktop</button>
                <button type="button" class="chip ${previewMode === 'mobile' ? 'active' : ''}" id="prev-mobile">Mobile</button>
              </div>
            </div>
            <div class="preview-stage"><div class="preview-device ${previewMode === 'mobile' ? 'mobile' : ''}" id="popup-preview-device"></div></div>
          </div>
          <div class="surface-card">
            <h3 style="font-size:0.98rem;color:var(--emerald-900);margin-bottom:10px;">Saved Designs (Templates)</h3>
            ${state.popupDesigns.map((d) => `
              <div class="saved-design-card">
                <div><strong>${esc(d.name)}</strong> <span class="badge ${d.published ? 'badge-free' : 'badge-emerald'}">${d.theme}</span></div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-outline btn-sm" data-load-design="${esc(d.id)}">Load</button>
                  <button type="button" class="btn btn-danger btn-sm" data-del-design="${esc(d.id)}">✕</button>
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderNotifications({ state, esc }) {
    const ns = state.notifSettings;
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">+ Notification भेजें (In-App Demo)</h3>
          <form id="adm-send-notif-form" class="form-grid">
            <div class="form-group full"><label class="form-label">लक्ष्य (Target)</label>
              <select class="form-control" id="an-target">
                <option value="All Members">सभी सदस्य (All Members)</option>
                <option value="Officers Only">केवल Officers</option>
                ${state.groups.map((g) => `<option value="${esc(g.name)}">Group: ${esc(g.nameHi)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group full"><label class="form-label">शीर्षक *</label><input class="form-control" id="an-title" required /></div>
            <div class="form-group full"><label class="form-label">संदेश *</label><textarea class="form-control" id="an-body" required></textarea></div>
            <div class="form-group full"><button type="submit" class="btn btn-gold">In-App Notification भेजें</button></div>
          </form>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Notification Channel ON/OFF</h3>
          <div class="toggle-row"><span>In-App Notifications (FREE)</span><label class="switch"><input type="checkbox" data-toggle-ns="inAppEnabled" ${ns.inAppEnabled ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Browser Push API (FREE)</span><label class="switch"><input type="checkbox" data-toggle-ns="browserPushEnabled" ${ns.browserPushEnabled ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Group Broadcasts</span><label class="switch"><input type="checkbox" data-toggle-ns="groupBroadcasts" ${ns.groupBroadcasts ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Officer Alerts</span><label class="switch"><input type="checkbox" data-toggle-ns="officerAlerts" ${ns.officerAlerts ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Paid WhatsApp / SMS API</span><span class="badge badge-paid">LOCKED (₹0 Policy)</span></div>
        </div>
      </div>`;
  }

  function renderPermissions({ state, esc }) {
    return `
      <div class="surface-card">
        <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:4px;">9-Permission Granular RBAC Matrix</h3>
        <p style="font-size:0.8rem;color:var(--ink-500);margin-bottom:14px;">Phase 1 में लोकल Demo; Phase 2 में यही Flags PostgreSQL <code>fn_officer_can()</code> RLS द्वारा Database स्तर पर लागू होंगे।</p>
        <div class="hierarchy-list">
          ${state.officers.map((o) => `
            <div class="hier-node" data-depth="${o.depth}">
              <div>
                <span class="badge badge-gold">${esc(o.level)}</span>
                <strong style="margin-left:6px;color:var(--emerald-900);">${esc(o.name)}</strong>
                <div style="font-size:0.74rem;color:var(--ink-500);">${esc(o.area)} • ${esc(o.groupName)}</div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;">
                ${Object.entries(PERM_LABELS).map(([k, lbl]) => `
                  <button type="button" class="chip ${o.perms[k] ? 'active' : ''}" style="padding:4px 9px;font-size:0.71rem;" data-off-perm="${esc(o.id)}:${k}">
                    ${o.perms[k] ? '✓ ' : ''}${lbl}
                  </button>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderReports({ state, esc }) {
    const maxMem = Math.max(...state.groups.map((g) => g.membersCount), 1);
    const byState = {};
    state.listings.forEach((l) => { byState[l.state] = (byState[l.state] || 0) + 1; });
    const maxSt = Math.max(...Object.values(byState), 1);
    return `
      <div class="grid-2">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">Group-wise Members (Demo Data)</h3>
          ${state.groups.map((g) => `
            <div class="chart-row">
              <div class="chart-meta"><span>${esc(g.nameHi)}</span><strong>${g.membersCount}</strong></div>
              <div class="chart-track"><div class="chart-bar" style="width:${Math.round((g.membersCount / maxMem) * 100)}%;"></div></div>
            </div>`).join('')}
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">State / District Listings Report</h3>
          ${Object.entries(byState).map(([st, cnt]) => `
            <div class="chart-row">
              <div class="chart-meta"><span>${esc(st)}</span><strong>${cnt} Listings</strong></div>
              <div class="chart-track"><div class="chart-bar" style="width:${Math.round((cnt / maxSt) * 100)}%;"></div></div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  function renderUsage({ state, esc }) {
    return `
      <div class="surface-card" style="margin-bottom:16px;background:#fff8e6;border-color:#eed9a0;">
        <strong style="color:#5c4308;">स्पष्ट स्थिति (No Fake Live Telemetry):</strong>
        यह Phase 1 Local Demo है — कोई Live Supabase / Cloudflare / GitHub API कनेक्टेड <strong>नहीं</strong> है। इसलिए नीचे केवल <strong>Official Plan Limits</strong> (संदर्भ सीमा) और <strong>Actual Live Usage = NOT CONNECTED</strong> स्पष्ट अलग-अलग दिखाए गए हैं।
      </div>
      <div class="grid-2">
        ${state.providerLimits.map((p) => `
          <div class="surface-card">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;align-items:center;">
              <strong style="color:var(--emerald-900);">${esc(p.provider)}</strong>
              <span class="badge badge-limited">PLAN LIMIT ONLY</span>
            </div>
            <div style="font-size:0.8rem;margin-bottom:4px;"><strong>Official Plan Limit:</strong> ${esc(p.planLimit)}</div>
            <div style="font-size:0.8rem;margin-bottom:4px;"><strong>Actual Live API Usage:</strong> <span style="color:var(--danger);font-weight:700;">${esc(p.actualLiveUsage)}</span></div>
            <div style="font-size:0.78rem;color:var(--ink-500);margin-bottom:8px;"><strong>Reference / Estimate:</strong> ${esc(p.estimateLabel)}</div>
            <div class="meter-track"><div class="meter-fill" style="width:${Number(p.pct || 0)}%;"></div></div>
            <div style="font-size:0.74rem;color:var(--warn);margin-top:6px;">${esc(p.note)}</div>
          </div>`).join('')}
      </div>`;
  }

  function renderAudit({ state, esc }) {
    return `
      <div class="surface-card">
        <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Live Admin Audit Logs</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>समय</th><th>कर्ता</th><th>गतिविधि</th></tr></thead>
            <tbody>${state.auditLogs.map((a) => `<tr><td style="white-space:nowrap;">${esc(a.time)}</td><td>${esc(a.actor)}</td><td>${esc(a.action)}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderBackup({ state }) {
    return `
      <div class="grid-2">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:8px;">Export Backup (100% Free)</h3>
          <p style="font-size:0.82rem;color:var(--ink-500);margin-bottom:14px;">पूरे प्लेटफॉर्म स्टेट का JSON या Members/Listings की CSV फ़ाइल डाउनलोड करें।</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-gold btn-sm" id="btn-export-json">⬇ Full JSON Backup</button>
            <button type="button" class="btn btn-emerald btn-sm" id="btn-export-csv-members">⬇ Members CSV</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-export-csv-listings">⬇ Listings CSV</button>
          </div>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:8px;">Restore from JSON Backup</h3>
          <p style="font-size:0.82rem;color:var(--ink-500);margin-bottom:12px;">पहले डाउनलोड की गई JSON बैकअप फ़ाइल चुनकर लोकल डेटा रीस्टोर करें।</p>
          <input type="file" id="btn-restore-json" accept=".json,application/json" class="form-control" />
        </div>
      </div>`;
  }

  function renderSettings({ state, esc }) {
    const b = state.branding;
    const gs = state.globalSettings;
    return `
      <div class="grid-2" style="align-items:start;">
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:12px;">Branding Customizer (Live Site-Wide)</h3>
          <form id="adm-branding-form" class="form-grid">
            <div class="form-group"><label class="form-label">ऊपर छोटा (OM)</label><input class="form-control" id="br-om" value="${esc(b.omText)}" /></div>
            <div class="form-group"><label class="form-label">नीचे (Sub)</label><input class="form-control" id="br-sub" value="${esc(b.subText)}" /></div>
            <div class="form-group full"><label class="form-label">मुख्य Highlighted Title</label><input class="form-control" id="br-title" value="${esc(b.titleText)}" /></div>
            <div class="form-group full"><label class="form-label">Tagline</label><input class="form-control" id="br-tagline" value="${esc(b.tagline)}" /></div>
            <div class="form-group full"><label class="form-label">Logo URL</label><input class="form-control" id="br-logo" value="${esc(b.logoUrl)}" /></div>
            <div class="form-group full"><label class="form-label">Official WhatsApp (wa.me के लिए)</label><input class="form-control" id="br-wa" value="${esc(b.officialWhatsApp)}" /></div>
            <div class="form-group full"><button type="submit" class="btn btn-gold">Branding Save करें</button></div>
          </form>
        </div>
        <div class="surface-card">
          <h3 style="font-size:1rem;color:var(--emerald-900);margin-bottom:10px;">Global Security & Platform Switches</h3>
          <div class="toggle-row"><span>Registration Open</span><label class="switch"><input type="checkbox" data-toggle-gs="registrationOpen" ${gs.registrationOpen ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Upload Approval Required</span><label class="switch"><input type="checkbox" data-toggle-gs="requireUploadApproval" ${gs.requireUploadApproval ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Nominatim Geocoding Cache Only</span><label class="switch"><input type="checkbox" data-toggle-gs="geocodingCacheOnly" ${gs.geocodingCacheOnly ? 'checked' : ''} /><span class="slider"></span></label></div>
          <div class="toggle-row"><span>Strict Zero-Cost Hard Lock</span><span class="badge badge-free">ALWAYS ON</span></div>
        </div>
      </div>`;
  }

  function readPopupDraft(state) {
    const val = (id, fb) => { const el = document.getElementById(id); return el ? el.value.trim() : fb; };
    return {
      ...state.popupConfig,
      enabled: document.getElementById('pop-enabled')?.checked ?? state.popupConfig.enabled,
      designName: val('pop-design-name', state.popupConfig.designName),
      headline: val('pop-headline', state.popupConfig.headline) || 'WELCOME TO VEDIC PARIWAR',
      message: val('pop-message', state.popupConfig.message),
      primaryBtnText: val('pop-btn1', state.popupConfig.primaryBtnText),
      secondaryBtnText: val('pop-btn2', state.popupConfig.secondaryBtnText),
      theme: val('pop-theme', state.popupConfig.theme),
      accentColor: val('pop-color', state.popupConfig.accentColor),
      fontStyle: val('pop-font', state.popupConfig.fontStyle),
      animation: val('pop-anim', state.popupConfig.animation),
      frequency: val('pop-freq', state.popupConfig.frequency),
      introImage: val('pop-img', state.popupConfig.introImage),
      youtubeUrl: val('pop-yt', state.popupConfig.youtubeUrl),
      youtubeChannelUrl: val('pop-yt-chan', state.popupConfig.youtubeChannelUrl)
    };
  }

  function updateLivePreview(ctx) {
    const mount = document.getElementById('popup-preview-device');
    if (mount) mount.innerHTML = ctx.buildPopupMarkup(readPopupDraft(ctx.state), true);
  }

  function bindModuleForms(ctx) {
    const { state, commit, toast, showWelcomePopup, applyBranding } = ctx;

    const cgForm = document.getElementById('adm-create-group-form');
    if (cgForm) {
      cgForm.onsubmit = (e) => {
        e.preventDefault();
        const nameHi = document.getElementById('ag-name').value.trim();
        const prefix = document.getElementById('ag-prefix').value.trim().toUpperCase();
        state.groups.push({
          id: `grp-${Date.now()}`,
          prefix,
          name: nameHi,
          nameHi,
          desc: document.getElementById('ag-desc').value.trim(),
          image: './assets/group-shg.jpg',
          membersCount: 1,
          listingsCount: 0,
          requireApproval: true,
          active: true,
          leadOfficer: document.getElementById('ag-lead').value.trim() || 'नवनियुक्त प्रभारी',
          sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
        });
        commit(`Created new group: ${nameHi} (${prefix})`);
        toast(`नया Group "${nameHi}" बन गया!`);
      };
    }

    const nmBtn = document.getElementById('adm-btn-new-mem');
    if (nmBtn) nmBtn.onclick = () => ctx.openRegisterModal();

    const aoForm = document.getElementById('adm-add-officer-form');
    if (aoForm) {
      aoForm.onsubmit = (e) => {
        e.preventDefault();
        const [level, dStr] = document.getElementById('ao-level').value.split(':');
        const name = document.getElementById('ao-name').value.trim();
        state.officers.push({
          id: `off-${Date.now()}`,
          name,
          title: `${level} Officer`,
          level,
          depth: Number(dStr),
          area: document.getElementById('ao-area').value.trim(),
          groupName: document.getElementById('ao-group').value,
          perms: { members: false, posts: true, listings: true, approval: false, media: false, videos: false, notifications: false, reports: true, regional: true }
        });
        commit(`Appointed officer: ${name} (${level})`);
        toast(`Officer "${name}" नियुक्त हुए!`);
      };
    }

    const alForm = document.getElementById('adm-add-loc-form');
    if (alForm) {
      alForm.onsubmit = (e) => {
        e.preventDefault();
        const [level, dStr] = document.getElementById('al-level').value.split(':');
        const name = document.getElementById('al-name').value.trim();
        state.locations.push({
          id: `loc-${Date.now()}`,
          level,
          depth: Number(dStr),
          name,
          code: document.getElementById('al-code').value.trim().toUpperCase(),
          verified: true
        });
        commit(`Added location: ${name} (${level})`);
        toast('Location जुड़ गई!');
      };
    }

    const afForm = document.getElementById('adm-add-field-form');
    if (afForm) {
      afForm.onsubmit = (e) => {
        e.preventDefault();
        const label = document.getElementById('af-label').value.trim();
        const type = document.getElementById('af-type').value;
        state.dynamicListingFields.push({
          id: `fld-${Date.now()}`,
          groupId: document.getElementById('af-grp').value,
          key: `f_${Date.now().toString(36)}`,
          label,
          type,
          required: document.getElementById('af-req').checked,
          options: type === 'select' ? ['विकल्प 1', 'विकल्प 2'] : undefined
        });
        commit(`Added dynamic listing field: ${label}`);
        toast('Dynamic field जोड़ा गया!');
      };
    }

    const acForm = document.getElementById('adm-add-cat-form');
    if (acForm) {
      acForm.onsubmit = (e) => {
        e.preventDefault();
        const c = document.getElementById('ac-name').value.trim();
        if (c && !state.listingCategories.includes(c)) {
          state.listingCategories.push(c);
          commit(`Added listing category: ${c}`);
          toast(`श्रेणी "${c}" जोड़ी गई!`);
        }
      };
    }

    const snForm = document.getElementById('adm-send-notif-form');
    if (snForm) {
      snForm.onsubmit = (e) => {
        e.preventDefault();
        const title = document.getElementById('an-title').value.trim();
        state.notifications.unshift({
          id: `ntf-${Date.now()}`,
          target: document.getElementById('an-target').value,
          title,
          body: document.getElementById('an-body').value.trim(),
          time: 'अभी',
          read: false
        });
        commit(`Sent in-app notification: ${title}`);
        toast('Notification भेज दी गई!');
      };
    }

    const brForm = document.getElementById('adm-branding-form');
    if (brForm) {
      brForm.onsubmit = (e) => {
        e.preventDefault();
        state.branding = {
          ...state.branding,
          omText: document.getElementById('br-om').value.trim() || 'ॐ श्री',
          titleText: document.getElementById('br-title').value.trim() || 'VEDIC PARIWAR',
          subText: document.getElementById('br-sub').value.trim() || 'FOUNDATION',
          tagline: document.getElementById('br-tagline').value.trim(),
          logoUrl: document.getElementById('br-logo').value.trim() || './assets/vedic-logo.jpg',
          officialWhatsApp: document.getElementById('br-wa').value.trim()
        };
        applyBranding();
        commit('Updated site-wide Branding Customizer');
        toast('Branding सफलतापूर्वक अपडेट हुई!');
      };
    }

    // Popup Studio live controls
    if (activeMod === 'popup') {
      ['pop-enabled', 'pop-design-name', 'pop-headline', 'pop-message', 'pop-btn1', 'pop-btn2', 'pop-theme', 'pop-color', 'pop-font', 'pop-anim', 'pop-freq', 'pop-img', 'pop-yt', 'pop-yt-chan'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.oninput = () => updateLivePreview(ctx);
          el.onchange = () => updateLivePreview(ctx);
        }
      });
      document.getElementById('prev-desktop').onclick = () => {
        previewMode = 'desktop';
        document.getElementById('popup-preview-device').classList.remove('mobile');
        document.getElementById('prev-desktop').classList.add('active');
        document.getElementById('prev-mobile').classList.remove('active');
      };
      document.getElementById('prev-mobile').onclick = () => {
        previewMode = 'mobile';
        document.getElementById('popup-preview-device').classList.add('mobile');
        document.getElementById('prev-mobile').classList.add('active');
        document.getElementById('prev-desktop').classList.remove('active');
      };
      document.getElementById('btn-pop-publish').onclick = () => {
        state.popupConfig = { ...readPopupDraft(state), published: true, enabled: true };
        commit('Published Welcome Popup design');
        toast('Welcome Popup Published!');
      };
      document.getElementById('btn-pop-unpublish').onclick = () => {
        state.popupConfig = { ...readPopupDraft(state), published: false };
        commit('Unpublished Welcome Popup design');
        toast('Popup Draft मोड में सेव हुआ।');
      };
      document.getElementById('btn-pop-save-design').onclick = () => {
        const d = readPopupDraft(state);
        state.popupDesigns.unshift({
          id: `des-${Date.now()}`,
          name: d.designName || `Design ${state.popupDesigns.length + 1}`,
          published: false,
          theme: d.theme,
          accentColor: d.accentColor,
          fontStyle: d.fontStyle,
          animation: d.animation,
          headline: d.headline,
          message: d.message,
          introImage: d.introImage,
          youtubeUrl: d.youtubeUrl
        });
        commit(`Saved new Welcome Popup design: ${d.designName || 'Untitled'}`);
        toast('नया Popup Design सहेजा गया!');
      };
      document.getElementById('btn-pop-live').onclick = () => {
        state.popupConfig = readPopupDraft(state);
        saveState(state);
        showWelcomePopup(true);
      };
    }

    // Backup & CSV & Restore
    const ej = document.getElementById('btn-export-json');
    if (ej) {
      ej.onclick = () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `vedic-pariwar-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        commit('Downloaded Full JSON Backup');
        toast('JSON Backup डाउनलोड हुआ!');
      };
    }
    const dlCsv = (filename, headers, rows) => {
      const escCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const csv = [headers.map(escCsv).join(','), ...rows.map((r) => r.map(escCsv).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      a.click();
    };
    const ecm = document.getElementById('btn-export-csv-members');
    if (ecm) {
      ecm.onclick = () => {
        dlCsv('vedic-members.csv', ['MainID', 'Name', 'WhatsApp', 'State', 'District', 'Village', 'Status'], state.members.map((m) => [m.mainVpId, m.fullName, m.whatsapp, m.state, m.district, m.village, m.verificationStatus]));
        commit('Exported Members CSV');
        toast('Members CSV डाउनलोड हुई!');
      };
    }
    const ecl = document.getElementById('btn-export-csv-listings');
    if (ecl) {
      ecl.onclick = () => {
        dlCsv('vedic-listings.csv', ['ID', 'Title', 'Category', 'State', 'District', 'Status'], state.listings.map((l) => [l.id, l.title, l.category, l.state, l.district, l.status]));
        commit('Exported Listings CSV');
        toast('Listings CSV डाउनलोड हुई!');
      };
    }
    const rj = document.getElementById('btn-restore-json');
    if (rj) {
      rj.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const parsed = JSON.parse(await file.text());
          if (!parsed.groups || !parsed.listings) throw new Error('Invalid format');
          ctx.replaceState(parsed);
          toast('JSON Backup सफलतापूर्वक Restore हुआ!');
        } catch {
          toast('अमान्य JSON बैकअप फ़ाइल।');
        }
      };
    }
  }

  return { setModule, render, readPopupDraft };
})();
