const BRICKBASE_USER_KEY = 'brickbaseUser';

function getBrickBaseUser() {
    try {
        const raw = localStorage.getItem(BRICKBASE_USER_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function setBrickBaseUser(user) {
    localStorage.setItem(BRICKBASE_USER_KEY, JSON.stringify(user));
}

function clearBrickBaseUser() {
    localStorage.removeItem(BRICKBASE_USER_KEY);
}

var PROJECTS_KEY = 'projects';
var TEAM_MEMBERS_KEY = 'teamMembers';
var DOCUMENTS_KEY = 'documents';
var PROPERTIES_KEY = 'properties';
var PROFESSIONALS_KEY = 'professionals';

function getProjects() {
    try {
        var raw = localStorage.getItem(PROJECTS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function setProjects(arr) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(arr));
}

function getTeamMembers() {
    try {
        var raw = localStorage.getItem(TEAM_MEMBERS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function setTeamMembers(arr) {
    localStorage.setItem(TEAM_MEMBERS_KEY, JSON.stringify(arr));
}

function getDocuments() {
    try {
        var raw = localStorage.getItem(DOCUMENTS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function setDocuments(arr) {
    localStorage.setItem(DOCUMENTS_KEY, JSON.stringify(arr));
}

function getProperties() {
    try {
        var raw = localStorage.getItem(PROPERTIES_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function setProperties(arr) {
    localStorage.setItem(PROPERTIES_KEY, JSON.stringify(arr));
}

function getProfessionals() {
    try {
        var raw = localStorage.getItem(PROFESSIONALS_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function setProfessionals(arr) {
    localStorage.setItem(PROFESSIONALS_KEY, JSON.stringify(arr));
}

function renderNavAuth() {
    const guestEl = document.getElementById('nav-cta-guest');
    const profileEl = document.getElementById('nav-profile');
    const avatarEl = document.getElementById('nav-avatar');
    const nameEl = document.getElementById('nav-user-name');
    const triggerEl = document.getElementById('nav-profile-trigger');
    const dropdownEl = document.getElementById('nav-dropdown');
    const logoutEl = document.getElementById('nav-logout');

    const user = getBrickBaseUser();

    if (user && user.name && user.email) {
        if (guestEl) guestEl.style.display = 'none';
        if (profileEl) profileEl.style.display = '';
        if (avatarEl) avatarEl.textContent = (user.name || 'U').charAt(0).toUpperCase();
        if (nameEl) nameEl.textContent = user.name || user.email;
    } else {
        if (guestEl) guestEl.style.display = '';
        if (profileEl) profileEl.style.display = 'none';
    }

    if (!triggerEl || !dropdownEl) return;

    function closeDropdown() {
        triggerEl.setAttribute('aria-expanded', 'false');
        dropdownEl.classList.remove('is-open');
        dropdownEl.hidden = true;
    }

    triggerEl.addEventListener('click', function (e) {
        e.stopPropagation();
        const isOpen = dropdownEl.classList.contains('is-open');
        if (isOpen) {
            closeDropdown();
        } else {
            triggerEl.setAttribute('aria-expanded', 'true');
            dropdownEl.classList.add('is-open');
            dropdownEl.hidden = false;
        }
    });

    document.addEventListener('click', function (e) {
        if (profileEl && !profileEl.contains(e.target)) closeDropdown();
    });

    if (logoutEl) {
        logoutEl.addEventListener('click', function () {
            clearBrickBaseUser();
            window.location.href = 'index.html';
        });
    }
}

function initDashboardAuth() {
    const user = getBrickBaseUser();
    if (!user || !user.email) {
        window.location.replace('login.html');
        return;
    }
    const nameEl = document.getElementById('dashboard-user-name');
    const emailEl = document.getElementById('dashboard-user-email');
    const welcomeEl = document.getElementById('dashboard-welcome-name');
    const avatarLetterEl = document.getElementById('dashboard-avatar-letter');
    if (nameEl) nameEl.textContent = user.name || user.email;
    if (emailEl) emailEl.textContent = user.email;
    if (welcomeEl) welcomeEl.textContent = user.name || user.email.split('@')[0] || 'User';
    if (avatarLetterEl) avatarLetterEl.textContent = (user.name || user.email || 'U').charAt(0).toUpperCase();
}

function initSettings() {
    var user = getBrickBaseUser();
    if (!user || !user.email) {
        window.location.replace('login.html');
        return;
    }
    var nameInput = document.getElementById('settings-name');
    var emailInput = document.getElementById('settings-email');
    var phoneInput = document.getElementById('settings-phone');
    var profileForm = document.getElementById('settings-profile-form');
    var profileMsg = document.getElementById('settings-profile-message');
    var passwordForm = document.getElementById('settings-password-form');
    var passwordMsg = document.getElementById('settings-password-message');

    if (nameInput) nameInput.value = user.name || '';
    if (emailInput) emailInput.value = user.email || '';
    if (phoneInput) phoneInput.value = user.phone || '';

    if (profileForm) {
        profileForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = nameInput ? nameInput.value.trim() : '';
            var email = emailInput ? emailInput.value.trim() : '';
            var phone = phoneInput ? phoneInput.value.trim() : '';
            if (!email) {
                if (profileMsg) { profileMsg.textContent = 'Email is required.'; profileMsg.classList.remove('settings-message-error'); }
                return;
            }
            setBrickBaseUser({ name: name, email: email, phone: phone });
            if (profileMsg) { profileMsg.textContent = 'Profile saved. Your name will update in the navbar and dashboard.'; profileMsg.classList.remove('settings-message-error'); }
            renderNavAuth();
        });
    }

    if (passwordForm) {
        passwordForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var currentPw = document.getElementById('settings-current-password').value;
            var newPw = document.getElementById('settings-new-password').value;
            var confirmPw = document.getElementById('settings-confirm-password').value;
            if (newPw.length < 6) {
                if (passwordMsg) { passwordMsg.textContent = 'New password must be at least 6 characters.'; passwordMsg.classList.add('settings-message-error'); }
                return;
            }
            if (newPw !== confirmPw) {
                if (passwordMsg) { passwordMsg.textContent = 'New password and Confirm password do not match.'; passwordMsg.classList.add('settings-message-error'); }
                return;
            }
            if (passwordMsg) { passwordMsg.textContent = 'Password updated (stored locally; no real encryption).'; passwordMsg.classList.remove('settings-message-error'); }
            passwordForm.reset();
        });
    }
}

function renderProjectsList() {
    var listEl = document.getElementById('dashboard-projects-list');
    if (!listEl) return;
    var projects = getProjects();
    if (projects.length === 0) {
        listEl.innerHTML = '<p class="dashboard-empty">No projects yet. Click "Add Project" to add one.</p>';
        return;
    }
    var html = '';
    for (var i = 0; i < projects.length; i++) {
        var p = projects[i];
        html += '<div class="project-card-dash">' +
            '<div class="project-card-header"><div><h3>' + escapeHtml(p.name) + '</h3><p class="project-location">📍 ' + escapeHtml(p.location) + '</p></div><span class="status-badge status-progress">Active</span></div>' +
            '<div class="project-details">' +
            '<div class="detail-item"><span class="detail-label">Budget</span><span class="detail-value">' + escapeHtml(p.budget) + '</span></div>' +
            '<div class="detail-item"><span class="detail-label">Timeline</span><span class="detail-value">' + escapeHtml(p.timeline) + '</span></div>' +
            '</div></div>';
    }
    listEl.innerHTML = html;
}

function renderTeamList() {
    var listEl = document.getElementById('dashboard-team-list');
    if (!listEl) return;
    var members = getTeamMembers();
    if (members.length === 0) {
        listEl.innerHTML = '<li class="dashboard-empty">No team members yet. Click "Add Team Member" to add one.</li>';
        return;
    }
    var html = '';
    for (var i = 0; i < members.length; i++) {
        var m = members[i];
        var photoHtml = m.photo
            ? '<img src="' + escapeHtml(m.photo) + '" alt="" class="dashboard-team-photo-img">'
            : '<span class="dashboard-team-photo-initial">' + escapeHtml((m.name || '?').charAt(0).toUpperCase()) + '</span>';
        html += '<li class="dashboard-team-item">' +
            '<div class="dashboard-team-photo">' + photoHtml + '</div>' +
            '<div class="dashboard-team-info">' +
            '<span class="dashboard-team-name">' + escapeHtml(m.name) + '</span>' +
            '<span class="dashboard-team-role">' + escapeHtml(m.role) + '</span>' +
            '<span class="dashboard-team-contact">' + escapeHtml(m.contact || '') + '</span>' +
            '</div></li>';
    }
    listEl.innerHTML = html;
}

function renderDocumentsList() {
    var listEl = document.getElementById('dashboard-documents-list');
    if (!listEl) return;
    var docs = getDocuments();
    if (docs.length === 0) {
        listEl.innerHTML = '<li class="dashboard-empty">No documents yet. Use "Choose File" to add (name only).</li>';
        return;
    }
    var html = '';
    for (var i = 0; i < docs.length; i++) {
        html += '<li class="dashboard-doc-item">' +
            '<span class="dashboard-doc-name">' + escapeHtml(docs[i]) + '</span>' +
            '<button type="button" class="btn-delete-doc" data-index="' + i + '">Delete</button>' +
            '</li>';
    }
    listEl.innerHTML = html;
    listEl.querySelectorAll('.btn-delete-doc').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var idx = parseInt(btn.getAttribute('data-index'), 10);
            var arr = getDocuments();
            arr.splice(idx, 1);
            setDocuments(arr);
            renderDocumentsList();
        });
    });
}

function escapeHtml(text) {
    if (!text) return '';
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function seedDashboardIfEmpty() {
    var projects = getProjects();
    if (projects.length === 0) {
        setProjects([
            { name: 'Luxury Villa Construction', location: 'Mumbai, Maharashtra', budget: '₹48.5 Lakh', timeline: '8 months' },
            { name: 'Office Renovation', location: 'Gurugram, Haryana', budget: '₹32.5 Lakh', timeline: '5 months' },
            { name: 'Residential Addition', location: 'Bangalore, Karnataka', budget: '₹18 Lakh', timeline: '4 months' }
        ]);
    }
    var members = getTeamMembers();
    if (members.length === 0) {
        setTeamMembers([
            { name: 'Priya Sharma', role: 'Senior Architect', contact: 'priya.sharma@email.com', photo: 'https://randomuser.me/api/portraits/women/44.jpg' },
            { name: 'Rajesh Iyer', role: 'Civil Engineer', contact: '+91 98765 43210', photo: 'https://randomuser.me/api/portraits/men/32.jpg' },
            { name: 'Vikram Singh', role: 'General Contractor', contact: 'vikram.s@builders.in', photo: 'https://randomuser.me/api/portraits/men/67.jpg' },
            { name: 'Meera Nair', role: 'Project Manager', contact: '+91 91234 56789', photo: 'https://randomuser.me/api/portraits/women/47.jpg' }
        ]);
    }
    var docs = getDocuments();
    if (docs.length === 0) {
        setDocuments([
            'Floor_Plans_Revision_Final.pdf',
            'Structural_Approval_Letter.pdf',
            'Budget_Spreadsheet_2024.xlsx',
            'Site_Inspection_Report.pdf'
        ]);
    }
}

function initDashboardInteractive() {
    seedDashboardIfEmpty();

    var addProjectBtn = document.getElementById('dashboard-add-project-btn');
    var addProjectSection = document.getElementById('dashboard-add-project-section');
    var addProjectForm = document.getElementById('dashboard-add-project-form');
    var cancelProjectBtn = document.getElementById('dashboard-cancel-project');
    var addTeamBtn = document.getElementById('dashboard-add-team-btn');
    var addTeamSection = document.getElementById('dashboard-add-team-section');
    var addTeamForm = document.getElementById('dashboard-add-team-form');
    var cancelTeamBtn = document.getElementById('dashboard-cancel-team');
    var docInput = document.getElementById('dashboard-doc-input');

    renderProjectsList();
    renderTeamList();
    renderDocumentsList();
    var statProjects = document.getElementById('dashboard-stat-projects');
    var statTeam = document.getElementById('dashboard-stat-team');
    if (statProjects) statProjects.textContent = getProjects().length;
    if (statTeam) statTeam.textContent = getTeamMembers().length;

    if (addProjectBtn && addProjectSection) {
        addProjectBtn.addEventListener('click', function () {
            addProjectSection.style.display = addProjectSection.style.display === 'none' ? 'block' : 'none';
        });
    }
    if (cancelProjectBtn && addProjectSection) {
        cancelProjectBtn.addEventListener('click', function () {
            addProjectSection.style.display = 'none';
        });
    }
    if (addProjectForm) {
        addProjectForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = document.getElementById('project-name').value.trim();
            var location = document.getElementById('project-location').value.trim();
            var budget = document.getElementById('project-budget').value.trim();
            var timeline = document.getElementById('project-timeline').value.trim();
            if (!name || !location || !budget || !timeline) return;
            var projects = getProjects();
            projects.push({ name: name, location: location, budget: budget, timeline: timeline });
            setProjects(projects);
            renderProjectsList();
            var sp = document.getElementById('dashboard-stat-projects');
            if (sp) sp.textContent = getProjects().length;
            addProjectSection.style.display = 'none';
            addProjectForm.reset();
        });
    }

    if (addTeamBtn && addTeamSection) {
        addTeamBtn.addEventListener('click', function () {
            addTeamSection.style.display = addTeamSection.style.display === 'none' ? 'block' : 'none';
        });
    }
    if (cancelTeamBtn && addTeamSection) {
        cancelTeamBtn.addEventListener('click', function () {
            addTeamSection.style.display = 'none';
        });
    }
    if (addTeamForm) {
        addTeamForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = document.getElementById('team-name').value.trim();
            var role = document.getElementById('team-role').value.trim();
            var contact = document.getElementById('team-contact').value.trim();
            if (!name || !role) return;
            var members = getTeamMembers();
            members.push({ name: name, role: role, contact: contact });
            setTeamMembers(members);
            renderTeamList();
            var st = document.getElementById('dashboard-stat-team');
            if (st) st.textContent = getTeamMembers().length;
            addTeamSection.style.display = 'none';
            addTeamForm.reset();
        });
    }

    if (docInput) {
        docInput.addEventListener('change', function () {
            var files = this.files;
            if (!files || files.length === 0) return;
            var docs = getDocuments();
            for (var i = 0; i < files.length; i++) {
                docs.push(files[i].name);
            }
            setDocuments(docs);
            renderDocumentsList();
            this.value = '';
        });
    }

    var mainEl = document.querySelector('.dashboard-main');
    var sidebarLinks = document.querySelectorAll('.dashboard-sidebar .sidebar-link[href^="#"]');
    sidebarLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = link.getAttribute('href');
            if (href === '#') return;
            var id = href.slice(1);
            var target = document.getElementById(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                sidebarLinks.forEach(function (l) { l.classList.remove('active'); });
                link.classList.add('active');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    renderNavAuth();
    if (document.querySelector('.dashboard') || window.location.pathname.includes('dashboard')) {
        initDashboardAuth();
        initDashboardInteractive();
    }
    if (window.location.pathname.includes('settings') || document.querySelector('.settings-page')) {
        initSettings();
    }

    if (document.querySelector('.properties-grid') && document.querySelector('.pagination')) {
        initPropertiesPagination();
    }

    // Initialize properties filters
    if (document.querySelector('.filters-section')) {
        initPropertiesFilters();
    }

    // Initialize purpose filter tabs
    if (document.querySelector('.purpose-filter-tabs')) {
        initPurposeFilterTabs();
    }

    // Initialize animations
    initPageLoadAnimations();
    initScrollReveal();
});

// Page load animations
function initPageLoadAnimations() {
    // Animate hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('fade-in');
    }

    // Animate hero stats
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        heroStats.classList.add('slide-up');
        heroStats.style.animationDelay = '0.2s';
    }

    // Animate feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.classList.add('slide-up');
        card.style.animationDelay = `${0.1 * index}s`;
    });

    // Animate process steps
    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach((step, index) => {
        step.classList.add('slide-up');
        step.style.animationDelay = `${0.1 * index}s`;
    });

    // Animate dashboard stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.classList.add('slide-up');
        card.style.animationDelay = `${0.1 * index}s`;
    });
}

// Scroll reveal animations
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.property-card, .professional-card, .service-card-large, .service-item, .trust-item, .dashboard-section'
    );

    revealElements.forEach(element => {
        element.classList.add('reveal');
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

const calculateBtn = document.querySelector('.btn-calculate');
if (calculateBtn) {
    calculateBtn.addEventListener('click', () => {
        const areaInput = document.querySelector('input[placeholder="2500"]');
        const floorsInput = document.querySelector('input[placeholder="2"]');
        const qualitySelect = document.getElementById('estimator-quality');
        const area = parseFloat(areaInput?.value) || 2500;
        const floors = parseInt(floorsInput?.value, 10) || 2;
        const quality = qualitySelect?.value || 'Standard';
        
        let costPerSqFt;
        switch(quality) {
            case 'Luxury':
                costPerSqFt = 2000;
                break;
            case 'Premium':
                costPerSqFt = 1700;
                break;
            default:
                costPerSqFt = 1400;
        }
        
        const totalCost = area * costPerSqFt;
        const materialsCost = totalCost * 0.45;
        const laborCost = totalCost * 0.35;
        const equipmentCost = totalCost * 0.12;
        const permitsCost = totalCost * 0.08;
        
        const costValue = document.querySelector('.cost-value');
        const costRange = document.querySelector('.cost-range');
        
        if (costValue) {
            costValue.textContent = '₹' + formatNumber(totalCost);
            var minRange = totalCost * 0.9;
            var maxRange = totalCost * 1.1;
            costRange.textContent = 'Range: ₹' + formatNumber(minRange) + ' - ₹' + formatNumber(maxRange);
        }
        var breakdownValues = document.querySelectorAll('.breakdown-value');
        if (breakdownValues.length >= 4) {
            breakdownValues[0].textContent = '₹' + formatNumber(materialsCost);
            breakdownValues[1].textContent = '₹' + formatNumber(laborCost);
            breakdownValues[2].textContent = '₹' + formatNumber(equipmentCost);
            breakdownValues[3].textContent = '₹' + formatNumber(permitsCost);
        }
        var progressBars = document.querySelectorAll('.bar-fill');
        if (progressBars.length >= 4 && totalCost > 0) {
            progressBars[0].style.width = (materialsCost / totalCost * 100) + '%';
            progressBars[1].style.width = (laborCost / totalCost * 100) + '%';
            progressBars[2].style.width = (equipmentCost / totalCost * 100) + '%';
            progressBars[3].style.width = (permitsCost / totalCost * 100) + '%';
        }
        
        calculateBtn.textContent = '✓ Calculated';
        calculateBtn.style.background = '#28a745';
        setTimeout(() => {
            calculateBtn.textContent = 'Calculate Estimate';
            calculateBtn.style.background = '';
        }, 2000);
    });
}

function formatNumber(num) {
    return Math.floor(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Shared price range helper for all property filters
// Purpose: check if a property's numeric price (in lakhs) falls within the selected price range.
function matchesPriceRange(price, range) {
    switch (range) {
        case 'Under ₹25 Lakh':
            return price <= 25;
        case '₹25-50 Lakh':
            return price >= 25 && price <= 50;
        case '₹50 Lakh - 1 Cr':
            return price >= 50 && price <= 100;
        case 'Above ₹1 Cr':
            return price > 100;
        default:
            return true;
    }
}

// Global purpose selection for property cards
// Default on page load is "buy"
var selectedPurpose = 'buy';

function initPropertiesFilters() {
    const typeSelect = document.getElementById('filter-type');
    const statusSelect = document.getElementById('filter-status');
    const priceSelect = document.getElementById('filter-price');
    const locationInput = document.querySelector('.filter-input');
    const filterBtn = document.querySelector('.btn-filter');

    // Add change event listeners to dropdowns
    if (typeSelect) {
        typeSelect.addEventListener('change', applyPropertyFilters);
    }
    if (statusSelect) {
        statusSelect.addEventListener('change', applyPropertyFilters);
    }
    if (priceSelect) {
        priceSelect.addEventListener('change', applyPropertyFilters);
    }
    if (locationInput) {
        locationInput.addEventListener('input', applyPropertyFilters);
    }

    if (!filterBtn) return;

    filterBtn.addEventListener('click', () => {
        filterBtn.textContent = 'Applying...';
        filterBtn.disabled = true;

        // Apply filters using the same function
        applyPropertyFilters();

        setTimeout(function () {
            filterBtn.textContent = 'Apply Filters';
            filterBtn.disabled = false;
        }, 300);
    });
}

// Purpose Filter Tab Functionality
function initPurposeFilterTabs() {
    const purposeTabs = document.querySelectorAll('.purpose-tab');
    
    // Set default state: Buy tab active
    const buyTab = document.querySelector('.purpose-tab[data-purpose="buy"]');
    if (buyTab) {
        // Remove active from all tabs first
        purposeTabs.forEach(t => t.classList.remove('active'));
        // Set Buy as active
        buyTab.classList.add('active');
        // Ensure default selectedPurpose is "buy"
        selectedPurpose = 'buy';
    }
    
    purposeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from ALL purpose buttons
            purposeTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class ONLY to clicked button
            tab.classList.add('active');
            
            // Update selectedPurpose from clicked tab
            selectedPurpose = (tab.dataset.purpose || 'buy');

            // Apply filters after updating selectedPurpose
            applyPropertyFilters();
        });
    });
    
    // Apply initial filtering on page load
    applyPropertyFilters();
}

// Direct filter application function - single source of truth for ALL property filtering
function applyPropertyFilters() {
    const typeSelect = document.getElementById('filter-type');
    const statusSelect = document.getElementById('filter-status');
    const priceSelect = document.getElementById('filter-price');
    const locationInput = document.querySelector('.filter-input');
    
    const selectedType = typeSelect ? typeSelect.value : 'All Types';
    const selectedStatus = statusSelect ? statusSelect.value : 'All Status';
    const selectedPrice = priceSelect ? priceSelect.value : 'Any Price';
    const locationQuery = locationInput ? locationInput.value.trim().toLowerCase() : '';
  
    // Normalize selected purpose for safe comparison
    let normalizedSelectedPurpose = (selectedPurpose || 'buy');
    normalizedSelectedPurpose = normalizedSelectedPurpose.toLowerCase().trim();

    const propertyCards = document.querySelectorAll('.property-card');
    let visibleCount = 0;

    // ALWAYS reset visibility and filtering state first
    propertyCards.forEach(card => {
        card.style.display = 'none';
        card.dataset.bbFilter = '0';
    });

    // Decide visibility from scratch for EACH card
    propertyCards.forEach(card => {
        // Get and normalize card purpose for strict comparison
        let cardPurpose = (card.dataset.purpose || '');
        cardPurpose = cardPurpose.toLowerCase().trim();

        // STRICT PURPOSE FILTERING
        // If the card's purpose does NOT match the selected purpose, hide it
        if (cardPurpose !== normalizedSelectedPurpose) {
            return;
        }

        const type = card.dataset.type || '';
        const status = card.dataset.status || '';
        const price = parseFloat(card.dataset.price || '0');
        const location = (card.dataset.location || '').toLowerCase();

        // Start with card visible (purpose already matched)
        let visible = true;

        // Filter by property type (only if purpose matches)
        if (visible && selectedType !== 'All Types' && type !== selectedType) {
            visible = false;
        }

        // Filter by status (only if purpose matches)
        if (visible && selectedStatus !== 'All Status' && status !== selectedStatus) {
            visible = false;
        }

        // Filter by price (only if purpose matches)
        if (visible && selectedPrice !== 'Any Price' && !matchesPriceRange(price, selectedPrice)) {
            visible = false;
        }

        // Filter by location (only if purpose matches)
        if (visible && locationQuery && !location.includes(locationQuery)) {
            visible = false;
        }

        // Apply visibility
        if (visible) {
            card.style.display = '';
            card.dataset.bbFilter = '1';
            visibleCount++;
        } else {
            card.style.display = 'none';
            card.dataset.bbFilter = '0';
        }
    });

    // Update pagination if it exists
    // Re-apply pagination based on filtered set
    if (typeof window.brickbaseApplyPropertyPagination === 'function') {
        window.brickbaseApplyPropertyPagination(1);
    }
    
    console.log(`Purpose Filter: ${selectedPurpose} | Visible properties: ${visibleCount}`);
}

function initPropertiesPagination() {
    var pageSize = 6;
    var grid = document.querySelector('.properties-grid');
    var pagination = document.querySelector('.pagination');
    if (!grid || !pagination) return;

    var allCards = Array.from(grid.querySelectorAll('.property-card'));
    allCards.forEach(function (card) {
        if (card.dataset.bbFilter !== '0') card.dataset.bbFilter = '1';
    });

    function getFilteredCards() {
        return allCards.filter(function (card) { return card.dataset.bbFilter !== '0'; });
    }

    function renderPaginationControls(currentPage, totalPages) {
        pagination.innerHTML = '';

        function makeBtn(label, className, onClick) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = className;
            btn.textContent = label;
            btn.addEventListener('click', onClick);
            return btn;
        }

        pagination.appendChild(makeBtn('← Previous', 'page-btn', function () {
            window.brickbaseApplyPropertyPagination(currentPage - 1);
        }));

        for (var i = 1; i <= totalPages; i++) {
            (function (pageNum) {
                var cls = 'page-num' + (pageNum === currentPage ? ' active' : '');
                pagination.appendChild(makeBtn(String(pageNum), cls, function () {
                    window.brickbaseApplyPropertyPagination(pageNum);
                }));
            })(i);
        }

        pagination.appendChild(makeBtn('Next →', 'page-btn', function () {
            window.brickbaseApplyPropertyPagination(currentPage + 1);
        }));
    }

    window.brickbaseApplyPropertyPagination = function (page) {
        var filteredCards = getFilteredCards();
        var totalPages = Math.max(1, Math.ceil(filteredCards.length / pageSize));
        var currentPage = Math.min(Math.max(1, page), totalPages);

        allCards.forEach(function (card) { card.style.display = 'none'; });

        var start = (currentPage - 1) * pageSize;
        var end = start + pageSize;
        filteredCards.slice(start, end).forEach(function (card) {
            card.style.display = '';
        });

        renderPaginationControls(currentPage, totalPages);
    };

    window.brickbaseApplyPropertyPagination(1);
}

function getProfessionalCategoryFromRole(roleText) {
    var role = (roleText || '').toLowerCase();
    if (role.includes('architect')) return 'Architects';
    if (role.includes('civil engineer') || role.includes('engineer')) return 'Civil Engineers';
    if (role.includes('interior')) return 'Interior Designers';
    if (role.includes('contractor')) return 'Contractors';
    if (role.includes('project manager') || role.includes('manager')) return 'Project Managers';
    if (role.includes('builder')) return 'Builders';
    return 'All Professionals';
}

function initProfessionalsFilter() {
    var tags = Array.from(document.querySelectorAll('.category-tag'));
    var cards = Array.from(document.querySelectorAll('.professional-card'));
    if (!tags.length || !cards.length) return;

    function applyCategory(categoryLabel) {
        cards.forEach(function (card) {
            var roleEl = card.querySelector('.professional-role');
            var cat = getProfessionalCategoryFromRole(roleEl ? roleEl.textContent : '');
            var visible = (categoryLabel === 'All Professionals') || (cat === categoryLabel);
            card.style.display = visible ? '' : 'none';
        });
    }

    tags.forEach(function (tag) {
        tag.addEventListener('click', function () {
            tags.forEach(function (t) { t.classList.remove('active'); });
            tag.classList.add('active');
            applyCategory(tag.textContent.trim());
        });
    });

    var active = document.querySelector('.category-tag.active');
    applyCategory(active ? active.textContent.trim() : 'All Professionals');
}

initProfessionalsFilter();

document.querySelectorAll('.btn-icon').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isLiked = btn.textContent === '♥';
        btn.textContent = isLiked ? '♡' : '♥';
        btn.style.color = isLiked ? '' : '#c0392b';
    });
});

const viewBtns = document.querySelectorAll('.view-btn');
viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const grid = document.querySelector('.properties-grid');
        if (grid) {
            if (btn.textContent === 'List') {
                grid.style.gridTemplateColumns = '1fr';
            } else {
                grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(320px, 1fr))';
            }
        }
    });
});

document.querySelectorAll('.task-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        const taskItem = e.target.closest('.task-item');
        if (e.target.checked) {
            taskItem.style.opacity = '0.6';
            taskItem.querySelector('.task-title').style.textDecoration = 'line-through';
        } else {
            taskItem.style.opacity = '1';
            taskItem.querySelector('.task-title').style.textDecoration = 'none';
        }
    });
});

document.querySelectorAll('.btn-primary-small').forEach(btn => {
    if (btn.textContent.includes('Update Progress')) {
        btn.addEventListener('click', () => {
            const progressBar = btn.closest('.project-card-dash').querySelector('.progress-fill');
            const progressPercent = btn.closest('.project-card-dash').querySelector('.progress-percent');
            
            if (progressBar && progressPercent) {
                const currentProgress = parseInt(progressBar.style.width);
                const newProgress = Math.min(currentProgress + 10, 100);
                
                progressBar.style.width = `${newProgress}%`;
                progressPercent.textContent = `${newProgress}%`;
                
                btn.textContent = '✓ Updated';
                btn.style.background = '#28a745';
                setTimeout(() => {
                    btn.textContent = 'Update Progress';
                    btn.style.background = '';
                }, 2000);
            }
        });
    }
});

const downloadBtn = document.querySelector('.btn-download');
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        downloadBtn.textContent = '⬇ Downloading...';
        downloadBtn.disabled = true;
        
        setTimeout(() => {
            downloadBtn.textContent = '✓ Downloaded';
            downloadBtn.style.background = '#28a745';
            
            setTimeout(() => {
                downloadBtn.textContent = 'Download Detailed Report';
                downloadBtn.style.background = '';
                downloadBtn.disabled = false;
            }, 2000);
        }, 1500);
    });
}

function openModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            ${content}
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-close')) {
            modal.remove();
        }
    });
}

function initPropertyDetailsPopup() {
    var grid = document.querySelector('.properties-grid');
    if (!grid) return;

    grid.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.btn-view') : null;
        if (!btn) return;

        var card = btn.closest('.property-card');
        if (!card) return;

        var titleEl = card.querySelector('.property-title');
        var priceEl = card.querySelector('.property-price');
        var locationEl = card.querySelector('.property-location');
        var statusEl = card.querySelector('.property-status');
        var imgEl = card.querySelector('.property-image img');

        var title = titleEl ? titleEl.textContent.trim() : 'Property';
        var price = priceEl ? priceEl.textContent.trim() : '';
        var location = locationEl ? locationEl.textContent.trim() : '';
        var status = statusEl ? statusEl.textContent.trim() : '';
        var imgSrc = imgEl ? imgEl.getAttribute('src') : '';
        var imgAlt = imgEl ? (imgEl.getAttribute('alt') || 'Property') : 'Property';

        var features = Array.from(card.querySelectorAll('.property-features span')).map(function (s) {
            return s.textContent.trim();
        });

        var ownerName = card.getAttribute('data-owner-name') || '';
        var ownerEmail = card.getAttribute('data-owner-email') || '';
        var ownerPhone = card.getAttribute('data-owner-phone') || '';

        var ownerHtml = '';
        if (ownerName || ownerEmail || ownerPhone) {
            ownerHtml = '<div class="bb-modal-owner">' +
                '<h3 style="margin-top: 20px; margin-bottom: 12px; font-size: 1.1rem;">Owner Contact Details</h3>' +
                (ownerName ? '<p style="margin: 6px 0;"><strong>Name:</strong> ' + escapeHtml(ownerName) + '</p>' : '') +
                (ownerEmail ? '<p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:' + escapeHtml(ownerEmail) + '" style="color: #2563eb;">' + escapeHtml(ownerEmail) + '</a></p>' : '') +
                (ownerPhone ? '<p style="margin: 6px 0;"><strong>Phone:</strong> <a href="tel:' + escapeHtml(ownerPhone.replace(/\s+/g, '')) + '" style="color: #2563eb;">' + escapeHtml(ownerPhone) + '</a></p>' : '') +
                '<button type="button" class="btn-primary" style="margin-top: 16px; width: 100%; opacity: 0.5; cursor: not-allowed;" disabled>Contact Owner</button>' +
            '</div>';
        }

        openModal(
            '<div class="bb-modal">' +
                '<h2 class="bb-modal-title">' + title + '</h2>' +
                '<div class="bb-modal-sub">' + (price ? price : '') + (status ? ' • ' + status : '') + '</div>' +
                (location ? '<div class="bb-modal-sub">' + location + '</div>' : '') +
                (imgSrc ? '<img class="bb-modal-image" src="' + imgSrc + '" alt="' + imgAlt + '">' : '') +
                (features.length ? '<ul class="bb-modal-list">' + features.map(function (f) { return '<li>' + escapeHtml(f) + '</li>'; }).join('') + '</ul>' : '') +
                ownerHtml +
            '</div>'
        );
    });
}

function initProfessionalChatPopup() {
    var grid = document.querySelector('.professionals-grid');
    if (!grid) return;

    grid.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.btn-contact') : null;
        if (!btn) return;

        var card = btn.closest('.professional-card');
        if (!card) return;

        var nameEl = card.querySelector('.professional-info h3');
        var roleEl = card.querySelector('.professional-role');
        var locationEl = card.querySelector('.professional-location');

        var name = nameEl ? nameEl.textContent.trim() : 'Professional';
        var role = roleEl ? roleEl.textContent.trim() : '';
        var location = locationEl ? locationEl.textContent.trim() : '';

        openModal(
            '<div class="bb-chat">' +
                '<h2 class="bb-modal-title">Chat with ' + name + '</h2>' +
                '<div class="bb-modal-sub">' + role + (location ? ' • ' + location : '') + '</div>' +
                '<div class="bb-chat-box" id="bb-chat-box">' +
                    '<div class="bb-chat-msg bb-chat-msg-them">Hi! How can I help you today?</div>' +
                '</div>' +
                '<div class="bb-chat-input-row">' +
                    '<input type="text" class="bb-chat-input" id="bb-chat-input" placeholder="Type a message...">' +
                    '<button type="button" class="btn-primary bb-chat-send" id="bb-chat-send">Send</button>' +
                '</div>' +
            '</div>'
        );

        setTimeout(function () {
            var input = document.getElementById('bb-chat-input');
            var send = document.getElementById('bb-chat-send');
            var box = document.getElementById('bb-chat-box');
            if (!input || !send || !box) return;

            function sendMsg() {
                var txt = input.value.trim();
                if (!txt) return;
                var div = document.createElement('div');
                div.className = 'bb-chat-msg bb-chat-msg-me';
                div.textContent = txt;
                box.appendChild(div);
                input.value = '';
                box.scrollTop = box.scrollHeight;
            }

            send.addEventListener('click', sendMsg);
            input.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter') sendMsg();
            });
            input.focus();
        }, 0);
    });
}

if (document.querySelector('.properties-grid')) {
    initPropertyDetailsPopup();
}
initProfessionalChatPopup();

function renderPropertiesFromStorage() {
    var grid = document.getElementById('properties-grid');
    if (!grid) return;
    var props = getProperties();
    if (props.length === 0) return;
    props.forEach(function (p) {
        var priceLakh = parseFloat(p.price) || 0;
        var priceDisplay = priceLakh >= 100 ? '₹' + (priceLakh / 100).toFixed(2) + ' Cr' : '₹' + priceLakh + ' Lakh';
        var featuresHtml = p.features ? p.features.split(',').map(function (f) {
            return '<span>' + escapeHtml(f.trim()) + '</span>';
        }).join('') : '';
        var badgeHtml = p.status === 'Under Construction' ? '<div class="property-badge">New</div>' : '';
        var card = document.createElement('div');
        card.className = 'property-card';
        // Ensure every dynamically added property has a valid data-purpose.
        // If p.purpose is not provided, default to "buy".
        var purposeValue = (p.purpose || 'buy');
        purposeValue = purposeValue.toLowerCase().trim();
        card.setAttribute('data-purpose', purposeValue);
        card.setAttribute('data-type', p.type || 'Residential');
        card.setAttribute('data-status', p.status || 'For Sale');
        card.setAttribute('data-price', p.price || '0');
        card.setAttribute('data-location', p.location || '');
        card.setAttribute('data-owner-name', p.ownerName || '');
        card.setAttribute('data-owner-email', p.ownerEmail || '');
        card.setAttribute('data-owner-phone', p.ownerPhone || '');
        card.innerHTML = '<div class="property-image">' +
            '<img src="' + escapeHtml(p.image || 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg') + '" alt="Property">' +
            badgeHtml +
            '<div class="property-status">' + escapeHtml(p.status || 'For Sale') + '</div>' +
            '</div>' +
            '<div class="property-info">' +
            '<div class="property-price">' + priceDisplay + '</div>' +
            '<h3 class="property-title">' + escapeHtml(p.title || 'Property') + '</h3>' +
            '<p class="property-location">📍 ' + escapeHtml(p.location || '') + '</p>' +
            (featuresHtml ? '<div class="property-features">' + featuresHtml + '</div>' : '') +
            '<div class="property-actions">' +
            '<button class="btn-view">View Details</button>' +
            '<button class="btn-icon">♡</button>' +
            '</div>' +
            '</div>';
        grid.appendChild(card);
    });
}

function initAddProperty() {
    var addBtn = document.getElementById('properties-add-btn');
    var addSection = document.getElementById('properties-add-section');
    var addForm = document.getElementById('properties-add-form');
    var cancelBtn = document.getElementById('properties-cancel-btn');

    if (addBtn && addSection) {
        addBtn.addEventListener('click', function () {
            addSection.style.display = addSection.style.display === 'none' ? 'block' : 'none';
        });
    }
    if (cancelBtn && addSection) {
        cancelBtn.addEventListener('click', function () {
            addSection.style.display = 'none';
        });
    }
    if (addForm) {
        addForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var title = document.getElementById('prop-title').value.trim();
            var type = document.getElementById('prop-type').value;
            var location = document.getElementById('prop-location').value.trim();
            var status = document.getElementById('prop-status').value;
            var price = document.getElementById('prop-price').value.trim();
            var image = document.getElementById('prop-image').value.trim();
            var features = document.getElementById('prop-features').value.trim();
            var ownerName = document.getElementById('prop-owner-name').value.trim();
            var ownerEmail = document.getElementById('prop-owner-email').value.trim();
            var ownerPhone = document.getElementById('prop-owner-phone').value.trim();
            if (!title || !location || !price || !ownerName || !ownerEmail) return;
            var props = getProperties();
            props.push({
                title: title,
                type: type,
                location: location,
                status: status,
                price: price,
                image: image,
                features: features,
                ownerName: ownerName,
                ownerEmail: ownerEmail,
                ownerPhone: ownerPhone
            });
            setProperties(props);
            renderPropertiesFromStorage();
            addSection.style.display = 'none';
            addForm.reset();
            alert('Property added successfully!');
        });
    }
}

if (document.querySelector('.properties-grid')) {
    initAddProperty();
    renderPropertiesFromStorage();
}

function renderProfessionalsFromStorage() {
    var grid = document.getElementById('professionals-grid');
    if (!grid) return;
    var pros = getProfessionals();
    if (pros.length === 0) return;
    pros.forEach(function (p) {
        var tagsHtml = p.tags ? p.tags.split(',').map(function (t) {
            return '<span class="tag">' + escapeHtml(t.trim()) + '</span>';
        }).join('') : '';
        var card = document.createElement('div');
        card.className = 'professional-card';
        card.setAttribute('data-role', p.role || '');
        card.innerHTML = '<div class="professional-header">' +
            '<div class="professional-avatar">' +
            '<img src="' + escapeHtml(p.image || 'https://randomuser.me/api/portraits/lego/' + Math.floor(Math.random() * 10) + '.jpg') + '" alt="' + escapeHtml(p.name || 'Professional') + '">' +
            '<div class="verified-badge">✓</div>' +
            '</div>' +
            '<div class="professional-rating">' +
            '<span class="stars">★★★★★</span>' +
            '<span class="rating-text">5.0 (' + (Math.floor(Math.random() * 100) + 50) + ')</span>' +
            '</div>' +
            '</div>' +
            '<div class="professional-info">' +
            '<h3>' + escapeHtml(p.name || 'Professional') + '</h3>' +
            '<p class="professional-role">' + escapeHtml(p.role || 'Professional') + '</p>' +
            '<p class="professional-location">📍 ' + escapeHtml(p.location || '') + '</p>' +
            (tagsHtml ? '<div class="professional-tags">' + tagsHtml + '</div>' : '') +
            '<div class="professional-stats">' +
            '<div class="stat-item">' +
            '<div class="stat-value">' + (p.experience ? p.experience + '+' : '10+') + '</div>' +
            '<div class="stat-label">Years Exp.</div>' +
            '</div>' +
            '<div class="stat-item">' +
            '<div class="stat-value">' + (p.projects || '50') + '</div>' +
            '<div class="stat-label">Projects</div>' +
            '</div>' +
            '</div>' +
            '<button class="btn-contact">Contact Professional</button>' +
            '</div>';
        grid.appendChild(card);
    });
}

function initAddProfessional() {
    var addBtn = document.getElementById('professionals-add-btn');
    var addSection = document.getElementById('professionals-add-section');
    var addForm = document.getElementById('professionals-add-form');
    var cancelBtn = document.getElementById('professionals-cancel-btn');

    if (addBtn && addSection) {
        addBtn.addEventListener('click', function () {
            addSection.style.display = addSection.style.display === 'none' ? 'block' : 'none';
        });
    }
    if (cancelBtn && addSection) {
        cancelBtn.addEventListener('click', function () {
            addSection.style.display = 'none';
        });
    }
    if (addForm) {
        addForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = document.getElementById('prof-name').value.trim();
            var role = document.getElementById('prof-role').value;
            var location = document.getElementById('prof-location').value.trim();
            var experience = document.getElementById('prof-experience').value.trim();
            var projects = document.getElementById('prof-projects').value.trim();
            var email = document.getElementById('prof-email').value.trim();
            var phone = document.getElementById('prof-phone').value.trim();
            var image = document.getElementById('prof-image').value.trim();
            var tags = document.getElementById('prof-tags').value.trim();
            
            if (!name || !role || !location || !experience || !projects || !email) return;
            
            var pros = getProfessionals();
            pros.push({
                name: name,
                role: role,
                location: location,
                experience: experience,
                projects: projects,
                email: email,
                phone: phone,
                image: image,
                tags: tags
            });
            setProfessionals(pros);
            renderProfessionalsFromStorage();
            addSection.style.display = 'none';
            addForm.reset();
            alert('Professional added successfully!');
        });
    }
}

if (document.querySelector('.professionals-grid')) {
    initAddProfessional();
    renderProfessionalsFromStorage();
}

function initPasswordToggles() {
    document.querySelectorAll('.auth-toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const wrap = btn.closest('.auth-password-wrap');
            const input = wrap && wrap.querySelector('input');
            const label = btn.querySelector('.auth-eye');
            if (!input || !label) return;
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            label.textContent = isPassword ? 'Hide' : 'Show';
            btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
    });
}
initPasswordToggles();

const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('login-email');
        const passwordInput = document.getElementById('login-password');
        const emailError = document.getElementById('login-email-error');
        const passwordError = document.getElementById('login-password-error');

        let valid = true;
        emailError.textContent = '';
        passwordError.textContent = '';
        emailInput.classList.remove('error');
        passwordInput.classList.remove('error');

        const email = (emailInput && emailInput.value) ? emailInput.value.trim() : '';
        if (!email) {
            if (emailError) emailError.textContent = 'Email is required.';
            if (emailInput) emailInput.classList.add('error');
            valid = false;
        }

        const password = (passwordInput && passwordInput.value) || '';
        if (password.length < 6) {
            if (passwordError) passwordError.textContent = 'Password must be at least 6 characters.';
            if (passwordInput) passwordInput.classList.add('error');
            valid = false;
        }

        if (valid) {
            var name = email.split('@')[0];
            if (name) name = name.charAt(0).toUpperCase() + name.slice(1);
            else name = 'User';
            setBrickBaseUser({ name: name, email: email });
            window.location.href = 'index.html';
        }
    });
}

const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('signup-name');
        const emailInput = document.getElementById('signup-email');
        const passwordInput = document.getElementById('signup-password');
        const confirmInput = document.getElementById('signup-confirm');
        const roleInput = document.getElementById('signup-role');
        const termsInput = document.getElementById('signup-terms');

        const nameError = document.getElementById('signup-name-error');
        const emailError = document.getElementById('signup-email-error');
        const passwordError = document.getElementById('signup-password-error');
        const confirmError = document.getElementById('signup-confirm-error');
        const roleError = document.getElementById('signup-role-error');
        const termsError = document.getElementById('signup-terms-error');

        const errors = [nameError, emailError, passwordError, confirmError, roleError, termsError];
        const inputs = [nameInput, emailInput, passwordInput, confirmInput, roleInput, termsInput];
        errors.forEach(el => { if (el) el.textContent = ''; });
        inputs.forEach(el => { if (el) el.classList.remove('error'); });

        let valid = true;

        if (!(nameInput && nameInput.value.trim())) {
            if (nameError) nameError.textContent = 'Full name is required.';
            if (nameInput) nameInput.classList.add('error');
            valid = false;
        }

        const email = (emailInput && emailInput.value) ? emailInput.value.trim() : '';
        if (!email) {
            if (emailError) emailError.textContent = 'Email is required.';
            if (emailInput) emailInput.classList.add('error');
            valid = false;
        }

        const password = (passwordInput && passwordInput.value) || '';
        if (password.length < 6) {
            if (passwordError) passwordError.textContent = 'Password must be at least 6 characters.';
            if (passwordInput) passwordInput.classList.add('error');
            valid = false;
        }

        const confirm = (confirmInput && confirmInput.value) || '';
        if (password !== confirm) {
            if (confirmError) confirmError.textContent = 'Passwords do not match.';
            if (confirmInput) confirmInput.classList.add('error');
            valid = false;
        }

        if (!(roleInput && roleInput.value)) {
            if (roleError) roleError.textContent = 'Please select your role.';
            if (roleInput) roleInput.classList.add('error');
            valid = false;
        }

        if (!(termsInput && termsInput.checked)) {
            if (termsError) termsError.textContent = 'You must agree to the terms.';
            valid = false;
        }

        if (valid) {
            var signupName = (nameInput && nameInput.value) ? nameInput.value.trim() : 'User';
            setBrickBaseUser({ name: signupName || 'User', email: email });
            window.location.href = 'index.html';
        }
    });
}

