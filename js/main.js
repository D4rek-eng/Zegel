// Main JavaScript file for Zegel IPAE 2.0
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    // Initialize all modules
    initializeApp();
    
    // Initialize mobile menu (working version from test-mobile.html)
    initializeMobileMenu();
    
    // Initialize new mobile menu
    initializeNewMobileMenu();
});

function initializeApp() {
    console.log('Initializing Zegel IPAE 2.0...');
    
    // Initialize theme
    initializeTheme();
    
    // Initialize sidebar
    initializeSidebar();
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize search
    initializeSearch();
    
    // Initialize notifications
    initializeNotifications();
    
    // Initialize user profile
    initializeUserProfile();
    
    // Initialize dashboard
    initializeDashboard();
    
    // Initialize calendar
    initializeCalendar();
    
    // Initialize quick access
    initializeQuickAccess();
    
    // Initialize gamification
    initializeGamification();
    
    // Initialize responsive behavior
    initializeResponsive();
    
    console.log('Zegel IPAE 2.0 initialized successfully');
}

// Navigation functionality
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(page => page.classList.remove('active'));
            
            // Show target page
            const targetPageElement = document.getElementById(targetPage + 'Page');
            if (targetPageElement) {
                targetPageElement.classList.add('active');
                
                // Update page title
                updatePageTitle(targetPage);
                
                // Scroll to top
                window.scrollTo(0, 0);
            }
        });
    });
}

function updatePageTitle(pageName) {
    const titles = {
        'dashboard': 'Dashboard',
        'courses': 'Mis Cursos',
        'library': 'Biblioteca',
        'guide': 'Guía Académica',
        'payments': 'Pagos',
        'procedures': 'Trámites',
        'benefits': 'Beneficios',
        'publications': 'Publicaciones',
        'surveys': 'Encuestas',
        'chat': 'Chat',
        'portfolio': 'Mi Portafolio',
        'achievements': 'Logros'
    };
    
    document.title = `${titles[pageName] || 'Zegel IPAE 2.0'} - Portal Estudiantil`;
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const query = this.value.trim();
            
            if (query.length > 2) {
                searchTimeout = setTimeout(() => {
                    performSearch(query);
                }, 300);
            } else {
                hideSearchResults();
            }
        });
        
        searchInput.addEventListener('focus', function() {
            if (this.value.trim().length > 2) {
                showSearchResults();
            }
        });
        
        searchInput.addEventListener('blur', function() {
            // Delay hiding to allow clicking on results
            setTimeout(() => {
                hideSearchResults();
            }, 200);
        });
    }
}

function performSearch(query) {
    // Simulate search results
    const mockResults = [
        { type: 'course', title: 'Matemáticas Financieras', description: 'Curso de matemáticas aplicadas a las finanzas' },
        { type: 'event', title: 'Examen Final - Marketing', description: 'Examen final del curso de Marketing Digital' },
        { type: 'document', title: 'Guía de Estudio', description: 'Material de apoyo para el curso' },
        { type: 'announcement', title: 'Vence Matrícula', description: 'Recordatorio de pago de matrícula' }
    ];
    
    const filteredResults = mockResults.filter(result => 
        result.title.toLowerCase().includes(query.toLowerCase()) ||
        result.description.toLowerCase().includes(query.toLowerCase())
    );
    
    displaySearchResults(filteredResults);
}

function displaySearchResults(results) {
    const searchContainer = document.querySelector('.search-container');
    let resultsContainer = document.getElementById('searchResults');
    
    if (!resultsContainer) {
        resultsContainer = document.createElement('div');
        resultsContainer.id = 'searchResults';
        resultsContainer.className = 'search-results';
        searchContainer.appendChild(resultsContainer);
    }
    
    if (results.length === 0) {
        resultsContainer.innerHTML = '<div class="no-results">No se encontraron resultados</div>';
    } else {
        resultsContainer.innerHTML = results.map(result => `
            <div class="search-result-item" data-type="${result.type}">
                <div class="result-icon">
                    <i class="fas fa-${getResultIcon(result.type)}"></i>
                </div>
                <div class="result-content">
                    <h4>${result.title}</h4>
                    <p>${result.description}</p>
                </div>
            </div>
        `).join('');
    }
    
    showSearchResults();
}

function getResultIcon(type) {
    const icons = {
        'course': 'graduation-cap',
        'event': 'calendar',
        'document': 'file-alt',
        'announcement': 'bullhorn'
    };
    return icons[type] || 'search';
}

function showSearchResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (resultsContainer) {
        resultsContainer.style.display = 'block';
    }
}

function hideSearchResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (resultsContainer) {
        resultsContainer.style.display = 'none';
    }
}

// User profile functionality
function initializeUserProfile() {
    const userProfile = document.getElementById('userProfile');
    
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            showUserMenu();
        });
    }
}

function showUserMenu() {
    // Create user menu if it doesn't exist
    let userMenu = document.getElementById('userMenu');
    
    if (!userMenu) {
        userMenu = document.createElement('div');
        userMenu.id = 'userMenu';
        userMenu.className = 'user-menu';
        userMenu.innerHTML = `
            <div class="user-menu-item" data-action="profile">
                <i class="fas fa-user"></i>
                <span>Mi Perfil</span>
            </div>
            <div class="user-menu-item" data-action="settings">
                <i class="fas fa-cog"></i>
                <span>Configuración</span>
            </div>
            <div class="user-menu-item" data-action="help">
                <i class="fas fa-question-circle"></i>
                <span>Ayuda</span>
            </div>
            <div class="user-menu-divider"></div>
            <div class="user-menu-item" data-action="logout">
                <i class="fas fa-sign-out-alt"></i>
                <span>Cerrar Sesión</span>
            </div>
        `;
        
        document.body.appendChild(userMenu);
        
        // Add event listeners
        userMenu.querySelectorAll('.user-menu-item').forEach(item => {
            item.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                handleUserMenuAction(action);
                hideUserMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!userProfile.contains(e.target) && !userMenu.contains(e.target)) {
                hideUserMenu();
            }
        });
    }
    
    // Position and show menu
    const userProfile = document.getElementById('userProfile');
    const rect = userProfile.getBoundingClientRect();
    
    userMenu.style.top = (rect.bottom + 5) + 'px';
    userMenu.style.right = (window.innerWidth - rect.right) + 'px';
    userMenu.classList.add('active');
}

function hideUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.remove('active');
    }
}

function handleUserMenuAction(action) {
    switch (action) {
        case 'profile':
            // Navigate to profile page
            navigateToPage('portfolio');
            break;
        case 'settings':
            showSettingsModal();
            break;
        case 'help':
            showHelpModal();
            break;
        case 'logout':
            handleLogout();
            break;
    }
}

function navigateToPage(pageName) {
    const navItem = document.querySelector(`[data-page="${pageName}"]`);
    if (navItem) {
        navItem.click();
    }
}

function showSettingsModal() {
    // Create settings modal
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Configuración</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="setting-item">
                    <label>Notificaciones</label>
                    <input type="checkbox" id="notificationsEnabled" checked>
                </div>
                <div class="setting-item">
                    <label>Modo Oscuro</label>
                    <input type="checkbox" id="darkModeEnabled">
                </div>
                <div class="setting-item">
                    <label>Idioma</label>
                    <select id="languageSelect">
                        <option value="es">Español</option>
                        <option value="en">English</option>
                    </select>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary">Guardar</button>
                <button class="btn btn-secondary modal-close">Cancelar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    modal.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function showHelpModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Ayuda y Soporte</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="help-section">
                    <h3>Contacto</h3>
                    <p>Email: soporte@zegelipae.edu.pe</p>
                    <p>Teléfono: (01) 123-4567</p>
                    <p>Horario: Lunes a Viernes 8:00 AM - 6:00 PM</p>
                </div>
                <div class="help-section">
                    <h3>Preguntas Frecuentes</h3>
                    <p>Consulta nuestra sección de preguntas frecuentes para resolver dudas comunes.</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary modal-close">Cerrar</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
            document.body.removeChild(modal);
        });
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function handleLogout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        // Simulate logout
        localStorage.removeItem('userToken');
        window.location.href = 'login.html';
    }
}

// Responsive functionality
function initializeResponsive() {
    // Handle window resize
    window.addEventListener('resize', handleResize);
    
    // Initial resize check
    handleResize();
}

function handleResize() {
    const isMobile = window.innerWidth <= 768;
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    
    if (isMobile) {
        sidebar.classList.add('mobile');
        mainContent.classList.add('mobile');
        // Cerrar sidebar si está abierto al cambiar a móvil
        if (sidebar.classList.contains('mobile-open')) {
            closeMobileSidebar();
        }
    } else {
        sidebar.classList.remove('mobile');
        mainContent.classList.remove('mobile');
        // Cerrar sidebar móvil al cambiar a desktop
        closeMobileSidebar();
    }
}

// Mobile menu functions (working version from test-mobile.html)
function initializeMobileMenu() {
    console.log('DOM loaded, initializing mobile menu');
    
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        console.log('Sidebar toggle button found');
        sidebarToggle.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Sidebar toggle clicked');
            toggleMobileSidebar();
        });
    } else {
        console.log('Sidebar toggle button not found');
    }
}

function toggleMobileSidebar() {
    console.log('toggleMobileSidebar called');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar.classList.contains('mobile-open')) {
        closeMobileSidebar();
    } else {
        openMobileSidebar();
    }
}

function openMobileSidebar() {
    console.log('Opening mobile sidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = createSidebarOverlay();
    
    sidebar.classList.add('mobile-open');
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
}

function closeMobileSidebar() {
    console.log('Closing mobile sidebar');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (overlay) {
        overlay.classList.remove('active');
        setTimeout(() => {
            if (overlay.parentNode) {
                document.body.removeChild(overlay);
            }
        }, 300);
    }
    
    sidebar.classList.remove('mobile-open');
    document.body.style.overflow = '';
}

function createSidebarOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'sidebarOverlay';
    overlay.className = 'sidebar-overlay';
    
    overlay.addEventListener('click', closeMobileSidebar);
    
    return overlay;
}

// New Mobile Menu Functions (Independent)
function initializeNewMobileMenu() {
    console.log('Initializing new mobile menu...');
    
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('New mobile menu button clicked');
            openNewMobileMenu();
        });
    }
    
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('New mobile menu close clicked');
            closeNewMobileMenu();
        });
    }
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', function(e) {
            if (e.target === mobileMenuOverlay) {
                console.log('New mobile menu overlay clicked');
                closeNewMobileMenu();
            }
        });
    }
    
    // Add click handlers to menu items
    const mobileMenuItems = document.querySelectorAll('.mobile-menu-item');
    mobileMenuItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            console.log('Mobile menu item clicked:', page);
            
            // Navigate to page
            navigateToPage(page);
            
            // Close menu
            closeNewMobileMenu();
        });
    });
}

function openNewMobileMenu() {
    console.log('Opening new mobile menu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            mobileMenuOverlay.classList.add('active');
        }, 10);
    }
}

function closeNewMobileMenu() {
    console.log('Closing new mobile menu');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    
    if (mobileMenuOverlay) {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
        
        setTimeout(() => {
            mobileMenuOverlay.style.display = 'none';
        }, 300);
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    });
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function formatDate(date) {
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

function formatTime(date) {
    return new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

// Export functions for use in other modules
window.ZegelIPAE = {
    showNotification,
    formatDate,
    formatTime,
    navigateToPage
};
