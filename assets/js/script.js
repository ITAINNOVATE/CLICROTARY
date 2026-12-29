// ============================================
// CLIC Rotary — Script Principal (Optimisé & Sécurisé Anti-XSS)
// Requêtes minimales par page + projection de colonnes + cache TTL 5 min
// ============================================

let clubsData = [];
let newsData = [];
let actionsData = [];

// Menu mobile disponible immédiatement
window.toggleMobileMenu = function () {
    const navLinks = document.getElementById('nav-links');
    const toggleBtn = document.getElementById('mobile-toggle');
    if (navLinks && toggleBtn) {
        navLinks.classList.toggle('active');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars', !navLinks.classList.contains('active'));
            icon.classList.toggle('fa-times', navLinks.classList.contains('active'));
        }
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    const PLATFORM_ID = (typeof ITA_CORE_CONFIG !== 'undefined')
        ? ITA_CORE_CONFIG.PLATFORM_ID
        : '219dab14-b1e2-4594-834e-e09dd0930b2a';

    // Helpers de sécurité (définis dans supabase-config.js, fallback local)
    const esc = typeof escapeHtml === 'function'
        ? escapeHtml
        : (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const safeUrl = typeof sanitizeUrl === 'function'
        ? sanitizeUrl
        : (u) => String(u ?? '#').trim();
    const safeImg = (u) => {
        const s = safeUrl(u || 'assets/images/logo.webp', true);
        return s === '#' ? 'assets/images/logo.webp' : s;
    };
    const safeCssBg = (u) => safeImg(u).replace(/['"()\\\r\n]/g, '');
    const safeHtml = typeof sanitizeRichHtml === 'function'
        ? sanitizeRichHtml
        : esc;

    // Mobile menu close handlers
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('#mobile-toggle');
        if (btn && !btn.hasAttribute('onclick')) window.toggleMobileMenu();
    });

    const closeMobileMenu = () => {
        const navLinks = document.getElementById('nav-links');
        const toggleBtn = document.getElementById('mobile-toggle');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = toggleBtn && toggleBtn.querySelector('i');
            if (icon) { icon.classList.remove('fa-times'); icon.classList.add('fa-bars'); }
        }
    };
    window.addEventListener('pageshow', closeMobileMenu);
    document.querySelectorAll('.nav-links a').forEach(l => l.addEventListener('click', closeMobileMenu));

    // Helpers DOM
    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }
    function updateLink(id, text, href) {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = text || '-';
            el.href = safeUrl(href || '#', false);
        }
    }

    const urlParams = new URLSearchParams(window.location.search);
    const hasRest = typeof itaCoreRestGet === 'function';

    // 1. HOME PAGE (index.html) : UNIQUEMENT les cartes d'actualités (sans `content`)
    const newsTickerContainer = document.getElementById('home-news-ticker');
    if (newsTickerContainer && hasRest) {
        const { data } = await itaCoreRestGet(
            `news?select=id,title,category,date,image,summary,created_at&platform_id=eq.${PLATFORM_ID}&category=neq.__cms_page__&order=created_at.desc&limit=10`,
            'news_cards_list'
        );
        newsData = Array.isArray(data) ? data : [];
        if (newsData.length > 0) {
            let displayNews = [...newsData];
            while (displayNews.length < 8) displayNews = [...displayNews, ...newsData];
            const tickerNews = [...displayNews, ...displayNews];

            const frag = document.createDocumentFragment();
            tickerNews.forEach((news) => {
                const imageUrl = safeImg(news.image);
                const bgUrl = safeCssBg(news.image);
                const formattedDate = news.date || '';
                const summary = news.summary ? (news.summary.length > 80 ? news.summary.substring(0, 80) + '...' : news.summary) : '';
                let badgeBg = 'var(--color-rotary-blue)';
                if (news.category === 'Annonces officielles') badgeBg = '#D91B5C';
                else if (news.category === 'Temps forts nationaux') badgeBg = '#EAA812';
                else if (news.category === 'Événements') badgeBg = '#00B5E2';
                const targetHref = safeUrl(news.url || ('actualite-detail.html?id=' + encodeURIComponent(news.id)), false);

                const wrap = document.createElement('div');
                wrap.className = 'news-ticker-item';
                wrap.innerHTML = `
                    <div class="action-card" style="margin: 0; height: 100%; display: flex; flex-direction: column;">
                        <div class="action-image">
                            <div class="img-blur-bg" style="background-image: url('${esc(bgUrl)}');"></div>
                            <img src="${esc(imageUrl)}" alt="${esc(news.title)}" loading="lazy" decoding="async" onerror="this.src='assets/images/logo.webp'">
                            <div class="action-status status-avenir" style="background: ${badgeBg};">${esc(news.category || 'Actualité')}</div>
                        </div>
                        <div class="action-content" style="flex: 1; display: flex; flex-direction: column; padding: 1.2rem;">
                            <div class="action-meta" style="margin-bottom: 0.5rem;"><span>${esc(formattedDate)}</span></div>
                            <h3 class="action-title" style="min-height: auto; font-size: 1.1rem; margin-bottom: 0.5rem;">${esc(news.title)}</h3>
                            <p style="color: var(--color-text-muted); font-size: 0.85rem; margin-bottom: 1rem; line-height: 1.4; flex: 1;">${esc(summary)}</p>
                            <div class="action-footer" style="margin-top: auto;">
                                <a href="${esc(targetHref)}" class="btn btn-secondary" style="border-color: #ddd; color: #333; padding: 0.4rem 0.8rem; font-size: 0.85rem;">Lire l'article</a>
                            </div>
                        </div>
                    </div>
                `;
                frag.appendChild(wrap);
            });
            newsTickerContainer.appendChild(frag);
        }
    }

    // 2. CLUBS LIST (clubs.html) : projection minimale + échappement XSS strict
    const clubsGrid = document.getElementById('clubs-grid');
    if (clubsGrid && hasRest) {
        const { data } = await itaCoreRestGet(
            `clubs?select=id,name,type,city,creation_date,ri_number,members,meeting_day,meeting_time,meeting_place&platform_id=eq.${PLATFORM_ID}&order=name.asc`,
            'clubs_list_summary'
        );
        clubsData = (Array.isArray(data) ? data : []).sort((a, b) => {
            if (a.type === 'Rotary' && b.type !== 'Rotary') return -1;
            if (a.type !== 'Rotary' && b.type === 'Rotary') return 1;
            return (a.name || '').localeCompare(b.name || '');
        });

        const searchInput = document.getElementById('search-input');
        const cityFilter = document.getElementById('city-filter');
        const typeFilter = document.getElementById('type-filter');

        window.renderClubs = function (clubs) {
            clubsGrid.innerHTML = '';
            if (!clubs || clubs.length === 0) {
                clubsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Aucun club trouvé.</p>';
                return;
            }
            const frag = document.createDocumentFragment();
            clubs.forEach(club => {
                const card = document.createElement('div');
                card.className = 'club-card';

                let typeColor = '#005DAA', typeBg = 'rgba(0, 93, 170, 0.1)', iconClass = 'fa-cog';
                if (club.type === 'Rotaract') { typeColor = '#D91B5C'; typeBg = 'rgba(217, 27, 92, 0.1)'; iconClass = 'fa-hands-helping'; }
                else if (club.type === 'Interact') { typeColor = '#00B5E2'; typeBg = 'rgba(0, 181, 226, 0.1)'; iconClass = 'fa-seedling'; }

                card.innerHTML = `
                    <div class="club-card-header">
                        <div class="club-type-badge" style="background-color: ${typeBg}; color: ${typeColor};">
                            <i class="fas ${iconClass}"></i> ${esc(club.type)}
                        </div>
                        <h3 class="club-name">${esc(club.name)}</h3>
                        <p class="club-city"><i class="fas fa-map-marker-alt"></i> ${esc(club.city)}</p>
                    </div>
                    <div class="club-card-body">
                        <div class="club-info-grid">
                            <div class="club-info-item"><span class="label">Création</span><span class="value">${esc(club.creation_date || 'N/A')}</span></div>
                            <div class="club-info-item"><span class="label">N° RI</span><span class="value">${esc(club.ri_number || 'N/A')}</span></div>
                            <div class="club-info-item"><span class="label">Membres</span><span class="value">${esc(club.members || '0')}</span></div>
                        </div>
                        <div class="club-meeting-info">
                            <i class="far fa-clock"></i>
                            <div>
                                <strong>Réunion :</strong> ${esc(club.meeting_day || '-')} à ${esc(club.meeting_time || '-')}<br>
                                <span style="font-size: 0.85rem; color: #666;">${esc(club.meeting_place || '-')}</span>
                            </div>
                        </div>
                    </div>
                    <div class="club-card-footer">
                        <a href="club-detail.html?id=${encodeURIComponent(club.id)}" class="btn btn-outline-primary btn-sm btn-block">Voir détails</a>
                    </div>
                `;
                frag.appendChild(card);
            });
            clubsGrid.appendChild(frag);
        };

        window.filterClubs = function () {
            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
            const selectedCity = cityFilter ? cityFilter.value : '';
            const selectedType = typeFilter ? typeFilter.value : '';
            window.renderClubs(clubsData.filter(club =>
                ((club.name || '').toLowerCase().includes(searchTerm) || (club.city && club.city.toLowerCase().includes(searchTerm))) &&
                (selectedCity === '' || club.city === selectedCity) &&
                (selectedType === '' || club.type === selectedType)
            ));
        };

        if (searchInput) searchInput.addEventListener('input', window.filterClubs);
        if (cityFilter) cityFilter.addEventListener('change', window.filterClubs);
        if (typeFilter) typeFilter.addEventListener('change', window.filterClubs);

        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                const tEl = document.getElementById(`${btn.dataset.tab}-tab`);
                if (tEl) tEl.classList.add('active');
            });
        });

        window.renderClubs(clubsData);
    }

    // 3. CLUB DETAIL (club-detail.html) : 1 seule ligne par ID numérique strict
    const clubDetailContainer = document.getElementById('club-detail-container');
    if (clubDetailContainer && hasRest) {
        const clubId = urlParams.get('id');
        if (clubId && /^\d+$/.test(clubId)) {
            const { data } = await itaCoreRestGet(
                `clubs?select=id,name,type,city,ri_number,creation_date,members,meeting_day,meeting_time,meeting_place,email,phone,president,secretary&id=eq.${clubId}&platform_id=eq.${PLATFORM_ID}&limit=1`,
                `club_detail_${clubId}`
            );
            const club = Array.isArray(data) ? data[0] : null;
            if (club) {
                setText('club-name', club.name);
                setText('club-type', club.type);
                setText('club-city', club.city);
                setText('club-ri', club.ri_number || 'N/A');
                setText('club-creation', club.creation_date || 'N/A');
                setText('club-members', (club.members || '0') + (club.members ? ' membres' : ''));
                setText('club-meeting-day', club.meeting_day || '-');
                setText('club-meeting-time', club.meeting_time || '-');
                setText('club-meeting-place', club.meeting_place || '-');
                updateLink('club-email', club.email, club.email ? 'mailto:' + club.email : '#');
                updateLink('club-phone', club.phone || 'Non renseigné', club.phone ? 'tel:' + club.phone.replace(/[^\d+]/g, '') : '#');

                const presNameEl = document.getElementById('president-name');
                if (club.president && presNameEl) {
                    presNameEl.textContent = club.president.name || 'Non renseigné';
                    updateLink('president-phone', club.president.phone || '-', club.president.phone ? 'tel:' + club.president.phone.replace(/[^\d+]/g, '') : '#');
                    updateLink('president-email', club.president.email || '-', club.president.email ? 'mailto:' + club.president.email : '#');
                }
                const secNameEl = document.getElementById('secretary-name');
                if (club.secretary && secNameEl) {
                    secNameEl.textContent = club.secretary.name || 'Non renseigné';
                    updateLink('secretary-phone', club.secretary.phone || '-', club.secretary.phone ? 'tel:' + club.secretary.phone.replace(/[^\d+]/g, '') : '#');
                }
            } else {
                clubDetailContainer.innerHTML = '<div class="container" style="padding: 5rem 0; text-align: center;"><h2>Club non trouvé</h2><a href="clubs.html" class="btn btn-primary">Retour à la liste</a></div>';
            }
        } else {
            clubDetailContainer.innerHTML = '<div class="container" style="padding: 5rem 0; text-align: center;"><h2>Club non trouvé</h2><a href="clubs.html" class="btn btn-primary">Retour à la liste</a></div>';
        }
    }

    // 4. ACTIONS LIST (actions.html) : colonnes minimales + échappement XSS strict
    const actionsGrid = document.getElementById('actions-grid');
    if (actionsGrid && hasRest) {
        const [actsRes, clubsRes] = await Promise.all([
            itaCoreRestGet(
                `actions?select=id,title,type,year,status,location,image,club_id,clubs(name)&platform_id=eq.${PLATFORM_ID}&is_approved=eq.true&order=year.desc`,
                'actions_approved_list'
            ),
            itaCoreRestGet(
                `clubs?select=id,name&platform_id=eq.${PLATFORM_ID}&order=name.asc`,
                'clubs_names_only'
            )
        ]);
        actionsData = Array.isArray(actsRes.data) ? actsRes.data : [];
        clubsData = Array.isArray(clubsRes.data) ? clubsRes.data : [];

        const actionFilterType = document.getElementById('filter-type');
        const actionFilterClub = document.getElementById('filter-club');
        const actionFilterYear = document.getElementById('filter-year');
        const actionFilterStatus = document.getElementById('filter-status');

        window.renderActions = function (actions) {
            actionsGrid.innerHTML = '';
            if (!actions || actions.length === 0) {
                actionsGrid.innerHTML = '<p style="text-align:center; width:100%; grid-column:1/-1;">Aucune action trouvée.</p>';
                return;
            }
            const frag = document.createDocumentFragment();
            actions.forEach(action => {
                const card = document.createElement('div');
                card.className = 'action-card';
                let statusClass = '';
                if (action.status === 'Réalisée') statusClass = 'status-realisee';
                if (action.status === 'En cours') statusClass = 'status-encours';
                if (action.status === 'À venir') statusClass = 'status-avenir';

                const clubName = action.clubs ? action.clubs.name : (action.club_id || 'Rotary Club');
                const imageUrl = safeImg(action.image);
                const bgUrl = safeCssBg(action.image);

                card.innerHTML = `
                    <div class="action-image">
                        <div class="img-blur-bg" style="background-image: url('${esc(bgUrl)}');"></div>
                        <img src="${esc(imageUrl)}" alt="${esc(action.title)}" loading="lazy" decoding="async" onerror="this.src='assets/images/logo.webp'">
                        <div class="action-status ${statusClass}">${esc(action.status || 'En cours')}</div>
                    </div>
                    <div class="action-content">
                        <div class="action-meta"><span>${esc(action.year || 'N/A')}</span><span>${esc(action.location || 'N/A')}</span></div>
                        <h3 class="action-title">${esc(action.title)}</h3>
                        <div class="action-domain">${esc(action.type || '-')}</div>
                        <p class="action-club"><i class="fas fa-users"></i> ${esc(clubName)}</p>
                        <div class="action-footer">
                            <a href="action-detail.html?id=${encodeURIComponent(action.id)}" class="btn btn-secondary" style="border-color: #ddd; color: #333; padding: 0.5rem 1rem; font-size: 0.9rem;">Voir le projet</a>
                        </div>
                    </div>
                `;
                frag.appendChild(card);
            });
            actionsGrid.appendChild(frag);
        };

        window.filterActions = function () {
            if (!actionFilterType || !actionFilterClub || !actionFilterYear || !actionFilterStatus) return;
            const typeVal = actionFilterType.value;
            const clubVal = actionFilterClub.value;
            const yearVal = actionFilterYear.value;
            const statusVal = actionFilterStatus.value;
            window.renderActions(actionsData.filter(action => {
                const clubName = action.clubs ? action.clubs.name : (action.club_id || '');
                return (typeVal === '' || action.type === typeVal) &&
                    (clubVal === '' || clubName === clubVal) &&
                    (yearVal === '' || (action.year && action.year.toString() === yearVal)) &&
                    (statusVal === '' || action.status === statusVal);
            }));
        };

        if (actionFilterClub) {
            clubsData.forEach(club => {
                const opt = document.createElement('option');
                opt.value = club.name;
                opt.textContent = club.name;
                actionFilterClub.appendChild(opt);
            });
        }
        if (actionFilterType) actionFilterType.addEventListener('change', window.filterActions);
        if (actionFilterClub) actionFilterClub.addEventListener('change', window.filterActions);
        if (actionFilterYear) actionFilterYear.addEventListener('change', window.filterActions);
        if (actionFilterStatus) actionFilterStatus.addEventListener('change', window.filterActions);
        window.renderActions(actionsData);
    }

    // 5. ACTION DETAIL (action-detail.html) : échappement XSS sur description + lightbox sans onclick inline
    const actionDetailContainer = document.getElementById('action-detail-container');
    if (actionDetailContainer && hasRest) {
        const actionId = urlParams.get('id');
        if (actionId && /^\d+$/.test(actionId)) {
            const { data } = await itaCoreRestGet(
                `actions?select=*,clubs(name)&id=eq.${actionId}&platform_id=eq.${PLATFORM_ID}&is_approved=eq.true&limit=1`,
                `action_detail_${actionId}`
            );
            const action = Array.isArray(data) ? data[0] : null;
            if (action) {
                document.getElementById('loading-message').style.display = 'none';
                document.getElementById('action-content').style.display = 'block';
                const clubName = action.clubs ? action.clubs.name : (action.club_id || '');
                const imgEl = document.getElementById('detail-image');
                if (imgEl) imgEl.src = safeImg(action.image);
                setText('detail-title', action.title);
                setText('detail-club', clubName);
                setText('detail-status', action.status || '');
                setText('detail-domain', action.type || '');
                setText('detail-year-text', action.year || '');
                const detailYearEl = document.getElementById('detail-year');
                if (detailYearEl && !action.year) detailYearEl.style.display = 'none';
                setText('detail-location', action.location || 'Non précisé');
                setText('detail-date', action.year || 'N/A');
                setText('detail-beneficiaries-short', action.beneficiaries ? action.beneficiaries.substring(0, 30) + (action.beneficiaries.length > 30 ? '...' : '') : 'N/A');
                setText('detail-domain-card', action.type || 'N/A');

                // Échapper le HTML AVANT d'injecter les balises de mise en forme
                let desc = esc(action.description || '');
                if (desc.startsWith('[')) {
                    const endBracket = desc.indexOf(']');
                    if (endBracket > 0) desc = `<span class="desc-by">${desc.substring(0, endBracket + 1)}</span>` + desc.substring(endBracket + 1);
                }
                desc = desc.replace('--- PROBLÈME IDENTIFIÉ ---', '<h3 class="desc-heading problem">PROBLÈME IDENTIFIÉ</h3>');
                desc = desc.replace('--- DESCRIPTION ---', '<h3 class="desc-heading description">DESCRIPTION</h3>');
                const descEl = document.getElementById('detail-description');
                if (descEl) descEl.innerHTML = desc;

                if (action.beneficiaries) {
                    setText('detail-beneficiaries', action.beneficiaries);
                    const li = document.getElementById('li-beneficiaries');
                    if (li) li.style.display = 'flex';
                }
                if (action.results) {
                    setText('detail-results', action.results);
                    const li = document.getElementById('li-results');
                    if (li) li.style.display = 'flex';
                }
                if (action.partners) {
                    setText('detail-partners', action.partners);
                    const card = document.getElementById('partners-card');
                    if (card) card.style.display = 'block';
                }
                const extraPhotos = [action.photo2, action.photo3, action.photo4].filter(Boolean).map(p => safeUrl(p, true)).filter(p => p !== '#');
                if (extraPhotos.length > 0) {
                    const gallerySection = document.getElementById('gallery-section');
                    const gallery = document.getElementById('photo-gallery');
                    if (gallerySection && gallery) {
                        gallerySection.style.display = 'block';
                        gallery.innerHTML = '';
                        extraPhotos.forEach(src => {
                            const itemDiv = document.createElement('div');
                            itemDiv.className = 'photo-gallery-item';
                            const photoImg = document.createElement('img');
                            photoImg.src = src;
                            photoImg.alt = "Photo de l'action";
                            photoImg.loading = 'lazy';
                            photoImg.decoding = 'async';
                            itemDiv.appendChild(photoImg);
                            itemDiv.addEventListener('click', () => {
                                if (typeof openLightbox === 'function') openLightbox(src);
                            });
                            gallery.appendChild(itemDiv);
                        });
                    }
                }
            } else {
                const loadingEl = document.getElementById('loading-message');
                if (loadingEl) loadingEl.textContent = 'Action non trouvée.';
            }
        } else {
            const loadingEl = document.getElementById('loading-message');
            if (loadingEl) loadingEl.textContent = 'Action non trouvée.';
        }
    }

    // 6. NEWS LIST (actualites.html) : réutilise le cache + échappement XSS strict
    const newsGrid = document.getElementById('news-grid');
    if (newsGrid && hasRest) {
        const { data } = await itaCoreRestGet(
            `news?select=id,title,category,date,image,summary,created_at&platform_id=eq.${PLATFORM_ID}&category=neq.__cms_page__&order=created_at.desc`,
            'news_cards_list'
        );
        newsData = Array.isArray(data) ? data : [];

        window.renderNews = function (news) {
            newsGrid.innerHTML = '';
            if (!news || news.length === 0) {
                newsGrid.innerHTML = '<p style="text-align:center; width:100%; grid-column:1/-1;">Aucune actualité trouvée.</p>';
                return;
            }
            const frag = document.createDocumentFragment();
            news.forEach(item => {
                const card = document.createElement('div');
                card.className = 'action-card';
                const imageUrl = safeImg(item.image);
                const bgUrl = safeCssBg(item.image);
                const formattedDate = item.date || '';
                let badgeBg = 'var(--color-rotary-blue)';
                if (item.category === 'Annonces officielles') badgeBg = '#D91B5C';
                else if (item.category === 'Temps forts nationaux') badgeBg = '#EAA812';
                else if (item.category === 'Événements') badgeBg = '#00B5E2';
                const targetHref = safeUrl(item.url || ('actualite-detail.html?id=' + encodeURIComponent(item.id)), false);

                card.innerHTML = `
                    <div class="action-image">
                        <div class="img-blur-bg" style="background-image: url('${esc(bgUrl)}');"></div>
                        <img src="${esc(imageUrl)}" alt="${esc(item.title)}" loading="lazy" decoding="async" onerror="this.src='assets/images/logo.webp'">
                        <div class="action-status status-avenir" style="background: ${badgeBg};">${esc(item.category || 'Actualité')}</div>
                    </div>
                    <div class="action-content">
                        <div class="action-meta"><span>${esc(formattedDate)}</span></div>
                        <h3 class="action-title" style="min-height: auto;">${esc(item.title)}</h3>
                        <p style="color: var(--color-text-muted); font-size: 0.9rem; margin-bottom: 1rem; line-height: 1.5;">${esc(item.summary || '')}</p>
                        <div class="action-footer">
                            <a href="${esc(targetHref)}" class="btn btn-secondary" style="border-color: #ddd; color: #333; padding: 0.5rem 1rem; font-size: 0.9rem;">Lire l'article</a>
                        </div>
                    </div>
                `;
                frag.appendChild(card);
            });
            newsGrid.appendChild(frag);
        };

        window.renderNews(newsData);

        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active', 'btn-secondary');
                    b.style.color = 'var(--color-text-main)';
                    b.style.borderColor = '#ddd';
                });
                btn.classList.add('active');
                btn.style.color = 'var(--color-rotary-blue)';
                btn.style.borderColor = 'var(--color-rotary-blue)';
                const filter = btn.getAttribute('data-filter');
                Array.from(newsGrid.children).forEach(card => {
                    const st = card.querySelector('.action-status');
                    const category = st ? st.textContent.trim() : '';
                    card.style.display = (filter === 'all' || category === filter) ? 'block' : 'none';
                });
            });
        });
    }

    // 7. NEWS DETAIL (actualite-detail.html) : 1 ligne par ID numérique + sanitization HTML riche
    const newsDetailContainer = document.getElementById('news-detail-container');
    if (newsDetailContainer && hasRest) {
        const newsId = urlParams.get('id');
        if (newsId && /^\d+$/.test(newsId)) {
            const { data } = await itaCoreRestGet(
                `news?select=id,title,category,date,club,image,summary,content&id=eq.${newsId}&platform_id=eq.${PLATFORM_ID}&category=neq.__cms_page__&limit=1`,
                `news_detail_${newsId}`
            );
            const item = Array.isArray(data) ? data[0] : null;
            if (item) {
                const loadingMsgEl = document.getElementById('loading-message');
                const newsContentEl = document.getElementById('news-content');
                if (loadingMsgEl) loadingMsgEl.style.display = 'none';
                if (newsContentEl) newsContentEl.style.display = 'block';

                document.title = `${item.title} - CLIC Rotary Bénin`;
                setText('detail-category', item.category || 'Actualité');
                setText('detail-date', item.date || '');
                setText('detail-title', item.title);
                setText('detail-club', item.club || 'CLIC Rotary Bénin');

                const imgEl = document.getElementById('detail-image');
                if (imgEl) imgEl.src = safeImg(item.image);
                const imgBlurEl = document.getElementById('detail-image-blur');
                if (imgBlurEl && item.image) imgBlurEl.style.backgroundImage = `url('${safeCssBg(item.image)}')`;

                const textEl = document.getElementById('detail-text');
                if (textEl) textEl.innerHTML = safeHtml(item.content || '');

                const shareUrl = window.location.href;
                const encodedUrl = encodeURIComponent(shareUrl);
                const encodedTitle = encodeURIComponent(item.title);
                const waBtn = document.getElementById('share-whatsapp');
                if (waBtn) waBtn.href = `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`;
                const fbBtn = document.getElementById('share-facebook');
                if (fbBtn) fbBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
                const inBtn = document.getElementById('share-linkedin');
                if (inBtn) inBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
                const copyBtn = document.getElementById('share-copy');
                if (copyBtn) {
                    copyBtn.onclick = function () {
                        navigator.clipboard.writeText(shareUrl).then(() => {
                            copyBtn.innerHTML = '<i class="fas fa-check"></i> Lien copié !';
                            setTimeout(() => { copyBtn.innerHTML = '<i class="fas fa-link"></i> Copier le lien'; }, 2000);
                        });
                    };
                }
            } else {
                const loadingMsgEl = document.getElementById('loading-message');
                if (loadingMsgEl) loadingMsgEl.textContent = 'Article non trouvé.';
            }
        } else {
            const loadingMsgEl = document.getElementById('loading-message');
            if (loadingMsgEl) loadingMsgEl.textContent = 'Article non trouvé.';
        }
    }

    // 8. STATS COUNT-UP ANIMATION
    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.stat-number.count-up').forEach(stat => {
                    const target = +stat.getAttribute('data-target');
                    const pad = stat.getAttribute('data-pad') === 'true';
                    const increment = target / (1200 / 16);
                    let current = 0;
                    const updateStat = () => {
                        current += increment;
                        if (current < target) {
                            const val = Math.ceil(current);
                            stat.textContent = '+ ' + (pad && val < 10 ? '0' + val : val);
                            requestAnimationFrame(updateStat);
                        } else {
                            stat.textContent = '+ ' + (pad && target < 10 ? '0' + target : target);
                        }
                    };
                    updateStat();
                });
                observer.disconnect();
            }
        }, { threshold: 0.4 });
        observer.observe(statsGrid);
    }
});
