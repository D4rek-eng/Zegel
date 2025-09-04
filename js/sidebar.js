// ========================================
// NEW NAVIGATION SYSTEM
// ========================================

function initializeNavigation() {
    console.log('Initializing new navigation system...');
    
    // Initialize desktop sidebar
    initializeDesktopSidebar();
    
    // Initialize mobile navigation
    initializeMobileNavigation();
    
    // Handle responsive behavior
    handleResponsiveNavigation();
    
    // Add event listeners
    addNavigationEventListeners();
}

// ========================================
// DESKTOP SIDEBAR
// ========================================

function initializeDesktopSidebar() {
    const sidebar = document.getElementById('desktopSidebar');
    const collapseBtn = document.getElementById('sidebarCollapse');
    
    if (!sidebar || !collapseBtn) return;
    
    // Add event listener for collapse button
    collapseBtn.addEventListener('click', toggleDesktopSidebar);
    
    // Load saved sidebar state
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isCollapsed) {
        collapseDesktopSidebar();
    }
    
    // Add tooltips for collapsed state
    addTooltipsToNavItems();
}

function toggleDesktopSidebar() {
    const sidebar = document.getElementById('desktopSidebar');
    const isCollapsed = sidebar.classList.contains('collapsed');
    
    if (isCollapsed) {
        expandDesktopSidebar();
    } else {
        collapseDesktopSidebar();
    }
}

function collapseDesktopSidebar() {
    const sidebar = document.getElementById('desktopSidebar');
    const mainContent = document.getElementById('mainContent');
    const collapseBtn = document.getElementById('sidebarCollapse');
    
    sidebar.classList.add('collapsed');
    mainContent.classList.add('sidebar-collapsed');
    
    // Update collapse button icon
    if (collapseBtn) {
        const icon = collapseBtn.querySelector('i');
        if (icon) {
            icon.style.transform = 'rotate(180deg)';
        }
    }
    
    // Save state
    localStorage.setItem('sidebarCollapsed', 'true');
    
    // Add tooltips
    addTooltipsToNavItems();
    
    // Trigger resize event
    window.dispatchEvent(new Event('resize'));
}

function expandDesktopSidebar() {
    const sidebar = document.getElementById('desktopSidebar');
    const mainContent = document.getElementById('mainContent');
    const collapseBtn = document.getElementById('sidebarCollapse');
    
    sidebar.classList.remove('collapsed');
    mainContent.classList.remove('sidebar-collapsed');
    
    // Update collapse button icon
    if (collapseBtn) {
        const icon = collapseBtn.querySelector('i');
        if (icon) {
            icon.style.transform = 'rotate(0deg)';
        }
    }
    
    // Save state
    localStorage.setItem('sidebarCollapsed', 'false');
    
    // Remove tooltips
    removeTooltipsFromNavItems();
    
    // Trigger resize event
    window.dispatchEvent(new Event('resize'));
}

// ========================================
// MOBILE NAVIGATION
// ========================================

function initializeMobileNavigation() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileSidebarOverlay = document.getElementById('mobileSidebarOverlay');
    const mobileSidebarClose = document.getElementById('mobileSidebarClose');
    
    if (!mobileMenuBtn || !mobileSidebarOverlay || !mobileSidebarClose) return;
    
    // Mobile menu button click
    mobileMenuBtn.addEventListener('click', openMobileSidebar);
    
    // Close button click
    mobileSidebarClose.addEventListener('click', closeMobileSidebar);
    
    // Overlay click to close
    mobileSidebarOverlay.addEventListener('click', function(e) {
        if (e.target === mobileSidebarOverlay) {
            closeMobileSidebar();
        }
    });
    
    // ESC key to close
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileSidebarOverlay.classList.contains('active')) {
            closeMobileSidebar();
        }
    });
}

function openMobileSidebar() {
    const overlay = document.getElementById('mobileSidebarOverlay');
    if (overlay) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeMobileSidebar() {
    const overlay = document.getElementById('mobileSidebarOverlay');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// ========================================
// NAVIGATION ITEMS
// ========================================

function addNavigationEventListeners() {
    // Desktop navigation items
    const desktopNavItems = document.querySelectorAll('.desktop-sidebar .nav-item');
    desktopNavItems.forEach(item => {
        item.addEventListener('click', function() {
            handleNavigationClick(this);
        });
    });
    
    // Mobile bottom navigation items
    const mobileNavItems = document.querySelectorAll('.mobile-bottom-nav .bottom-nav-item');
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function() {
            handleMobileNavigationClick(this);
        });
    });
    
    // Mobile sidebar navigation items
    const mobileSidebarItems = document.querySelectorAll('.mobile-sidebar .mobile-nav-item');
    mobileSidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            handleNavigationClick(this);
            closeMobileSidebar(); // Close sidebar after navigation
        });
    });
}

function handleNavigationClick(clickedItem) {
    const page = clickedItem.getAttribute('data-page');
    
    if (!page) return;
    // If user clicks on units, navigate to dedicated page
    if (page === 'units') {
        window.location.href = 'mis-unidades.html';
        return;
    }
    
    // Remove active class from all items
    const allNavItems = document.querySelectorAll('.nav-item, .mobile-nav-item');
    allNavItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked item
    clickedItem.classList.add('active');
    
    // Update mobile bottom nav if needed
    updateMobileBottomNav(page);
    
    // Navigate to page (if you have page switching logic)
    navigateToPage(page);
}

function handleMobileNavigationClick(clickedItem) {
    const page = clickedItem.getAttribute('data-page');
    
    if (!page) return;
    // If user clicks on units, navigate to dedicated page
    if (page === 'units') {
        window.location.href = 'mis-unidades.html';
        return;
    }
    
    // Remove active class from all mobile bottom nav items
    const allMobileNavItems = document.querySelectorAll('.mobile-bottom-nav .bottom-nav-item');
    allMobileNavItems.forEach(item => item.classList.remove('active'));
    
    // Add active class to clicked item
    clickedItem.classList.add('active');
    
    // Update desktop sidebar if needed
    updateDesktopSidebar(page);
    
    // Navigate to page
    navigateToPage(page);
}

function updateMobileBottomNav(activePage) {
    const mobileNavItems = document.querySelectorAll('.mobile-bottom-nav .bottom-nav-item');
    mobileNavItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === activePage) {
            item.classList.add('active');
        }
    });
}

function updateDesktopSidebar(activePage) {
    const desktopNavItems = document.querySelectorAll('.desktop-sidebar .nav-item');
    desktopNavItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === activePage) {
            item.classList.add('active');
        }
    });
}

function navigateToPage(page) {
    // Hide all pages
    const allPages = document.querySelectorAll('.page');
    allPages.forEach(page => page.classList.remove('active'));
    
    // Show target page
    const targetPage = document.getElementById(page + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
    } else {
        // If the target page is not present in this document, redirect to index
        if (page !== 'units') {
            window.location.href = 'index.html';
            return;
        }
    }
    
    // Update page title if needed
    updatePageTitle(page);
}

function updatePageTitle(page) {
    const titles = {
        'dashboard': 'Dashboard',
        'units': 'Mis Unidades Didácticas',
        'library': 'Biblioteca',
        'publications': 'Publicaciones',
        'payments': 'Pagos',
        'procedures': 'Trámites',
        'employability': 'Empleabilidad',
        'benefits': 'Beneficios',
        'guide': 'Guía del Estudiante',
        'surveys': 'Encuestas',
        'schedule': 'Mi Horario',
        'account': 'Mi Cuenta'
    };
    
    const title = titles[page] || 'Zegel IPAE';
    document.title = `${title} - Zegel IPAE 2.0`;
}

// ========================================
// TOOLTIPS
// ========================================

function addTooltipsToNavItems() {
    const navItems = document.querySelectorAll('.desktop-sidebar .nav-item');
    
    navItems.forEach(item => {
        const text = item.querySelector('.nav-text');
        if (text) {
            const tooltipText = text.textContent;
            item.setAttribute('data-tooltip', tooltipText);
        }
    });
}

function removeTooltipsFromNavItems() {
    const navItems = document.querySelectorAll('.desktop-sidebar .nav-item');
    
    navItems.forEach(item => {
        item.removeAttribute('data-tooltip');
    });
}

// ========================================
// RESPONSIVE BEHAVIOR
// ========================================

function handleResponsiveNavigation() {
    // Initial check
    updateNavigationForScreenSize();
    
    // Listen for resize events
    window.addEventListener('resize', updateNavigationForScreenSize);
}

function updateNavigationForScreenSize() {
    const isMobile = window.innerWidth <= 768;
    const desktopSidebar = document.getElementById('desktopSidebar');
    const mobileBottomNav = document.getElementById('mobileBottomNav');
    const mainContent = document.getElementById('mainContent');
    
    if (isMobile) {
        // Mobile view
        if (desktopSidebar) {
            desktopSidebar.style.display = 'none';
        }
        if (mobileBottomNav) {
            mobileBottomNav.style.display = 'flex';
        }
        if (mainContent) {
            mainContent.classList.remove('sidebar-collapsed');
            mainContent.style.marginLeft = '0';
            mainContent.style.marginBottom = '70px';
        }
        
        // Close mobile sidebar if open
        closeMobileSidebar();
    } else {
        // Desktop view
        if (desktopSidebar) {
            desktopSidebar.style.display = 'block';
        }
        if (mobileBottomNav) {
            mobileBottomNav.style.display = 'none';
        }
        if (mainContent) {
            mainContent.style.marginBottom = '0';
            
            // Restore sidebar state
            const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
            if (isCollapsed) {
                mainContent.style.marginLeft = 'var(--sidebar-collapsed-width)';
                mainContent.classList.add('sidebar-collapsed');
            } else {
                mainContent.style.marginLeft = 'var(--sidebar-width)';
                mainContent.classList.remove('sidebar-collapsed');
            }
        }
    }
}

// ========================================
// NOTIFICATION BADGES
// ========================================

function updateNotificationBadges() {
    // Update notification dots
    const notificationDots = document.querySelectorAll('.notification-dot');
    notificationDots.forEach(dot => {
        // Add pulse animation
        dot.style.animation = 'pulse 2s infinite';
    });
    
    // You can add logic here to show/hide badges based on actual notifications
}

// ========================================
// THEME INTEGRATION
// ========================================

function updateNavigationTheme() {
    const isDark = document.body.classList.contains('dark-theme');
    
    // Update desktop sidebar
    const desktopSidebar = document.getElementById('desktopSidebar');
    if (desktopSidebar) {
        if (isDark) {
            desktopSidebar.classList.add('dark-theme');
        } else {
            desktopSidebar.classList.remove('dark-theme');
        }
    }
    
    // Update mobile elements
    const mobileBottomNav = document.getElementById('mobileBottomNav');
    const mobileSidebar = document.getElementById('mobileSidebar');
    
    if (mobileBottomNav) {
        if (isDark) {
            mobileBottomNav.classList.add('dark-theme');
        } else {
            mobileBottomNav.classList.remove('dark-theme');
        }
    }
    
    if (mobileSidebar) {
        if (isDark) {
            mobileSidebar.classList.add('dark-theme');
        } else {
            mobileSidebar.classList.remove('dark-theme');
        }
    }
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Navigation module loaded');
    initializeNavigation();
    updateNotificationBadges();
    
    // Listen for theme changes
    document.addEventListener('themeChanged', updateNavigationTheme);
});

// ========================================
// EXPORTS
// ========================================

window.NavigationManager = {
    toggleDesktopSidebar,
    collapseDesktopSidebar,
    expandDesktopSidebar,
    openMobileSidebar,
    closeMobileSidebar,
    updateNotificationBadges,
    updateNavigationTheme
};