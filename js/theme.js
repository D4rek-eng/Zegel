// Theme management functionality
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    applyTheme(savedTheme);
    
    // Add event listener to theme toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Listen for system theme changes
    if (window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addListener(handleSystemThemeChange);
    }
    
    // Initialize theme toggle icon
    updateThemeToggleIcon();
}

function toggleTheme() {
    const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    applyTheme(newTheme);
    saveTheme(newTheme);
    
    // Show transition effect
    showThemeTransition();
    
    // Update theme toggle icon
    updateThemeToggleIcon();
    
    // Dispatch theme change event
    dispatchThemeChangeEvent(newTheme);
}

function applyTheme(theme) {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    
    // Remove existing theme classes
    body.classList.remove('light-theme', 'dark-theme');
    
    // Add new theme class
    if (theme === 'dark') {
        body.classList.add('dark-theme');
    } else {
        body.classList.add('light-theme');
    }
    
    // Update meta theme-color for mobile browsers
    updateMetaThemeColor(theme);
    
    // Update theme toggle button
    if (themeToggle) {
        themeToggle.setAttribute('data-theme', theme);
    }
}

function saveTheme(theme) {
    localStorage.setItem('theme', theme);
}

function loadTheme() {
    return localStorage.getItem('theme') || 'light';
}

function updateThemeToggleIcon() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle?.querySelector('i');
    
    if (icon) {
        const isDark = document.body.classList.contains('dark-theme');
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function updateMetaThemeColor(theme) {
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (!metaThemeColor) {
        metaThemeColor = document.createElement('meta');
        metaThemeColor.name = 'theme-color';
        document.head.appendChild(metaThemeColor);
    }
    
    metaThemeColor.content = theme === 'dark' ? '#1A1A1A' : '#4A90E2';
}

function handleSystemThemeChange(e) {
    const savedTheme = loadTheme();
    
    // Only auto-switch if user hasn't manually set a preference
    if (!localStorage.getItem('theme')) {
        const systemTheme = e.matches ? 'dark' : 'light';
        applyTheme(systemTheme);
        updateThemeToggleIcon();
    }
}

function showThemeTransition() {
    const overlay = document.createElement('div');
    overlay.className = 'theme-transition-overlay';
    document.body.appendChild(overlay);
    
    // Trigger transition
    setTimeout(() => {
        overlay.classList.add('active');
    }, 10);
    
    // Remove overlay after transition
    setTimeout(() => {
        overlay.classList.remove('active');
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
        }, 300);
    }, 150);
}

function dispatchThemeChangeEvent(theme) {
    const event = new CustomEvent('themeChanged', {
        detail: { theme }
    });
    document.dispatchEvent(event);
}

// Theme-aware component updates
function updateComponentThemes() {
    // Update sidebar theme
    if (window.SidebarManager) {
        window.SidebarManager.updateSidebarTheme();
    }
    
    // Update dashboard theme
    if (window.DashboardManager) {
        window.DashboardManager.updateDashboardTheme();
    }
    
    // Update calendar theme
    if (window.CalendarManager) {
        window.CalendarManager.updateCalendarTheme();
    }
    
    // Update notifications theme
    if (window.NotificationManager) {
        window.NotificationManager.updateNotificationTheme();
    }
}

// Theme utilities
function getCurrentTheme() {
    return document.body.classList.contains('dark-theme') ? 'dark' : 'light';
}

function isDarkTheme() {
    return getCurrentTheme() === 'dark';
}

function isLightTheme() {
    return getCurrentTheme() === 'light';
}

// Theme-aware color utilities
function getThemeColor(colorName) {
    const isDark = isDarkTheme();
    const colors = {
        primary: isDark ? '#4A90E2' : '#4A90E2',
        secondary: isDark ? '#7B68EE' : '#7B68EE',
        success: isDark ? '#4ECDC4' : '#4ECDC4',
        warning: isDark ? '#FFE66D' : '#FFE66D',
        danger: isDark ? '#FF6B6B' : '#FF6B6B',
        background: isDark ? '#1A1A1A' : '#FFFFFF',
        surface: isDark ? '#2D2D2D' : '#F8F9FA',
        text: isDark ? '#FFFFFF' : '#2C3E50',
        textSecondary: isDark ? '#B0B0B0' : '#6C757D'
    };
    
    return colors[colorName] || colors.primary;
}

// Theme-aware image handling
function updateImagesForTheme() {
    const images = document.querySelectorAll('img[data-theme-aware]');
    
    images.forEach(img => {
        const isDark = isDarkTheme();
        const lightSrc = img.getAttribute('data-light-src');
        const darkSrc = img.getAttribute('data-dark-src');
        
        if (isDark && darkSrc) {
            img.src = darkSrc;
        } else if (!isDark && lightSrc) {
            img.src = lightSrc;
        }
    });
}

// Theme-aware chart colors
function getChartColors() {
    const isDark = isDarkTheme();
    
    return {
        primary: isDark ? '#4A90E2' : '#4A90E2',
        secondary: isDark ? '#7B68EE' : '#7B68EE',
        success: isDark ? '#4ECDC4' : '#4ECDC4',
        warning: isDark ? '#FFE66D' : '#FFE66D',
        danger: isDark ? '#FF6B6B' : '#FF6B6B',
        background: isDark ? '#2D2D2D' : '#FFFFFF',
        text: isDark ? '#FFFFFF' : '#2C3E50',
        grid: isDark ? '#3A3A3A' : '#E9ECEF'
    };
}

// Theme-aware form styling
function updateFormThemes() {
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        const isDark = isDarkTheme();
        
        if (isDark) {
            input.style.backgroundColor = '#2D2D2D';
            input.style.color = '#FFFFFF';
            input.style.borderColor = '#3A3A3A';
        } else {
            input.style.backgroundColor = '#FFFFFF';
            input.style.color = '#2C3E50';
            input.style.borderColor = '#E9ECEF';
        }
    });
}

// Theme-aware modal styling
function updateModalThemes() {
    const modals = document.querySelectorAll('.modal-overlay');
    
    modals.forEach(modal => {
        const isDark = isDarkTheme();
        
        if (isDark) {
            modal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        } else {
            modal.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        }
    });
}

// Theme persistence across tabs
function initializeThemeSync() {
    // Listen for storage changes from other tabs
    window.addEventListener('storage', function(e) {
        if (e.key === 'theme') {
            applyTheme(e.newValue);
            updateThemeToggleIcon();
            updateComponentThemes();
        }
    });
    
    // Sync theme on page load
    const savedTheme = loadTheme();
    if (savedTheme) {
        applyTheme(savedTheme);
        updateThemeToggleIcon();
    }
}

// Theme accessibility features
function initializeThemeAccessibility() {
    // Add keyboard shortcut for theme toggle (Ctrl/Cmd + Shift + T)
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
            e.preventDefault();
            toggleTheme();
        }
    });
    
    // Add theme toggle to accessibility menu
    addThemeToggleToAccessibilityMenu();
}

function addThemeToggleToAccessibilityMenu() {
    // This would integrate with an accessibility menu if it exists
    const accessibilityMenu = document.getElementById('accessibilityMenu');
    
    if (accessibilityMenu) {
        const themeOption = document.createElement('div');
        themeOption.className = 'accessibility-option';
        themeOption.innerHTML = `
            <label>
                <input type="checkbox" id="darkModeToggle">
                Modo Oscuro
            </label>
        `;
        
        accessibilityMenu.appendChild(themeOption);
        
        const toggle = themeOption.querySelector('#darkModeToggle');
        toggle.checked = isDarkTheme();
        
        toggle.addEventListener('change', function() {
            toggleTheme();
        });
    }
}

// Initialize theme system
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeThemeSync();
    initializeThemeAccessibility();
    
    // Listen for theme changes and update components
    document.addEventListener('themeChanged', function(e) {
        updateComponentThemes();
        updateImagesForTheme();
        updateFormThemes();
        updateModalThemes();
    });
});

// Export theme functions
window.ThemeManager = {
    toggleTheme,
    applyTheme,
    getCurrentTheme,
    isDarkTheme,
    isLightTheme,
    getThemeColor,
    getChartColors,
    updateComponentThemes
};
