/* ============================================================================
   VEDIC PARIWAR — Dual-Mode Backend Adapter
   Mode 1: LOCAL_DEMO (Default — Zero accounts, zero live DB, localStorage)
   Mode 2: SUPABASE_LIVE (Phase 2 — No-Card Supabase Free Tier when configured)
   ============================================================================ */

window.VEDIC_CONFIG = {
  MODE: 'LOCAL_DEMO', // Change to 'SUPABASE_LIVE' ONLY after Phase 2 approval
  SUPABASE_URL: '',   // Public Project URL (e.g. https://xxxx.supabase.co)
  SUPABASE_ANON_KEY: '' // Public Anon Key ONLY (NEVER put service_role key here!)
};

window.VedicBackend = {
  isLive() {
    return (
      window.VEDIC_CONFIG.MODE === 'SUPABASE_LIVE' &&
      !!window.VEDIC_CONFIG.SUPABASE_URL &&
      !!window.VEDIC_CONFIG.SUPABASE_ANON_KEY
    );
  },

  /**
   * Normalizes an Indian or international WhatsApp number to E.164 format.
   * Prevents duplicate accounts from spacing/prefix differences.
   */
  normalizeWhatsApp(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 10) return `+91${digits}`;
    if (digits.length >= 11 && digits.length <= 15) return `+${digits}`;
    return null;
  },

  /**
   * Generates a unique idempotency key to block double-submit duplicates.
   */
  createIdempotencyKey(prefix = 'vp') {
    const rand = Math.random().toString(36).slice(2, 10);
    return `${prefix}_${Date.now()}_${rand}`;
  },

  /**
   * Builds a safe free user-initiated WhatsApp verification link (₹0 OTP cost).
   */
  buildWhatsAppVerifyUrl({ officialNumber, code, memberName, mainVpId }) {
    const dest = String(officialNumber || '').replace(/\D/g, '');
    const msg = encodeURIComponent(
      `ॐ श्री Vedic Pariwar Verification Code: ${code} | Name: ${memberName} | ID: ${mainVpId}`
    );
    return `https://wa.me/${dest}?text=${msg}`;
  },

  /**
   * Minimal REST fetch helper for Supabase Free Tier PostgREST API
   * (Works without bundling heavy SDKs when ready in Phase 2).
   */
  async rest(table, { method = 'GET', query = '', body = null, jwt = null } = {}) {
    if (!this.isLive()) {
      throw new Error('Backend is in LOCAL_DEMO mode. Switch to SUPABASE_LIVE in Phase 2.');
    }
    const url = `${window.VEDIC_CONFIG.SUPABASE_URL}/rest/v1/${table}${query ? `?${query}` : ''}`;
    const headers = {
      apikey: window.VEDIC_CONFIG.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${jwt || window.VEDIC_CONFIG.SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    };
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Supabase API ${res.status}: ${errText}`);
    }
    return res.status === 204 ? null : res.json();
  }
};
