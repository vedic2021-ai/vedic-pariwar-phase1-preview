-- ============================================================================
-- VEDIC PARIWAR — INITIAL SEED DATA (Phase 2 Ready)
-- File: supabase/003_seed.sql
-- ============================================================================

-- Sample National -> State -> District -> Block -> Panchayat -> Village tree
insert into public.locations (level, name_hi, name_en, path_code, lat, lng) values
  ('national', 'संपूर्ण भारत', 'India', 'IN', 22.9734, 78.6569),
  ('state', 'मध्य प्रदेश', 'Madhya Pradesh', 'IN/MP', 22.9734, 78.6569),
  ('district', 'इंदौर', 'Indore', 'IN/MP/IND', 22.7196, 75.8577),
  ('block', 'महू', 'Mhow', 'IN/MP/IND/MHW', 22.5521, 75.7565),
  ('panchayat', 'कोदरिया पंचायत', 'Kodariya Panchayat', 'IN/MP/IND/MHW/KDR', 22.5521, 75.7565),
  ('village', 'कोदरिया', 'Kodariya', 'IN/MP/IND/MHW/KDR/KDR', 22.5521, 75.7565),
  ('state', 'राजस्थान', 'Rajasthan', 'IN/RJ', 27.0238, 74.2179),
  ('district', 'उदयपुर', 'Udaipur', 'IN/RJ/UDR', 24.5854, 73.7125),
  ('state', 'गुजरात', 'Gujarat', 'IN/GJ', 22.2587, 71.1924),
  ('state', 'उत्तर प्रदेश', 'Uttar Pradesh', 'IN/UP', 26.8467, 80.9462)
on conflict (path_code) do nothing;

-- Core Foundation Groups (matching final approved spec)
insert into public.groups (slug, code_prefix, name_en, name_hi, description, require_listing_approval, is_active) values
  ('shg-swavalamban', 'SHG', 'SHG Swavalamban Group', 'स्वयं सहायता समूह (SHG)', 'महिला एवं ग्रामीण स्वयं सहायता समूहों का प्रशिक्षण, उत्पाद निर्माण, बचत और बाज़ार जुड़ाव नेटवर्क।', true, true),
  ('gaushala-network', 'GSH', 'Gaushala Network', 'गौशाला नेटवर्क', 'देशभर की गौशालाओं का प्रबंधन, चारा-पानी व्यवस्था, स्वयंसेवक समन्वय और पंचगव्य केंद्र।', true, true),
  ('jai-goumeta', 'JGM', 'JAI GOUMATA', 'जय गौमाता अभियान', 'देसी गौवंश संरक्षण, जागरूकता यात्राएँ, ग्राम संपर्क और गौ-आधारित परिवार संकल्प।', true, true),
  ('mjk-yppa', 'MJK', 'MJKYPPA', 'MJKYPPA संगठन', 'युवा, परिवार एवं ग्रामीण विकास प्रकल्पों का स्वतंत्र समन्वय, गतिविधियाँ एवं क्षेत्रीय रिपोर्टिंग मंच।', true, true),
  ('ayurveda-swasthya', 'AYU', 'Ayurveda & Swasthya Parivar', 'आयुर्वेद एवं स्वास्थ्य परिवार', 'शुद्ध जड़ी-बूटी, घरेलू उपचार, वैद्य मार्गदर्शन और निःशुल्क ग्राम स्वास्थ्य शिविरों का केंद्रीय समूह।', true, true),
  ('vedic-organic', 'ORG', 'Vedic Organic Farming', 'वैदिक जैविक कृषि संघ', 'देसी बीज बैंक, प्राकृतिक खाद, गो-आधारित खेती और किसानों को सीधे परिवारों से जोड़ने वाला मंच।', true, true)
on conflict (slug) do nothing;

-- Default Branding & Welcome Popup Config
insert into public.app_config (config_key, config_value) values
  ('branding', '{
    "omText": "ॐ श्री",
    "titleText": "VEDIC PARIWAR",
    "subText": "FOUNDATION",
    "tagline": "स्वस्थ परिवार • समृद्ध संसार | NATURAL • PURE • AUTHENTIC",
    "officialWhatsApp": "919800000108"
  }'::jsonb),
  ('popup_config', '{
    "enabled": true,
    "headline": "Welcome to Vedic Pariwar",
    "message": "एक ही केंद्रीय डिजिटल मंच पर आयुर्वेद, जैविक खेती, गौ सेवा, युवा संस्कार और अपने क्षेत्र की गतिविधियों से जुड़ें।",
    "primaryBtnText": "अभी जुड़ें (Join Now)",
    "secondaryBtnText": "प्लेटफ़ॉर्म देखें",
    "theme": "emerald",
    "fontStyle": "cinzel",
    "animation": "zoom",
    "frequency": "once_per_session"
  }'::jsonb)
on conflict (config_key) do nothing;

-- Global Dynamic Listing Fields
insert into public.listing_schemas (group_id, field_key, label_hi, label_en, field_type, options, is_required, display_order) values
  (null, 'provider_name', 'संस्था / सेवाकर्ता का नाम', 'Provider Name', 'text', '[]'::jsonb, true, 1),
  (null, 'availability', 'उपलब्धता समय', 'Availability', 'text', '[]'::jsonb, true, 2),
  (null, 'seva_type', 'सेवा प्रकार', 'Service Type', 'select', '["निःशुल्क सेवा", "लागत मूल्य पर", "प्रशिक्षण / शिविर", "परामर्श"]'::jsonb, true, 3),
  (null, 'contact_note', 'संपर्क नोट (वैकल्पिक)', 'Contact Note', 'text', '[]'::jsonb, false, 4)
on conflict do nothing;
