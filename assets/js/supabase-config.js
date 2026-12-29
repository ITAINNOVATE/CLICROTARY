// ============================================
// ITA-CORE Supabase Configuration & Fast REST Cache
// Optimisé pour réduire la consommation Supabase & Vercel
// ============================================

const ITA_CORE_CONFIG = Object.freeze({
    SUPABASE_URL: 'https://eqqdjqdbbwmshllqesdt.supabase.co',
    SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxcWRqcWRiYndtc2hsbHFlc2R0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyMDEwMjcsImV4cCI6MjA5MTc3NzAyN30._DzQtFyU5Hz8trB1b86cxxHarmy5t35kZHdg2_2a4_o',
    PLATFORM_ID: '219dab14-b1e2-4594-834e-e09dd0930b2a', // CLIC Rotary
    PLATFORM_NAME: 'CLIC Rotary',
    CMS_CATEGORY: '__cms_page__',
    CACHE_TTL_MS: 5 * 60 * 1000 // 5 minutes de cache navigateur
});

// Cache mémoire + localStorage avec invalidation instantanée depuis l'Admin
const _memCache = new Map();

function _getCacheBustTs() {
    try {
        return parseInt(localStorage.getItem('clic_cms_bust') || '0', 10) || 0;
    } catch (_) {
        return 0;
    }
}

function invalidateClicCache() {
    _memCache.clear();
    try {
        localStorage.setItem('clic_cms_bust', String(Date.now()));
        for (let i = localStorage.length - 1; i >= 0; i--) {
            const k = localStorage.key(i);
            if (k && k.startsWith('clic_cache_')) localStorage.removeItem(k);
        }
    } catch (_) {}
}

/**
 * Requête GET ultra-légère vers PostgREST Supabase (sans charger les 150 Ko de supabase-js)
 * avec cache navigateur TTL pour éliminer les requêtes redondantes.
 */
async function itaCoreRestGet(restPath, cacheKey = null, ttlMs = ITA_CORE_CONFIG.CACHE_TTL_MS) {
    const now = Date.now();
    const bustTs = _getCacheBustTs();
    const fullKey = cacheKey ? `clic_cache_${cacheKey}` : null;

    if (fullKey && ttlMs > 0) {
        const mem = _memCache.get(fullKey);
        if (mem && mem.ts >= bustTs && (now - mem.ts) < ttlMs) {
            return { data: mem.data, error: null, fromCache: true };
        }
        try {
            const raw = localStorage.getItem(fullKey);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.ts >= bustTs && (now - parsed.ts) < ttlMs) {
                    _memCache.set(fullKey, parsed);
                    return { data: parsed.data, error: null, fromCache: true };
                }
            }
        } catch (_) {}
    }

    try {
        const url = `${ITA_CORE_CONFIG.SUPABASE_URL}/rest/v1/${restPath}`;
        const res = await fetch(url, {
            method: 'GET',
            headers: {
                'apikey': ITA_CORE_CONFIG.SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${ITA_CORE_CONFIG.SUPABASE_ANON_KEY}`,
                'Accept': 'application/json'
            }
        });
        if (!res.ok) {
            return { data: null, error: { status: res.status, message: res.statusText } };
        }
        const data = await res.json();
        if (fullKey && ttlMs > 0) {
            const entry = { ts: now, data };
            _memCache.set(fullKey, entry);
            try { localStorage.setItem(fullKey, JSON.stringify(entry)); } catch (_) {}
        }
        return { data, error: null, fromCache: false };
    } catch (err) {
        return { data: null, error: { message: err.message } };
    }
}

// Client Supabase JS complet (utilisé uniquement par proposer-action.html / pages avec écriture)
let itaCoreClient = null;
function initItaCoreClient() {
    if (itaCoreClient) return itaCoreClient;
    if (typeof supabase === 'undefined' && typeof window.supabase === 'undefined') {
        return null;
    }
    const sb = window.supabase || supabase;
    try {
        itaCoreClient = sb.createClient(
            ITA_CORE_CONFIG.SUPABASE_URL,
            ITA_CORE_CONFIG.SUPABASE_ANON_KEY
        );
        return itaCoreClient;
    } catch (error) {
        return null;
    }
}

// ============================================
// Utilitaires de Sécurité (Anti-XSS / Validation URL)
// ============================================
function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function sanitizeUrl(url, allowDataImage = false) {
    const raw = String(url ?? '').trim();
    if (!raw) return '#';
    // Autoriser les ancres et chemins relatifs sûrs (sans double slash protocole)
    if (raw.startsWith('#') || (raw.startsWith('/') && !raw.startsWith('//'))) return raw;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw) && !raw.startsWith('//')) return raw;
    // Protocoles explicitement autorisés
    if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
    // Images encodées en Base64 (WebP/PNG/JPEG/GIF uniquement)
    if (allowDataImage && /^data:image\/(webp|png|jpeg|jpg|gif);base64,[A-Za-z0-9+/=]+$/i.test(raw)) {
        return raw;
    }
    return '#';
}

function sanitizeRichHtml(dirtyHtml) {
    if (!dirtyHtml) return '';
    try {
        const doc = new DOMParser().parseFromString(String(dirtyHtml), 'text/html');
        const blocked = doc.querySelectorAll('script, iframe, object, embed, applet, form, input, textarea, select, button, link, meta, base, style, svg, math');
        blocked.forEach(el => el.remove());

        doc.body.querySelectorAll('*').forEach(el => {
            for (const attr of Array.from(el.attributes)) {
                const name = attr.name.toLowerCase();
                const val = attr.value || '';
                // Bloquer tous les gestionnaires d'événements JS (onclick, onerror, onload...)
                if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction') {
                    el.removeAttribute(attr.name);
                    continue;
                }
                if (name === 'href') {
                    const safe = sanitizeUrl(val, false);
                    if (safe === '#' && val.trim() !== '#') el.removeAttribute('href');
                    else el.setAttribute('href', safe);
                } else if (name === 'src') {
                    const safe = sanitizeUrl(val, true);
                    if (safe === '#') el.removeAttribute('src');
                    else el.setAttribute('src', safe);
                } else if (name === 'style') {
                    // Bloquer expression(), url(javascript:...) et behavior
                    if (/expression\s*\(|javascript:|vbscript:|@import|behavior\s*:/i.test(val)) {
                        el.removeAttribute('style');
                    }
                }
            }
            if (el.tagName === 'A' && el.getAttribute('target') === '_blank') {
                el.setAttribute('rel', 'noopener noreferrer');
            }
        });
        return doc.body.innerHTML;
    } catch (_) {
        return escapeHtml(dirtyHtml);
    }
}
