// Dashboard functionality
function initializeDashboard() {
    // Initialize progress tracking
    initializeProgressTracking();
    
    // Initialize events
    initializeEvents();
    
    // Initialize quick access
    initializeQuickAccess();
    
    // Initialize motivational widget
    initializeMotivationalWidget();
    
    // Initialize notifications
    initializeDashboardNotifications();
    
    // Initialize dashboard animations
    initializeDashboardAnimations();
    
    // Initialize dashboard updates
    initializeDashboardUpdates();
}

function initializeProgressTracking() {
    const progressRing = document.querySelector('.progress-ring-fill');
    const progressPercentage = document.querySelector('.progress-percentage');
    
    if (progressRing && progressPercentage) {
        // Animate progress ring
        animateProgressRing(progressRing, 70); // 70% progress
        
        // Update progress details
        updateProgressDetails();
    }
}

function animateProgressRing(ring, percentage) {
    const radius = ring.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
    
    // Animate to target percentage
    const offset = circumference - (percentage / 100) * circumference;
    
    setTimeout(() => {
        ring.style.transition = 'stroke-dashoffset 1s ease-in-out';
        ring.style.strokeDashoffset = offset;
    }, 500);
}

function updateProgressDetails() {
    const progressItems = document.querySelectorAll('.progress-item');
    
    progressItems.forEach((item, index) => {
        // Animate each progress item
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 800 + (index * 100));
    });
}

function initializeEvents() {
    const eventsList = document.querySelector('.events-list');
    
    if (eventsList) {
        // Add click handlers to events
        const eventItems = eventsList.querySelectorAll('.event-item');
        
        eventItems.forEach(item => {
            item.addEventListener('click', function() {
                const eventTitle = this.querySelector('h4').textContent;
                showEventDetails(eventTitle);
            });
        });
        
        // Update event times
        updateEventTimes();
    }
}

function showEventDetails(eventTitle) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${eventTitle}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="event-details-content">
                    <div class="event-info">
                        <div class="info-item">
                            <i class="fas fa-calendar"></i>
                            <span>Fecha: 15 de Diciembre, 2024</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <span>Hora: 10:00 AM</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Ubicación: Aula 201</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-user"></i>
                            <span>Profesor: Dr. Juan Pérez</span>
                        </div>
                    </div>
                    <div class="event-description">
                        <h3>Descripción</h3>
                        <p>Este es un evento importante que requiere tu atención. Asegúrate de estar preparado y llegar a tiempo.</p>
                    </div>
                    <div class="event-actions">
                        <button class="btn btn-primary">
                            <i class="fas fa-calendar-plus"></i>
                            Agregar al Calendario
                        </button>
                        <button class="btn btn-secondary">
                            <i class="fas fa-bell"></i>
                            Configurar Recordatorio
                        </button>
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
}

function updateEventTimes() {
    const eventTimes = document.querySelectorAll('.event-time');
    
    eventTimes.forEach(timeElement => {
        const timeText = timeElement.textContent;
        
        // Convert relative times to actual times
        if (timeText === 'Mañana') {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            timeElement.textContent = tomorrow.toLocaleDateString('es-ES');
        }
    });
}

function initializeQuickAccess() {
    const quickAccessBtns = document.querySelectorAll('.quick-access-btn');
    
    quickAccessBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            handleQuickAccess(action);
        });
    });
}

function handleQuickAccess(action) {
    switch (action) {
        case 'library':
            navigateToPage('library');
            break;
        case 'payments':
            navigateToPage('payments');
            break;
        case 'calendar':
            showCalendarModal();
            break;
        case 'chat':
            navigateToPage('chat');
            break;
        case 'portfolio':
            navigateToPage('portfolio');
            break;
        case 'achievements':
            navigateToPage('achievements');
            break;
        default:
            console.log('Quick access action:', action);
    }
}

function showCalendarModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content calendar-modal">
            <div class="modal-header">
                <h2>Calendario</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="calendar-integration">
                    <div class="calendar-options">
                        <button class="btn btn-primary" onclick="integrateGoogleCalendar()">
                            <i class="fab fa-google"></i>
                            Google Calendar
                        </button>
                        <button class="btn btn-secondary" onclick="integrateOutlookCalendar()">
                            <i class="fab fa-microsoft"></i>
                            Outlook Calendar
                        </button>
                    </div>
                    <div class="calendar-preview">
                        <h3>Vista Previa del Calendario</h3>
                        <div class="mini-calendar" id="miniCalendar">
                            <!-- Mini calendar will be populated here -->
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Initialize mini calendar
    initializeMiniCalendar();
    
    // Add event listeners
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

function integrateGoogleCalendar() {
    // Simulate Google Calendar integration
    showNotification('Integración con Google Calendar iniciada', 'success');
    
    // In a real implementation, this would:
    // 1. Open Google OAuth flow
    // 2. Request calendar permissions
    // 3. Sync events
    // 4. Update the dashboard calendar
}

function integrateOutlookCalendar() {
    // Simulate Outlook Calendar integration
    showNotification('Integración con Outlook Calendar iniciada', 'success');
    
    // In a real implementation, this would:
    // 1. Open Microsoft OAuth flow
    // 2. Request calendar permissions
    // 3. Sync events
    // 4. Update the dashboard calendar
}

function initializeMiniCalendar() {
    const miniCalendar = document.getElementById('miniCalendar');
    if (miniCalendar) {
        // Create a simple mini calendar
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        
        miniCalendar.innerHTML = generateMiniCalendarHTML(currentMonth, currentYear);
    }
}

function generateMiniCalendarHTML(month, year) {
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    let html = `
        <div class="mini-calendar-header">
            <h4>${monthNames[month]} ${year}</h4>
        </div>
        <div class="mini-calendar-grid">
            <div class="mini-calendar-day-header">L</div>
            <div class="mini-calendar-day-header">M</div>
            <div class="mini-calendar-day-header">X</div>
            <div class="mini-calendar-day-header">J</div>
            <div class="mini-calendar-day-header">V</div>
            <div class="mini-calendar-day-header">S</div>
            <div class="mini-calendar-day-header">D</div>
    `;
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay.getDay(); i++) {
        html += '<div class="mini-calendar-day empty"></div>';
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === new Date().getDate() && month === new Date().getMonth();
        const hasEvent = [15, 18, 20].includes(day); // Mock events
        
        html += `
            <div class="mini-calendar-day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}">
                ${day}
            </div>
        `;
    }
    
    html += '</div>';
    
    return html;
}

function initializeMotivationalWidget() {
    const motivationalContent = document.querySelector('.motivational-content');
    
    if (motivationalContent) {
        // Update motivational quote daily
        updateMotivationalQuote();
        
        // Update verse of the day
        updateVerseOfTheDay();
    }
}

function updateMotivationalQuote() {
    const quotes = [
        {
            text: "El éxito no es la clave de la felicidad. La felicidad es la clave del éxito. Si amas lo que haces, tendrás éxito.",
            author: "Albert Schweitzer"
        },
        {
            text: "La educación es el arma más poderosa que puedes usar para cambiar el mundo.",
            author: "Nelson Mandela"
        },
        {
            text: "El futuro pertenece a aquellos que creen en la belleza de sus sueños.",
            author: "Eleanor Roosevelt"
        },
        {
            text: "No hay atajos para llegar a cualquier lugar que valga la pena.",
            author: "Beverly Sills"
        },
        {
            text: "La única manera de hacer un gran trabajo es amar lo que haces.",
            author: "Steve Jobs"
        }
    ];
    
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const quoteIndex = dayOfYear % quotes.length;
    
    const blockquote = document.querySelector('.motivational-content blockquote');
    const cite = document.querySelector('.motivational-content cite');
    
    if (blockquote && cite) {
        blockquote.textContent = quotes[quoteIndex].text;
        cite.textContent = `- ${quotes[quoteIndex].author}`;
    }
}

function updateVerseOfTheDay() {
    const verses = [
        {
            text: "Todo lo puedo en Cristo que me fortalece.",
            reference: "Filipenses 4:13"
        },
        {
            text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
            reference: "Jeremías 29:11"
        },
        {
            text: "Confía en Jehová de todo corazón, y no te apoyes en tu propia prudencia.",
            reference: "Proverbios 3:5"
        },
        {
            text: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien.",
            reference: "Romanos 8:28"
        },
        {
            text: "Jehová es mi pastor; nada me faltará.",
            reference: "Salmos 23:1"
        }
    ];
    
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const verseIndex = dayOfYear % verses.length;
    
    const verseText = document.querySelector('.verse-of-day p');
    const verseReference = document.querySelector('.verse-of-day span');
    
    if (verseText && verseReference) {
        verseText.textContent = verses[verseIndex].text;
        verseReference.textContent = `- ${verses[verseIndex].reference}`;
    }
}

function initializeDashboardNotifications() {
    const notificationsList = document.querySelector('.notifications-list');
    
    if (notificationsList) {
        // Add click handlers to notifications
        const notificationItems = notificationsList.querySelectorAll('.notification-item');
        
        notificationItems.forEach(item => {
            item.addEventListener('click', function() {
                const notificationTitle = this.querySelector('h4').textContent;
                showNotificationDetails(notificationTitle);
            });
        });
        
        // Update notification timestamps
        updateNotificationTimestamps();
    }
}

function showNotificationDetails(notificationTitle) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${notificationTitle}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="notification-details">
                    <div class="notification-meta">
                        <span class="notification-date">Hace 2 horas</span>
                        <span class="notification-priority urgent">Urgente</span>
                    </div>
                    <div class="notification-content">
                        <p>Esta es una notificación importante que requiere tu atención inmediata. Por favor, revisa los detalles y toma las acciones necesarias.</p>
                    </div>
                    <div class="notification-actions">
                        <button class="btn btn-primary">Marcar como Leído</button>
                        <button class="btn btn-secondary">Configurar Recordatorio</button>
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
}

function updateNotificationTimestamps() {
    // This would update relative timestamps like "Hace 2 horas"
    // For now, we'll just add some mock timestamps
    const timestamps = ['Hace 5 minutos', 'Hace 1 hora', 'Hace 3 horas'];
    const notificationItems = document.querySelectorAll('.notification-item');
    
    notificationItems.forEach((item, index) => {
        if (timestamps[index]) {
            const timestamp = document.createElement('span');
            timestamp.className = 'notification-timestamp';
            timestamp.textContent = timestamps[index];
            item.appendChild(timestamp);
        }
    });
}

function initializeDashboardAnimations() {
    // Animate dashboard cards on load
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    
    dashboardCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Add hover animations
    dashboardCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

function initializeDashboardUpdates() {
    // Update dashboard data periodically
    setInterval(() => {
        updateDashboardData();
    }, 30000); // Update every 30 seconds
    
    // Update progress ring
    setInterval(() => {
        updateProgressRing();
    }, 60000); // Update every minute
}

function updateDashboardData() {
    // Simulate data updates
    const progressPercentage = document.querySelector('.progress-percentage');
    if (progressPercentage) {
        const currentProgress = parseInt(progressPercentage.textContent);
        const newProgress = Math.min(currentProgress + Math.floor(Math.random() * 3), 100);
        
        if (newProgress !== currentProgress) {
            progressPercentage.textContent = newProgress + '%';
            animateProgressRing(document.querySelector('.progress-ring-fill'), newProgress);
        }
    }
}

function updateProgressRing() {
    const progressRing = document.querySelector('.progress-ring-fill');
    const progressPercentage = document.querySelector('.progress-percentage');
    
    if (progressRing && progressPercentage) {
        const currentProgress = parseInt(progressPercentage.textContent);
        animateProgressRing(progressRing, currentProgress);
    }
}

function updateDashboardTheme() {
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    
    dashboardCards.forEach(card => {
        const isDark = document.body.classList.contains('dark-theme');
        
        if (isDark) {
            card.style.backgroundColor = '#1A1A1A';
            card.style.borderColor = '#3A3A3A';
        } else {
            card.style.backgroundColor = '#FFFFFF';
            card.style.borderColor = '#E9ECEF';
        }
    });
}

// Export dashboard functions
window.DashboardManager = {
    initializeDashboard,
    updateDashboardData,
    updateDashboardTheme,
    showEventDetails,
    showNotificationDetails,
    integrateGoogleCalendar,
    integrateOutlookCalendar
};
