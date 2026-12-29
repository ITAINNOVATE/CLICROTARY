// ============================================================
// CLIC Rotary Bénin — CMS Frontend Hydrator (Ultra-Léger)
// Autonome : ne nécessite ni supabase-js (150 Ko) ni cms-defaults (31 Ko).
// Utilise le cache navigateur TTL 5 min pour économiser Supabase.
// ============================================================

(function () {
    const PAGE_MAP = {
        '': 'accueil',
        'index.html': 'accueil',
        'le-clic.html': 'le_clic',
        'clubs.html': 'clubs',
        'club-detail.html': 'clubs',
        'actions.html': 'actions',
        'action-detail.html': 'actions',
        'proposer-action.html': 'actions',
        'actualites.html': 'actualites',
        'actualite-detail.html': 'actualites',
        'actualite-octobre-rose.html': 'actualites',
        'actualite-monde-sans-polio.html': 'actualites',
        'actualite-foulees-polio.html': 'actualites',
        'rotary-international.html': 'rotary',
        'nous-rejoindre.html': 'rejoindre'
    };

    function esc(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function nl2br(str) {
        return esc(str).replace(/\r?\n/g, '<br>');
    }

    function setElText(selector, val) {
        if (val === undefined || val === null) return;
        document.querySelectorAll(selector).forEach(el => { el.textContent = val; });
    }

    function setElHtmlNl(selector, val) {
        if (val === undefined || val === null) return;
        document.querySelectorAll(selector).forEach(el => { el.innerHTML = nl2br(val); });
    }

    function setElSrc(selector, val) {
        if (!val) return;
        const safe = typeof sanitizeUrl === 'function' ? sanitizeUrl(val, true) : val;
        if (safe === '#') return;
        document.querySelectorAll(selector).forEach(el => { el.src = safe; });
    }

    function setElHref(selector, val) {
        if (!val) return;
        const safe = typeof sanitizeUrl === 'function' ? sanitizeUrl(val, false) : val;
        document.querySelectorAll(selector).forEach(el => { el.href = safe; });
    }

    function safeCssUrl(val) {
        const safe = typeof sanitizeUrl === 'function' ? sanitizeUrl(val, true) : val;
        return safe === '#' ? '' : safe.replace(/['"()\\\r\n]/g, '');
    }

    function safeImgUrl(val, fallback) {
        const safe = typeof sanitizeUrl === 'function' ? sanitizeUrl(val, true) : val;
        return (!safe || safe === '#') ? fallback : safe;
    }

    function applyGlobal(g) {
        if (!g) return;
        if (g.logo) {
            setElSrc('.brand-logo img', g.logo);
        }
        const footerCols = document.querySelectorAll('.site-footer .footer-col');
        if (footerCols[0]) {
            const h4 = footerCols[0].querySelector('h4');
            const p = footerCols[0].querySelector('p');
            if (h4 && g.site_name) h4.textContent = g.site_name;
            if (p && g.slogan) p.textContent = g.slogan;
        }
        document.querySelectorAll('.site-footer .footer-col').forEach(col => {
            const h4 = col.querySelector('h4');
            if (h4 && h4.textContent.trim().toLowerCase() === 'contact') {
                const pTags = col.querySelectorAll('p');
                if (pTags[0]) {
                    const waNum = (g.whatsapp_number || '2290196154015').replace(/[^\d]/g, '');
                    const waDisp = g.whatsapp_display || '00229 0196154015';
                    const email = g.email || 'clicrotarybenin@gmail.com';
                    pTags[0].innerHTML = `Email: ${esc(email)}<br><i class="fab fa-whatsapp"></i> <a href="https://wa.me/${esc(waNum)}" style="color: #bbb; text-decoration: none;">${esc(waDisp)}</a>`;
                }
                if (pTags[1] && g.phone_display) {
                    const telHref = (g.phone_href || g.phone_display).replace(/\s/g, '');
                    pTags[1].innerHTML = `<a href="tel:${esc(telHref)}" style="color: inherit; text-decoration: none;">Tél: ${esc(g.phone_display)}</a>`;
                }
                const wrapIcon = (icon, url) => {
                    const safeUrl = typeof sanitizeUrl === 'function' ? sanitizeUrl(url, false) : url;
                    if (!icon || !safeUrl || safeUrl === '#') return;
                    if (icon.parentElement && icon.parentElement.tagName === 'A') {
                        icon.parentElement.href = safeUrl;
                        icon.parentElement.rel = 'noopener noreferrer';
                    } else {
                        const a = document.createElement('a');
                        a.href = safeUrl;
                        a.target = '_blank';
                        a.rel = 'noopener noreferrer';
                        a.style.color = 'inherit';
                        icon.parentNode.insertBefore(a, icon);
                        a.appendChild(icon);
                    }
                };
                wrapIcon(col.querySelector('.fa-facebook'), g.facebook_url);
                wrapIcon(col.querySelector('.fa-linkedin'), g.linkedin_url);
                wrapIcon(col.querySelector('.fa-twitter'), g.twitter_url);
            }
        });
        if (g.copyright_year) {
            document.querySelectorAll('.footer-bottom a[href*="admin/login.html"]').forEach(a => {
                a.textContent = g.copyright_year;
            });
        }
        setElHref('[data-cms-social="facebook"]', g.facebook_url);
        setElHref('[data-cms-social="instagram"]', g.instagram_url);
        setElHref('[data-cms-social="linkedin"]', g.linkedin_url);
    }

    function applyAccueil(d) {
        if (!d) return;
        setElText('[data-cms="accueil.hero_title"]', d.hero_title);
        setElText('[data-cms="accueil.hero_subtitle"]', d.hero_subtitle);
        setElText('[data-cms="accueil.hero_description"]', d.hero_description);
        setElText('[data-cms="accueil.hero_btn1_text"]', d.hero_btn1_text);
        setElHref('[data-cms="accueil.hero_btn1_text"]', d.hero_btn1_url);
        setElText('[data-cms="accueil.hero_btn2_text"]', d.hero_btn2_text);
        setElHref('[data-cms="accueil.hero_btn2_text"]', d.hero_btn2_url);

        const heroBg = document.querySelector('[data-cms-bg="accueil.hero_image"]');
        if (heroBg && d.hero_image) {
            const bg = safeCssUrl(d.hero_image);
            if (bg) heroBg.style.background = `linear-gradient(to right, var(--color-rotary-blue) 20%, rgba(0, 93, 170, 0.3) 60%, rgba(0, 93, 170, 0) 100%), url('${bg}') center/cover no-repeat`;
        }

        setElText('[data-cms="accueil.about_title"]', d.about_title);
        setElHtmlNl('[data-cms="accueil.about_text"]', d.about_text);

        setElText('[data-cms="accueil.president_title"]', d.president_title);
        setElHtmlNl('[data-cms="accueil.president_quote"]', d.president_quote);
        setElText('[data-cms="accueil.president_name"]', d.president_name);
        setElText('[data-cms="accueil.president_role"]', d.president_role);
        setElSrc('[data-cms-src="accueil.president_photo"]', d.president_photo);
        setElText('[data-cms="accueil.president_btn_text"]', d.president_btn_text);

        const statsGrid = document.querySelector('[data-cms-list="accueil.stats"]');
        if (statsGrid && Array.isArray(d.stats)) {
            statsGrid.innerHTML = d.stats.map(s => {
                const target = parseInt(s.target, 10) || 0;
                const formatted = s.pad && target < 10 ? '0' + target : target;
                return `<div class="stat-card"><span class="stat-number count-up" data-target="${target}" ${s.pad ? 'data-pad="true"' : ''}>+ ${formatted}</span><span class="stat-label">${esc(s.label)}</span></div>`;
            }).join('');
        }

        setElText('[data-cms="accueil.causes_title"]', d.causes_title);
        const causesGrid = document.querySelector('[data-cms-list="accueil.causes"]');
        if (causesGrid && Array.isArray(d.causes)) {
            causesGrid.innerHTML = d.causes.map(c => `
                <div class="cause-card">
                    <div class="cause-img-container">
                        <img src="${esc(safeImgUrl(c.image, 'assets/images/causes/peace.webp'))}" alt="${esc(c.title)}" loading="lazy" decoding="async">
                    </div>
                    <div class="cause-content">
                        <h3><i class="${esc(c.icon || 'fas fa-heart')}" style="color: ${c.accent ? 'var(--color-accent)' : 'var(--color-rotary-blue)'};"></i> ${esc(c.title)}</h3>
                        <p>${esc(c.description)}</p>
                    </div>
                </div>
            `).join('');
        }

        setElText('[data-cms="accueil.ri_title"]', d.ri_title);
        setElText('[data-cms="accueil.ri_text"]', d.ri_text);
        setElText('[data-cms="accueil.ri_btn_text"]', d.ri_btn_text);
        setElText('[data-cms="accueil.news_title"]', d.news_title);
        setElText('[data-cms="accueil.news_subtitle"]', d.news_subtitle);
        setElText('[data-cms="accueil.news_btn_text"]', d.news_btn_text);
        setElText('[data-cms="accueil.cta_title"]', d.cta_title);
        setElText('[data-cms="accueil.cta_text"]', d.cta_text);
        setElText('[data-cms="accueil.cta_btn_text"]', d.cta_btn_text);
    }

    function applyLeClic(d) {
        if (!d) return;
        const headerBg = document.querySelector('[data-cms-bg="le_clic.header_bg_image"]');
        if (headerBg && d.header_bg_image) {
            const bg = safeCssUrl(d.header_bg_image);
            if (bg) headerBg.style.background = `linear-gradient(rgba(0, 93, 170, 0.9), rgba(0, 93, 170, 0.9)), url('${bg}') center/cover no-repeat`;
        }
        setElSrc('[data-cms-src="le_clic.header_map_image"]', d.header_map_image);
        setElText('[data-cms="le_clic.header_title"]', d.header_title);
        setElText('[data-cms="le_clic.header_subtitle"]', d.header_subtitle);
        setElText('[data-cms="le_clic.header_tagline"]', d.header_tagline);
        setElText('[data-cms="le_clic.about_title"]', d.about_title);
        setElHtmlNl('[data-cms="le_clic.about_text"]', d.about_text);
        setElSrc('[data-cms-src="le_clic.president_photo"]', d.president_photo);
        setElText('[data-cms="le_clic.president_name"]', d.president_name);
        setElHtmlNl('[data-cms="le_clic.president_role"]', d.president_role);
        setElText('[data-cms="le_clic.president_section_title"]', d.president_section_title);

        const msgContainer = document.querySelector('[data-cms-html="le_clic.president_message_html"]');
        if (msgContainer && d.president_message_html) {
            const safeMsg = typeof sanitizeRichHtml === 'function' ? sanitizeRichHtml(d.president_message_html) : esc(d.president_message_html);
            const sigHtml = d.president_signature
                ? `<p style="margin-top: 2rem; font-style: italic; font-weight: 600; color: var(--color-rotary-blue);">${esc(d.president_signature)}</p>`
                : '';
            msgContainer.innerHTML = safeMsg + sigHtml;
        }

        setElText('[data-cms="le_clic.mission_title"]', d.mission_title);
        setElText('[data-cms="le_clic.mission_text"]', d.mission_text);
        setElText('[data-cms="le_clic.vision_title"]', d.vision_title);
        setElText('[data-cms="le_clic.vision_text"]', d.vision_text);

        setElText('[data-cms="le_clic.leadership_title"]', d.leadership_title);
        setElText('[data-cms="le_clic.governors_title"]', d.governors_title);
        const govGrid = document.querySelector('[data-cms-list="le_clic.governors"]');
        if (govGrid && Array.isArray(d.governors)) {
            govGrid.innerHTML = d.governors.map(g => `
                <div class="leader-card">
                    <div class="leader-photo-container">
                        <img src="${esc(safeImgUrl(g.photo, 'assets/images/logo.webp'))}" alt="${esc(g.name)}" loading="lazy" decoding="async">
                    </div>
                    <div class="leader-info">
                        <div class="leader-name">${esc(g.name)}</div>
                        <div class="leader-title">${esc(g.title)}</div>
                    </div>
                </div>
            `).join('');
        }

        setElText('[data-cms="le_clic.ag_title"]', d.ag_title);
        const agGrid = document.querySelector('[data-cms-list="le_clic.assistant_governors"]');
        if (agGrid && Array.isArray(d.assistant_governors)) {
            agGrid.innerHTML = d.assistant_governors.map(ag => `
                <div class="leader-card">
                    <div class="leader-photo-container">
                        <img src="${esc(safeImgUrl(ag.photo, 'assets/images/logo.webp'))}" alt="${esc(ag.name)}" loading="lazy" decoding="async">
                    </div>
                    <div class="leader-info">
                        <div class="leader-name">${esc(ag.name)}</div>
                        <div class="leader-title">${esc(ag.title)}</div>
                    </div>
                </div>
            `).join('');
        }

        setElText('[data-cms="le_clic.org_title"]', d.org_title);
        setElText('[data-cms="le_clic.org_intro"]', d.org_intro);
        setElText('[data-cms="le_clic.organs_title"]', d.organs_title);
        const organsGrid = document.querySelector('[data-cms-list="le_clic.organs"]');
        if (organsGrid && Array.isArray(d.organs)) {
            organsGrid.innerHTML = d.organs.map(o => `
                <div class="stat-card" style="text-align: center;">
                    <i class="${esc(o.icon || 'fas fa-users')} fa-2x" style="color: var(--color-rotary-blue); margin-bottom: 0.5rem;"></i>
                    <h4>${esc(o.name)}</h4>
                </div>
            `).join('');
        }

        setElText('[data-cms="le_clic.bureau_title"]', d.bureau_title);
        const bureauGrid = document.querySelector('[data-cms-list="le_clic.executive_bureau"]');
        if (bureauGrid && Array.isArray(d.executive_bureau)) {
            bureauGrid.innerHTML = d.executive_bureau.map(b => `
                <div class="stat-card">
                    <i class="${esc(b.icon || 'fas fa-sync-alt')}" style="color: var(--color-rotary-gold); font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
                    <h4>${esc(b.title)}</h4>
                    <p style="color: var(--color-text-muted); font-size: 0.9rem;">${esc(b.duration)}</p>
                </div>
            `).join('');
        }

        setElText('[data-cms="le_clic.audit_title"]', d.audit_title);
        setElText('[data-cms="le_clic.audit_text"]', d.audit_text);
        setElText('[data-cms="le_clic.functioning_title"]', d.functioning_title);
        const funcList = document.querySelector('[data-cms-list="le_clic.functioning_items"]');
        if (funcList && Array.isArray(d.functioning_items)) {
            funcList.innerHTML = d.functioning_items.map(item => `
                <li>
                    <i class="${esc(item.icon || 'fas fa-check')}" style="color: var(--color-rotary-gold); margin-right: 10px;"></i>
                    ${item.label ? `<strong>${esc(item.label)}</strong> ` : ''}${esc(item.text)}
                </li>
            `).join('');
        }

        setElText('[data-cms="le_clic.ri_link_title"]', d.ri_link_title);
        setElText('[data-cms="le_clic.ri_link_text"]', d.ri_link_text);
        setElText('[data-cms="le_clic.district_label"]', d.district_label);
        setElText('[data-cms="le_clic.district_text"]', d.district_text);
        const distBtn = document.querySelector('[data-cms="le_clic.district_btn"]');
        if (distBtn) {
            if (d.district_btn_url) distBtn.href = typeof sanitizeUrl === 'function' ? sanitizeUrl(d.district_btn_url, false) : d.district_btn_url;
            if (d.district_btn_text) distBtn.innerHTML = `<i class="fas fa-external-link-alt"></i> ${esc(d.district_btn_text)}`;
        }
    }

    function applyClubs(d) {
        if (!d) return;
        const headerBg = document.querySelector('[data-cms-bg="clubs.header_bg_image"]');
        if (headerBg && d.header_bg_image) {
            const bg = safeCssUrl(d.header_bg_image);
            if (bg) headerBg.style.background = `linear-gradient(rgba(0, 93, 170, 0.9), rgba(0, 93, 170, 0.9)), url('${bg}') center/cover no-repeat`;
        }
        setElText('[data-cms="clubs.header_title"]', d.header_title);
        setElText('[data-cms="clubs.header_subtitle"]', d.header_subtitle);
        setElText('[data-cms="clubs.intro_text"]', d.intro_text);
        setElText('[data-cms="clubs.cta_title"]', d.cta_title);
        setElText('[data-cms="clubs.cta_btn1_text"]', d.cta_btn1_text);
        setElText('[data-cms="clubs.cta_btn2_text"]', d.cta_btn2_text);
    }

    function applyActions(d) {
        if (!d) return;
        const headerBg = document.querySelector('[data-cms-bg="actions.header_bg_image"]');
        if (headerBg && d.header_bg_image) {
            const bg = safeCssUrl(d.header_bg_image);
            if (bg) headerBg.style.background = `linear-gradient(rgba(0, 93, 170, 0.85), rgba(0, 93, 170, 0.85)), url('${bg}') center/cover no-repeat`;
        }
        setElText('[data-cms="actions.header_title"]', d.header_title);
        setElText('[data-cms="actions.header_description"]', d.header_description);
        setElText('[data-cms="actions.cta_title"]', d.cta_title);
        setElText('[data-cms="actions.cta_text"]', d.cta_text);
        setElText('[data-cms="actions.cta_btn_text"]', d.cta_btn_text);
        setElText('[data-cms="actions.propose_title"]', d.propose_title);
        setElText('[data-cms="actions.propose_description"]', d.propose_description);
    }

    function applyActualites(d) {
        if (!d) return;
        const headerBg = document.querySelector('[data-cms-bg="actualites.header_bg_image"]');
        if (headerBg && d.header_bg_image) {
            const bg = safeCssUrl(d.header_bg_image);
            if (bg) headerBg.style.background = `linear-gradient(rgba(0, 93, 170, 0.85), rgba(0, 93, 170, 0.85)), url('${bg}') center/cover no-repeat`;
        }
        setElText('[data-cms="actualites.header_title"]', d.header_title);
        setElText('[data-cms="actualites.header_description"]', d.header_description);
        setElText('[data-cms="actualites.cta_title"]', d.cta_title);
        setElText('[data-cms="actualites.cta_text"]', d.cta_text);
    }

    function applyRotary(d) {
        if (!d) return;
        const headerBg = document.querySelector('[data-cms-bg="rotary.header_bg_image"]');
        if (headerBg && d.header_bg_image) {
            const bg = safeCssUrl(d.header_bg_image);
            if (bg) headerBg.style.background = `linear-gradient(rgba(0, 93, 170, 0.8), rgba(0, 93, 170, 0.8)), url('${bg}') center/cover no-repeat`;
        }
        setElText('[data-cms="rotary.header_title"]', d.header_title);
        setElText('[data-cms="rotary.header_subtitle1"]', d.header_subtitle1);
        setElText('[data-cms="rotary.header_subtitle2"]', d.header_subtitle2);
        setElText('[data-cms="rotary.intro_title"]', d.intro_title);
        setElText('[data-cms="rotary.intro_text"]', d.intro_text);
        setElText('[data-cms="rotary.mission_title"]', d.mission_title);
        setElText('[data-cms="rotary.mission_text"]', d.mission_text);
        setElText('[data-cms="rotary.rotaract_title"]', d.rotaract_title);
        setElText('[data-cms="rotary.rotaract_lead"]', d.rotaract_lead);
        setElText('[data-cms="rotary.rotaract_p2"]', d.rotaract_p2);
        setElText('[data-cms="rotary.rotaract_p3"]', d.rotaract_p3);
        setElText('[data-cms="rotary.interact_title"]', d.interact_title);
        setElText('[data-cms="rotary.interact_lead"]', d.interact_lead);
        setElText('[data-cms="rotary.interact_p2"]', d.interact_p2);
        setElText('[data-cms="rotary.interact_p3"]', d.interact_p3);
        setElText('[data-cms="rotary.values_title"]', d.values_title);
        const valList = document.querySelector('[data-cms-list="rotary.values"]');
        if (valList && Array.isArray(d.values)) {
            valList.innerHTML = d.values.map(v => `<li>${esc(v)}</li>`).join('');
        }
        setElText('[data-cms="rotary.values_text"]', d.values_text);
        setElText('[data-cms="rotary.four_way_title"]', d.four_way_title);
        setElText('[data-cms="rotary.four_way_intro"]', d.four_way_intro);
        const fwList = document.querySelector('[data-cms-list="rotary.four_way_questions"]');
        if (fwList && Array.isArray(d.four_way_questions)) {
            fwList.innerHTML = d.four_way_questions.map((q, idx) =>
                `<p style="font-style: italic; ${idx < d.four_way_questions.length - 1 ? 'margin-bottom: 1rem;' : ''}">${esc(q)}</p>`
            ).join('');
        }
        setElText('[data-cms="rotary.axes_title"]', d.axes_title);
        const axesGrid = document.querySelector('[data-cms-list="rotary.axes"]');
        if (axesGrid && Array.isArray(d.axes)) {
            axesGrid.innerHTML = d.axes.map(a => `<div class="cause-card">${esc(a)}</div>`).join('');
        }
        setElText('[data-cms="rotary.foundation_title"]', d.foundation_title);
        setElText('[data-cms="rotary.foundation_text"]', d.foundation_text);
        const impBox = document.querySelector('[data-cms-list="rotary.foundation_impacts"]');
        if (impBox && Array.isArray(d.foundation_impacts)) {
            impBox.innerHTML = d.foundation_impacts.map(i =>
                `<p style="margin: 0.5rem 0;"><strong>${esc(i.amount)}</strong> : ${esc(i.text)}</p>`
            ).join('');
        }
        setElText('[data-cms="rotary.foundation_donate_btn"]', d.foundation_donate_text);
        setElHref('[data-cms="rotary.foundation_donate_btn"]', d.foundation_donate_url);
        setElText('[data-cms="rotary.foundation_site_btn"]', d.foundation_site_text);
        setElHref('[data-cms="rotary.foundation_site_btn"]', d.foundation_site_url);
    }

    function applyRejoindre(d) {
        if (!d) return;
        setElText('[data-cms="rejoindre.header_title"]', d.header_title);
        setElHtmlNl('[data-cms="rejoindre.header_subtitle"]', d.header_subtitle);
        setElText('[data-cms="rejoindre.success_title"]', d.success_title);
        setElText('[data-cms="rejoindre.success_text"]', d.success_text);
        setElText('[data-cms="rejoindre.privacy_note"]', d.privacy_note);
        setElText('[data-cms="rejoindre.bottom_text"]', d.bottom_text);
        const submitBtn = document.querySelector('[data-cms="rejoindre.submit_btn_text"]');
        if (submitBtn && d.submit_btn_text) {
            submitBtn.innerHTML = `<i class="fas fa-paper-plane" style="margin-right: 0.5rem;"></i> ${esc(d.submit_btn_text)}`;
        }
        const bottomBtn = document.querySelector('[data-cms="rejoindre.bottom_btn_text"]');
        if (bottomBtn && d.bottom_btn_text) {
            bottomBtn.innerHTML = `<i class="fas fa-info-circle" style="margin-right: 0.5rem;"></i> ${esc(d.bottom_btn_text)}`;
        }
    }

    const APPLIERS = {
        accueil: applyAccueil,
        le_clic: applyLeClic,
        clubs: applyClubs,
        actions: applyActions,
        actualites: applyActualites,
        rotary: applyRotary,
        rejoindre: applyRejoindre
    };

    document.addEventListener('DOMContentLoaded', async () => {
        if (typeof itaCoreRestGet !== 'function') return;
        const pageFile = window.location.pathname.split('/').pop() || 'index.html';
        const pageKey = PAGE_MAP[pageFile];
        if (!pageKey) return;

        // 1 seule requête légère en cache (5 min) pour récupérer uniquement les surcharges CMS actives
        const restPath = `news?select=club,content&platform_id=eq.${ITA_CORE_CONFIG.PLATFORM_ID}&category=eq.${ITA_CORE_CONFIG.CMS_CATEGORY}`;
        const { data, error } = await itaCoreRestGet(restPath, 'cms_all_pages');

        if (error || !Array.isArray(data) || data.length === 0) return;

        for (const row of data) {
            if (row.club !== 'global' && row.club !== pageKey) continue;
            try {
                const parsed = JSON.parse(row.content || '{}');
                if (row.club === 'global') applyGlobal(parsed);
                else if (APPLIERS[row.club]) APPLIERS[row.club](parsed);
            } catch (_) {}
        }
    });
})();
