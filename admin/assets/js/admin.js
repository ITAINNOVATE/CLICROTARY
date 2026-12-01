// Supabase Configuration — ITA-CORE (multi-tenant)
const supabaseUrl = 'https://eqqdjqdbbwmshllqesdt.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxcWRqcWRiYndtc2hsbHFlc2R0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYyMDEwMjcsImV4cCI6MjA5MTc3NzAyN30._DzQtFyU5Hz8trB1b86cxxHarmy5t35kZHdg2_2a4_o';
const PLATFORM_ID = '219dab14-b1e2-4594-834e-e09dd0930b2a';
const CMS_CATEGORY = '__cms_page__';

const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);

// Auth Check (Except on login page)
if (!window.location.pathname.endsWith('login.html')) {
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
        if (!session) {
            window.location.href = 'login.html';
        } else {
            const userBadge = document.getElementById('admin-user-email');
            if (userBadge && session.user && session.user.email) {
                userBadge.textContent = session.user.email;
            }
        }
    });
}

// Common Functions
async function logout() {
    await supabaseClient.auth.signOut();
    window.location.href = 'login.html';
}

function showToast(message, type = 'success') {
    if (type === 'success' || type === 'info') {
        try { localStorage.setItem('clic_cms_bust', String(Date.now())); } catch (_) {}
    }
    let toast = document.getElementById('admin-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'admin-toast';
        toast.className = 'admin-toast';
        document.body.appendChild(toast);
    }
    const icon = type === 'error' ? 'fa-exclamation-circle' : (type === 'info' ? 'fa-info-circle' : 'fa-check-circle');
    toast.className = `admin-toast ${type}`;
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    clearTimeout(window._toastTimer);
    requestAnimationFrame(() => toast.classList.add('show'));
    window._toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
}

function resolvePreviewSrc(path) {
    if (!path) return '../assets/images/logo.webp';
    if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:') || path.startsWith('../')) {
        return path;
    }
    return '../' + path.replace(/^\//, '');
}

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Render unified sidebar on all admin pages (except login.html)
function renderAdminSidebar() {
    const sidebarEl = document.querySelector('.sidebar');
    if (!sidebarEl) return;

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const isActive = (href) => currentPage === href ? 'active' : '';

    sidebarEl.innerHTML = `
        <div class="sidebar-logo">
            <i class="fas fa-cog"></i> CLIC Rotary Admin
        </div>
        <ul class="nav-menu">
            <li class="nav-section-label">Vue d'ensemble</li>
            <li class="nav-item">
                <a href="index.html" class="nav-link ${isActive('index.html')}">
                    <i class="fas fa-home"></i> Tableau de bord
                </a>
            </li>

            <li class="nav-section-label">Contenu des Pages</li>
            <li class="nav-item">
                <a href="pages.html" class="nav-link ${isActive('pages.html')}">
                    <i class="fas fa-file-alt"></i> Pages & Contenus
                </a>
            </li>
            <li class="nav-item">
                <a href="leadership.html" class="nav-link ${isActive('leadership.html')}">
                    <i class="fas fa-user-tie"></i> Leadership National
                </a>
            </li>

            <li class="nav-section-label">Données Dynamiques</li>
            <li class="nav-item">
                <a href="clubs.html" class="nav-link ${isActive('clubs.html')}">
                    <i class="fas fa-users"></i> Clubs
                </a>
            </li>
            <li class="nav-item">
                <a href="actions.html" class="nav-link ${isActive('actions.html')}">
                    <i class="fas fa-hand-holding-heart"></i> Actions & Projets
                </a>
            </li>
            <li class="nav-item">
                <a href="news.html" class="nav-link ${isActive('news.html')}">
                    <i class="fas fa-newspaper"></i> Actualités
                </a>
            </li>
        </ul>

        <div class="sidebar-footer">
            <a href="../index.html" target="_blank" class="site-preview-btn">
                <i class="fas fa-external-link-alt"></i> Voir le site public
            </a>
            <a onclick="logout()" class="logout-btn">
                <i class="fas fa-sign-out-alt"></i> Déconnexion
            </a>
        </div>
    `;

    // Add mobile menu button if not present
    if (!document.getElementById('admin-mobile-toggle')) {
        const btn = document.createElement('button');
        btn.id = 'admin-mobile-toggle';
        btn.className = 'mobile-menu-btn';
        btn.innerHTML = '<i class="fas fa-bars"></i>';
        btn.onclick = () => sidebarEl.classList.toggle('open');
        document.body.appendChild(btn);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderAdminSidebar();
});
