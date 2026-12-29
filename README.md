# 🚩 VEDIC PARIWAR — OM SHREE VEDIC PARIWAR FOUNDATION
### 100% Free-First Digital Management Platform (Phase 1 Local Working Prototype)

> **Strict Zero-Cost Status:** यह **Phase 1 Local Working Prototype** है। अभी कोई Live Supabase Project, Database Migration, External Account, Hosting Deployment, Paid API, Credit Card या Billing Account जुड़ा **नहीं** है।
>
> **Official WhatsApp Number (Future Phase 2 Only):** `[Configured in Phase 2]` — Foundation Contact और Manual WhatsApp Verification Link के लिए **केवल नोट किया गया है; अभी कोड में Live Configure नहीं किया गया है** (Demo में placeholder `919800000108` रखा गया है)।

---

## 1. फाइनल ID फॉर्मेट (Official ID Standards)

| ID प्रकार | Final Format | उदाहरण | Live DB नियम (`supabase/001_schema.sql`) |
| :--- | :--- | :--- | :--- |
| **Main VEDIC PARIWAR ID** | `VP-IN-<4+ digits>` | `VP-IN-1001`, `VP-IN-1008` | PostgreSQL Sequence `vp_member_seq` (Start `1001`), `UNIQUE`, **1 Member = 1 Main Account** |
| **Group Membership ID** | `VPG-<PREFIX>-<4+ digits>` | `VPG-SHG-1001`, `VPG-GSH-1001`, `VPG-JGM-1001`, `VPG-MJK-1001`, `VPG-AYU-1001`, `VPG-ORG-1001` | PostgreSQL Trigger `fn_set_group_member_id()` + Sequence `vp_group_member_seq`, `groups.code_prefix` (`2–5` बड़े अक्षर), `UNIQUE` |

> **नोट:** Phase 1 Local Demo में नए Group Join पर client-side random 4-digit नंबर बनता है। Phase 2 में यह स्वचालित रूप से collision-free PostgreSQL sequence से बदलेगा।

---

## 2. प्रोजेक्ट फ़ाइल संरचना

```text
vedic-pariwar/
├── index.html                           # Mobile-First PWA Shell (7 Views + 17-Module Admin Studio)
├── manifest.json                        # Add-to-Home-Screen PWA Manifest
├── sw.js                                # Offline-First Service Worker (v2)
├── README.md                            # Local Demo व Phase 2 Setup गाइड (यह फ़ाइल)
├── css/styles.css                       # Heritage Design System (Emerald + Burnished Gold + Ivory)
├── js/
│   ├── data.js                          # Local Demo State Store (localStorage)
│   ├── admin.js                         # 17-Module Main Admin Studio Controller
│   ├── app.js                           # Core UI, Popup, Groups, Map, Profile, Media Logic
│   ├── supabase-adapter.js              # Dual-Mode Adapter (LOCAL_DEMO -> SUPABASE_LIVE)
│   └── image-compress.js                # Free Canvas Photo Compressor (<= 180 KB WebP)
├── assets/                              # Official Logo + 7 Heritage Visuals (8 JPG files)
├── supabase/
│   ├── 001_schema.sql                   # PostgreSQL Schema (Phase 2 Ready — Not Run Live)
│   ├── 002_rls_security.sql             # Strict RLS Policies (Phase 2 Ready — Not Tested Live)
│   └── 003_seed.sql                     # Seed Data (SHG, Gaushala, JAI GOUMATA, MJKYPPA + 2)
└── .github/workflows/
    └── free-keepalive-backup.yml        # Optional Free Keepalive Draft (Not Guaranteed SLA)
```

---

## 3. भाग A — Local Demo चलाने का पूरा तरीका (No Internet / No Account Required)

### तरीका 1: Python Built-in Server (सबसे सरल — Windows / Mac / Linux)
1. ZIP फ़ाइल Extract करें और `vedic-pariwar/` फ़ोल्डर में टर्मिनल / Command Prompt खोलें।
2. निम्न कमांड चलाएँ:
   ```bash
   python3 -m http.server 4173 --bind 127.0.0.1
   ```
   *(Windows पर `python -m http.server 4173 --bind 127.0.0.1` चलाएँ।)*
3. ब्राउज़र (Chrome / Edge / Firefox) में खोलें:
   ```text
   http://127.0.0.1:4173
   ```

### तरीका 2: VS Code Live Server
1. `vedic-pariwar/` फ़ोल्डर को VS Code में खोलें।
2. **Live Server** extension से `index.html` पर Right-Click → **Open with Live Server** चुनें।

### Local Demo में आप क्या-क्या टेस्ट कर सकते हैं
- **Welcome Popup** (पहली बार खोलने पर या `Welcome Popup देखें` बटन से)।
- **6 Groups (`SHG`, `Gaushala`, `JAI GOUMATA`, `MJKYPPA`, `Ayurveda`, `Organic Farming`)** — Join/Leave, अलग Membership ID, और स्वतंत्र **Group Dashboard Modal**।
- **Registration Demo & Duplicate Block** — `9826012345` दोबारा डालने पर तुरंत `DUPLICATE BLOCKED` दिखता है।
- **Photo Compressor (`YouTube & Media` → `Photo Gallery & Compressor`)** — कोई भी फोटो चुनकर वास्तविक WebP compression देखें।
- **17-Module Main Admin Studio** — Popup Studio (Mobile/Desktop Preview + Saved Designs), Branding Customizer, Dynamic Fields, 6-Level Officer Hierarchy, 9-Permission Matrix, Reports Charts, Free Usage Monitor (`Official Plan Limit` बनाम `NOT CONNECTED`), Audit Logs, और **JSON/CSV Backup + Restore**।
- **Demo Reset:** किसी भी समय **Admin → `Demo Reset`** दबाकर लोकल `localStorage` डेटा डिफ़ॉल्ट स्थिति में लाएँ।

*(नोट: बाहरी इंटरनेट न होने पर Leaflet मैप स्वच्छ Offline Fallback दिखाएगा, और Google Fonts/YouTube live stream सामान्य इंटरनेट वाले ब्राउज़र में लोड होंगे।)*

---

## 4. भाग B — Phase 2 Live Setup प्रक्रिया (अलग से — केवल लिखित मंजूरी के बाद!)

> **चेतावनी:** नीचे दिए गए कदम **अभी निष्पादित नहीं किए गए हैं।** इन्हें केवल मालिक की **स्पष्ट लिखित स्वीकृति** के बाद ही शुरू करें।

1. **Free Tier पुष्टि (No Credit Card Check):**
   - Supabase Free Plan खाता बनाते समय पुष्टि करें कि **कोई Credit Card / Payment Method / Billing Account नहीं मांगा जा रहा है** और सीमाएँ (`500 MB DB`, `1 GB Storage`, `50K MAU`, `5 GB egress`) सक्रिय हैं।
2. **Database Migration (क्रम अनिवार्य):**
   - Supabase Dashboard → **SQL Editor** में क्रम से चलाएँ:
     1. `supabase/001_schema.sql`
     2. `supabase/002_rls_security.sql`
     3. `supabase/003_seed.sql`
3. **Storage Bucket:**
   - `vedic-media` नाम का Bucket बनाएँ (Max file limit नियंत्रित रखें; client compressor फोटो को ≤ 180–200 KB WebP में बदलेगा)।
4. **Official WhatsApp Contact & Admin Email (स्वीकृति के बाद):**
   - `app_config` (`branding.officialWhatsApp`) में **`[Configured in Phase 2]`** (`[Configured in Phase 2]`) कॉन्फ़िगर करें (केवल Contact व Manual `wa.me` verification link हेतु — Paid OTP नहीं!)।
   - Main Admin का ईमेल Supabase Auth से पंजीकृत कर `members.is_main_admin = true` सेट करें।
5. **Frontend Adapter Connect:**
   - `js/supabase-adapter.js` में `MODE: 'SUPABASE_LIVE'`, `SUPABASE_URL`, और केवल **Public Anon Key** डालें (`service_role` key कभी frontend में न रखें)।
6. **Zero-Card Hosting Deploy:**
   - Cloudflare Pages Free (Unlimited BW, No Card — **R2 नहीं**) या GitHub Pages पर डिप्लॉय करें।
7. **Phase 2 Mandatory Live Testing:**
   - Multi-User RLS & Data Isolation टेस्ट (सदस्य A को सदस्य B का निजी नंबर न दिखे; जिला अधिकारी केवल अपने क्षेत्र का डेटा देखे)।
   - Live YouTube Embedded Playback, OpenStreetMap/Leaflet Live Tiles, और Google Fonts जांच।
   - असली Android / iOS फोन पर HTTPS PWA `Add to Home Screen` इंस्टॉलेशन जांच।
   - Optional `.github/workflows/free-keepalive-backup.yml` का वास्तविक 7-दिन Supabase inactivity व्यवहार परीक्षण (Guaranteed SLA न मानें)।
8. **Zero-Billing Guard:**
   - किसी भी स्थिति में कार्ड, UPI, Paid API, SMS/WhatsApp OTP या Auto-Upgrade प्लान न जोड़ें।
