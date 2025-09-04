// Notifications functionality
function initializeNotifications() {
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const notificationList = document.getElementById('notificationList');
    
    if (notificationBtn && notificationDropdown) {
        // Add click handler to notification button
        notificationBtn.addEventListener('click', toggleNotificationDropdown);
        
        // Initialize notification list
        initializeNotificationList();
        
        // Start notification polling
        startNotificationPolling();
        
        // Initialize notification badges
        updateNotificationBadges();
    }
}

function toggleNotificationDropdown() {
    const dropdown = document.getElementById('notificationDropdown');
    const isActive = dropdown.classList.contains('active');
    
    if (isActive) {
        hideNotificationDropdown();
    } else {
        showNotificationDropdown();
    }
}

function showNotificationDropdown() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.classList.add('active');
    
    // Load notifications
    loadNotifications();
    
    // Mark notifications as viewed
    markNotificationsAsViewed();
}

function hideNotificationDropdown() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.classList.remove('active');
}

function initializeNotificationList() {
    const notificationList = document.getElementById('notificationList');
    
    // Add event listener for mark all as read
    const markAllReadBtn = document.querySelector('.mark-all-read');
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', markAllNotificationsAsRead);
    }
    
    // Load initial notifications
    loadNotifications();
}

function loadNotifications() {
    const notificationList = document.getElementById('notificationList');
    
    // Mock notifications data
    const notifications = [
        {
            id: 1,
            type: 'urgent',
            title: 'Matrícula Vence Mañana',
            message: 'Recuerda pagar tu matrícula antes del 15 de diciembre',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            read: false,
            icon: 'exclamation-triangle'
        },
        {
            id: 2,
            type: 'achievement',
            title: '¡Nueva Insignia!',
            message: 'Has obtenido la insignia "Estudiante Constante"',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
            read: false,
            icon: 'trophy'
        },
        {
            id: 3,
            type: 'event',
            title: 'Nuevo Evento',
            message: 'Taller de Liderazgo - 22 de diciembre',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
            read: true,
            icon: 'calendar'
        },
        {
            id: 4,
            type: 'course',
            title: 'Nuevo Material',
            message: 'Se ha subido nuevo material para Marketing Digital',
            timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
            read: true,
            icon: 'book'
        },
        {
            id: 5,
            type: 'payment',
            title: 'Pago Confirmado',
            message: 'Tu pago de matrícula ha sido procesado exitosamente',
            timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
            read: true,
            icon: 'check-circle'
        }
    ];
    
    // Filter unread notifications for the list
    const unreadNotifications = notifications.filter(n => !n.read);
    
    if (unreadNotifications.length === 0) {
        notificationList.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <p>No tienes notificaciones nuevas</p>
            </div>
        `;
    } else {
        notificationList.innerHTML = unreadNotifications.map(notification => `
            <div class="notification-item ${notification.type}" data-id="${notification.id}">
                <div class="notification-icon">
                    <i class="fas fa-${notification.icon}"></i>
                </div>
                <div class="notification-content">
                    <h4>${notification.title}</h4>
                    <p>${notification.message}</p>
                    <span class="notification-time">${formatNotificationTime(notification.timestamp)}</span>
                </div>
                <div class="notification-actions">
                    <button class="mark-read-btn" data-id="${notification.id}" title="Marcar como leído">
                        <i class="fas fa-check"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to notification items
        addNotificationEventListeners();
    }
    
    // Update notification count
    updateNotificationCount(unreadNotifications.length);
}

function addNotificationEventListeners() {
    const notificationItems = document.querySelectorAll('.notification-item');
    const markReadBtns = document.querySelectorAll('.mark-read-btn');
    
    // Add click handler to notification items
    notificationItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (!e.target.closest('.notification-actions')) {
                const notificationId = this.getAttribute('data-id');
                showNotificationDetails(notificationId);
            }
        });
    });
    
    // Add click handler to mark as read buttons
    markReadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const notificationId = this.getAttribute('data-id');
            markNotificationAsRead(notificationId);
        });
    });
}

function showNotificationDetails(notificationId) {
    // Mock notification details
    const notificationDetails = {
        1: {
            title: 'Matrícula Vence Mañana',
            content: 'Tu matrícula para el próximo ciclo académico vence mañana, 15 de diciembre. Es importante que realices el pago antes de la fecha límite para evitar recargos o problemas con tu inscripción.',
            actions: [
                { text: 'Pagar Ahora', type: 'primary', action: 'pay' },
                { text: 'Ver Detalles', type: 'secondary', action: 'details' }
            ]
        },
        2: {
            title: '¡Nueva Insignia!',
            content: 'Felicitaciones! Has obtenido la insignia "Estudiante Constante" por mantener una asistencia perfecta durante el último mes. ¡Sigue así!',
            actions: [
                { text: 'Ver Insignias', type: 'primary', action: 'achievements' },
                { text: 'Compartir', type: 'secondary', action: 'share' }
            ]
        }
    };
    
    const details = notificationDetails[notificationId];
    if (!details) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content notification-modal">
            <div class="modal-header">
                <h2>${details.title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="notification-details-content">
                    <p>${details.content}</p>
                    <div class="notification-actions">
                        ${details.actions.map(action => `
                            <button class="btn btn-${action.type}" data-action="${action.action}">
                                ${action.text}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Add action button handlers
    modal.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleNotificationAction(action, notificationId);
            document.body.removeChild(modal);
        });
    });
}

function handleNotificationAction(action, notificationId) {
    switch (action) {
        case 'pay':
            navigateToPage('payments');
            break;
        case 'details':
            // Show payment details
            break;
        case 'achievements':
            navigateToPage('achievements');
            break;
        case 'share':
            shareNotification(notificationId);
            break;
    }
}

function shareNotification(notificationId) {
    if (navigator.share) {
        navigator.share({
            title: 'Zegel IPAE - Notificación',
            text: 'He obtenido una nueva insignia en mi portal estudiantil!',
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareText = 'He obtenido una nueva insignia en mi portal estudiantil!';
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Enlace copiado al portapapeles', 'success');
        });
    }
}

function markNotificationAsRead(notificationId) {
    // In a real app, this would make an API call
    console.log('Marking notification as read:', notificationId);
    
    // Remove the notification from the list
    const notificationItem = document.querySelector(`[data-id="${notificationId}"]`);
    if (notificationItem) {
        notificationItem.style.opacity = '0';
        notificationItem.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            if (notificationItem.parentNode) {
                notificationItem.parentNode.removeChild(notificationItem);
            }
            
            // Reload notifications if list is empty
            const remainingNotifications = document.querySelectorAll('.notification-item');
            if (remainingNotifications.length === 0) {
                loadNotifications();
            }
        }, 300);
    }
    
    // Update notification count
    updateNotificationCount();
}

function markAllNotificationsAsRead() {
    const notificationItems = document.querySelectorAll('.notification-item');
    
    notificationItems.forEach(item => {
        const notificationId = item.getAttribute('data-id');
        markNotificationAsRead(notificationId);
    });
    
    showNotification('Todas las notificaciones marcadas como leídas', 'success');
}

function markNotificationsAsViewed() {
    // Mark notifications as viewed (not necessarily read)
    // This could trigger analytics or update read status
    console.log('Notifications viewed');
}

function updateNotificationCount(count = null) {
    const badge = document.getElementById('notificationBadge');
    
    if (count === null) {
        // Count unread notifications
        const unreadNotifications = document.querySelectorAll('.notification-item');
        count = unreadNotifications.length;
    }
    
    if (badge) {
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

function formatNotificationTime(timestamp) {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 1) {
        return 'Ahora mismo';
    } else if (minutes < 60) {
        return `Hace ${minutes} minuto${minutes > 1 ? 's' : ''}`;
    } else if (hours < 24) {
        return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
    } else if (days < 7) {
        return `Hace ${days} día${days > 1 ? 's' : ''}`;
    } else {
        return timestamp.toLocaleDateString('es-ES');
    }
}

function startNotificationPolling() {
    // Poll for new notifications every 30 seconds
    setInterval(() => {
        checkForNewNotifications();
    }, 30000);
}

function checkForNewNotifications() {
    // In a real app, this would make an API call to check for new notifications
    // For now, we'll simulate occasional new notifications
    if (Math.random() < 0.1) { // 10% chance of new notification
        addNewNotification();
    }
}

function addNewNotification() {
    const newNotifications = [
        {
            id: Date.now(),
            type: 'info',
            title: 'Nuevo Material Disponible',
            message: 'Se ha agregado nuevo contenido al curso de Liderazgo Empresarial',
            timestamp: new Date(),
            read: false,
            icon: 'book'
        },
        {
            id: Date.now(),
            type: 'event',
            title: 'Recordatorio de Clase',
            message: 'Tu clase de Marketing Digital comienza en 15 minutos',
            timestamp: new Date(),
            read: false,
            icon: 'clock'
        }
    ];
    
    const randomNotification = newNotifications[Math.floor(Math.random() * newNotifications.length)];
    
    // Add notification to the list
    const notificationList = document.getElementById('notificationList');
    const noNotifications = notificationList.querySelector('.no-notifications');
    
    if (noNotifications) {
        noNotifications.remove();
    }
    
    const notificationHTML = `
        <div class="notification-item ${randomNotification.type} new-notification" data-id="${randomNotification.id}">
            <div class="notification-icon">
                <i class="fas fa-${randomNotification.icon}"></i>
            </div>
            <div class="notification-content">
                <h4>${randomNotification.title}</h4>
                <p>${randomNotification.message}</p>
                <span class="notification-time">${formatNotificationTime(randomNotification.timestamp)}</span>
            </div>
            <div class="notification-actions">
                <button class="mark-read-btn" data-id="${randomNotification.id}" title="Marcar como leído">
                    <i class="fas fa-check"></i>
                </button>
            </div>
        </div>
    `;
    
    notificationList.insertAdjacentHTML('afterbegin', notificationHTML);
    
    // Add event listeners to the new notification
    const newNotificationItem = notificationList.querySelector(`[data-id="${randomNotification.id}"]`);
    if (newNotificationItem) {
        newNotificationItem.addEventListener('click', function(e) {
            if (!e.target.closest('.notification-actions')) {
                showNotificationDetails(randomNotification.id);
            }
        });
        
        const markReadBtn = newNotificationItem.querySelector('.mark-read-btn');
        if (markReadBtn) {
            markReadBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                markNotificationAsRead(randomNotification.id);
            });
        }
    }
    
    // Update notification count
    updateNotificationCount();
    
    // Show browser notification if permission is granted
    showBrowserNotification(randomNotification);
    
    // Animate the new notification
    setTimeout(() => {
        newNotificationItem.classList.remove('new-notification');
    }, 100);
}

function showBrowserNotification(notification) {
    if (Notification.permission === 'granted') {
        new Notification(notification.title, {
            body: notification.message,
            icon: '/favicon.ico',
            tag: notification.id
        });
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showBrowserNotification(notification);
            }
        });
    }
}

function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showNotification('Notificaciones habilitadas', 'success');
            } else {
                showNotification('Notificaciones deshabilitadas', 'warning');
            }
        });
    }
}

function updateNotificationTheme() {
    const notificationDropdown = document.getElementById('notificationDropdown');
    const notificationItems = document.querySelectorAll('.notification-item');
    
    if (notificationDropdown) {
        const isDark = document.body.classList.contains('dark-theme');
        
        if (isDark) {
            notificationDropdown.style.backgroundColor = '#1A1A1A';
            notificationDropdown.style.borderColor = '#3A3A3A';
        } else {
            notificationDropdown.style.backgroundColor = '#FFFFFF';
            notificationDropdown.style.borderColor = '#E9ECEF';
        }
    }
    
    notificationItems.forEach(item => {
        const isDark = document.body.classList.contains('dark-theme');
        
        if (isDark) {
            item.style.backgroundColor = '#2D2D2D';
            item.style.borderColor = '#3A3A3A';
        } else {
            item.style.backgroundColor = '#F8F9FA';
            item.style.borderColor = '#E9ECEF';
        }
    });
}

// Initialize notifications when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNotifications();
    
    // Request notification permission on first load
    if (localStorage.getItem('notificationPermissionRequested') !== 'true') {
        setTimeout(() => {
            requestNotificationPermission();
            localStorage.setItem('notificationPermissionRequested', 'true');
        }, 5000);
    }
    
    // Update theme when it changes
    document.addEventListener('themeChanged', updateNotificationTheme);
});

// Export notification functions
window.NotificationManager = {
    initializeNotifications,
    showNotificationDetails,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    updateNotificationCount,
    updateNotificationTheme,
    requestNotificationPermission
};
