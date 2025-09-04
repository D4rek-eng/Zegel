// Calendar functionality
function initializeCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const currentMonthElement = document.getElementById('currentMonth');
    
    if (calendarGrid) {
        // Initialize calendar with current month
        let currentDate = new Date();
        let currentMonth = currentDate.getMonth();
        let currentYear = currentDate.getFullYear();
        
        // Render initial calendar
        renderCalendar(currentMonth, currentYear);
        
        // Add event listeners for navigation
        if (prevMonthBtn) {
            prevMonthBtn.addEventListener('click', () => {
                currentMonth--;
                if (currentMonth < 0) {
                    currentMonth = 11;
                    currentYear--;
                }
                renderCalendar(currentMonth, currentYear);
            });
        }
        
        if (nextMonthBtn) {
            nextMonthBtn.addEventListener('click', () => {
                currentMonth++;
                if (currentMonth > 11) {
                    currentMonth = 0;
                    currentYear++;
                }
                renderCalendar(currentMonth, currentYear);
            });
        }
        
        // Add event listeners for calendar days
        addCalendarDayListeners();
        
        // Initialize calendar events
        initializeCalendarEvents();
    }
}

function renderCalendar(month, year) {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    
    if (!calendarGrid) return;
    
    // Update month/year display
    if (currentMonthElement) {
        const monthNames = [
            'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
            'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
        ];
        currentMonthElement.textContent = `${monthNames[month]} ${year}`;
    }
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Get today's date for highlighting
    const today = new Date();
    const isCurrentMonth = month === today.getMonth() && year === today.getFullYear();
    
    // Clear calendar grid
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const dayHeaders = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    dayHeaders.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'calendar-day calendar-day-header';
        dayHeader.textContent = day;
        calendarGrid.appendChild(dayHeader);
    });
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day other-month';
        emptyDay.textContent = '';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Check if this is today
        if (isCurrentMonth && day === today.getDate()) {
            dayElement.classList.add('today');
        }
        
        // Check if this day has events
        if (hasEventsOnDay(day, month, year)) {
            dayElement.classList.add('has-event');
        }
        
        // Add click handler
        dayElement.addEventListener('click', () => {
            showDayDetails(day, month, year);
        });
        
        calendarGrid.appendChild(dayElement);
    }
    
    // Add empty cells for days after the last day of the month
    const totalCells = calendarGrid.children.length - 7; // Subtract day headers
    const remainingCells = 42 - totalCells; // 6 rows * 7 days = 42 cells
    
    for (let i = 0; i < remainingCells; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day other-month';
        emptyDay.textContent = '';
        calendarGrid.appendChild(emptyDay);
    }
}

function hasEventsOnDay(day, month, year) {
    // Mock events data
    const events = [
        { day: 15, month: 11, year: 2024, title: 'Vence Matrícula', type: 'urgent' },
        { day: 18, month: 11, year: 2024, title: 'Examen Final - Marketing', type: 'exam' },
        { day: 20, month: 11, year: 2024, title: 'Presentación de Proyectos', type: 'presentation' },
        { day: 22, month: 11, year: 2024, title: 'Taller de Liderazgo', type: 'workshop' },
        { day: 25, month: 11, year: 2024, title: 'Vacaciones de Navidad', type: 'holiday' }
    ];
    
    return events.some(event => 
        event.day === day && 
        event.month === month && 
        event.year === year
    );
}

function getEventsOnDay(day, month, year) {
    // Mock events data
    const events = [
        { day: 15, month: 11, year: 2024, title: 'Vence Matrícula', type: 'urgent', time: '23:59', description: 'Último día para pagar la matrícula del próximo ciclo' },
        { day: 18, month: 11, year: 2024, title: 'Examen Final - Marketing', type: 'exam', time: '10:00', description: 'Examen final del curso de Marketing Digital' },
        { day: 20, month: 11, year: 2024, title: 'Presentación de Proyectos', type: 'presentation', time: '14:00', description: 'Presentación final de proyectos de Gestión' },
        { day: 22, month: 11, year: 2024, title: 'Taller de Liderazgo', type: 'workshop', time: '09:00', description: 'Taller práctico de habilidades de liderazgo' },
        { day: 25, month: 11, year: 2024, title: 'Vacaciones de Navidad', type: 'holiday', time: '00:00', description: 'Inicio de las vacaciones de Navidad' }
    ];
    
    return events.filter(event => 
        event.day === day && 
        event.month === month && 
        event.year === year
    );
}

function showDayDetails(day, month, year) {
    const events = getEventsOnDay(day, month, year);
    const date = new Date(year, month, day);
    const formattedDate = date.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content calendar-modal">
            <div class="modal-header">
                <h2>${formattedDate}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="day-events">
                    ${events.length > 0 ? `
                        <div class="events-list">
                            ${events.map(event => `
                                <div class="event-item ${event.type}">
                                    <div class="event-time">${event.time}</div>
                                    <div class="event-details">
                                        <h4>${event.title}</h4>
                                        <p>${event.description}</p>
                                    </div>
                                    <div class="event-actions">
                                        <button class="btn btn-sm btn-primary" onclick="addToCalendar('${event.title}', '${event.time}', '${day}/${month + 1}/${year}')">
                                            <i class="fas fa-calendar-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <div class="no-events">
                            <i class="fas fa-calendar-day"></i>
                            <p>No hay eventos programados para este día</p>
                        </div>
                    `}
                </div>
                <div class="day-actions">
                    <button class="btn btn-primary" onclick="addEventToDay(${day}, ${month}, ${year})">
                        <i class="fas fa-plus"></i>
                        Agregar Evento
                    </button>
                    <button class="btn btn-secondary" onclick="exportDayToCalendar(${day}, ${month}, ${year})">
                        <i class="fas fa-download"></i>
                        Exportar Día
                    </button>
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

function addToCalendar(eventTitle, eventTime, eventDate) {
    // Create calendar event data
    const eventData = {
        title: eventTitle,
        start: `${eventDate} ${eventTime}`,
        description: `Evento de Zegel IPAE: ${eventTitle}`
    };
    
    // Generate calendar file content
    const icsContent = generateICSContent(eventData);
    
    // Download the calendar file
    downloadCalendarFile(icsContent, `${eventTitle.replace(/\s+/g, '_')}.ics`);
    
    showNotification('Evento agregado al calendario', 'success');
}

function generateICSContent(eventData) {
    const startDate = new Date(eventData.start);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration
    
    const formatDate = (date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    
    return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Zegel IPAE//Calendar Event//EN
BEGIN:VEVENT
UID:${Date.now()}@zegelipae.edu.pe
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startDate)}
DTEND:${formatDate(endDate)}
SUMMARY:${eventData.title}
DESCRIPTION:${eventData.description}
LOCATION:Zegel IPAE
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;
}

function downloadCalendarFile(content, filename) {
    const blob = new Blob([content], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
}

function addEventToDay(day, month, year) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Agregar Evento</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <form class="event-form" id="eventForm">
                    <div class="form-group">
                        <label for="eventTitle">Título del Evento</label>
                        <input type="text" id="eventTitle" name="title" required>
                    </div>
                    <div class="form-group">
                        <label for="eventTime">Hora</label>
                        <input type="time" id="eventTime" name="time" required>
                    </div>
                    <div class="form-group">
                        <label for="eventDescription">Descripción</label>
                        <textarea id="eventDescription" name="description" rows="3"></textarea>
                    </div>
                    <div class="form-group">
                        <label for="eventType">Tipo de Evento</label>
                        <select id="eventType" name="type">
                            <option value="class">Clase</option>
                            <option value="exam">Examen</option>
                            <option value="assignment">Tarea</option>
                            <option value="meeting">Reunión</option>
                            <option value="personal">Personal</option>
                        </select>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Agregar Evento</button>
                        <button type="button" class="btn btn-secondary modal-close">Cancelar</button>
                    </div>
                </form>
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
    
    // Handle form submission
    const form = modal.querySelector('#eventForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const eventData = {
            title: formData.get('title'),
            time: formData.get('time'),
            description: formData.get('description'),
            type: formData.get('type'),
            day: day,
            month: month,
            year: year
        };
        
        // In a real app, this would save to the backend
        console.log('New event:', eventData);
        
        showNotification('Evento agregado exitosamente', 'success');
        document.body.removeChild(modal);
        
        // Refresh calendar to show new event
        renderCalendar(month, year);
    });
}

function exportDayToCalendar(day, month, year) {
    const events = getEventsOnDay(day, month, year);
    
    if (events.length === 0) {
        showNotification('No hay eventos para exportar', 'warning');
        return;
    }
    
    // Generate ICS content for all events
    let icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Zegel IPAE//Calendar Export//EN`;
    
    events.forEach(event => {
        const eventData = {
            title: event.title,
            start: `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')} ${event.time}`,
            description: event.description
        };
        
        icsContent += generateICSContent(eventData).replace('BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Zegel IPAE//Calendar Event//EN\n', '');
    });
    
    icsContent += '\nEND:VCALENDAR';
    
    // Download the calendar file
    const filename = `eventos_${day}_${month + 1}_${year}.ics`;
    downloadCalendarFile(icsContent, filename);
    
    showNotification('Eventos exportados exitosamente', 'success');
}

function addCalendarDayListeners() {
    // This function is called after rendering the calendar
    // Event listeners are added in the renderCalendar function
}

function initializeCalendarEvents() {
    // Initialize calendar-specific events and functionality
    console.log('Calendar events initialized');
}

function updateCalendarTheme() {
    const calendarGrid = document.getElementById('calendarGrid');
    const calendarDays = document.querySelectorAll('.calendar-day');
    
    if (calendarGrid) {
        const isDark = document.body.classList.contains('dark-theme');
        
        calendarDays.forEach(day => {
            if (isDark) {
                day.style.color = '#B0B0B0';
            } else {
                day.style.color = '#6C757D';
            }
        });
    }
}

// Google Calendar integration
function integrateWithGoogleCalendar() {
    // This would integrate with Google Calendar API
    // For now, we'll show a modal with instructions
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Integración con Google Calendar</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="integration-instructions">
                    <h3>Pasos para integrar:</h3>
                    <ol>
                        <li>Ve a Google Calendar</li>
                        <li>Haz clic en el "+" junto a "Otros calendarios"</li>
                        <li>Selecciona "Desde URL"</li>
                        <li>Pega esta URL: <code>https://calendar.zegelipae.edu.pe/feed</code></li>
                        <li>Haz clic en "Agregar calendario"</li>
                    </ol>
                    <p>Los eventos de Zegel IPAE aparecerán automáticamente en tu Google Calendar.</p>
                </div>
                <div class="integration-actions">
                    <button class="btn btn-primary" onclick="openGoogleCalendar()">
                        <i class="fab fa-google"></i>
                        Abrir Google Calendar
                    </button>
                    <button class="btn btn-secondary" onclick="copyCalendarURL()">
                        <i class="fas fa-copy"></i>
                        Copiar URL
                    </button>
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

function openGoogleCalendar() {
    window.open('https://calendar.google.com', '_blank');
}

function copyCalendarURL() {
    const url = 'https://calendar.zegelipae.edu.pe/feed';
    navigator.clipboard.writeText(url).then(() => {
        showNotification('URL copiada al portapapeles', 'success');
    });
}

// Outlook Calendar integration
function integrateWithOutlookCalendar() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Integración con Outlook Calendar</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="integration-instructions">
                    <h3>Pasos para integrar:</h3>
                    <ol>
                        <li>Ve a Outlook Calendar</li>
                        <li>Haz clic en "Agregar calendario"</li>
                        <li>Selecciona "Suscribirse desde web"</li>
                        <li>Pega esta URL: <code>https://calendar.zegelipae.edu.pe/feed</code></li>
                        <li>Haz clic en "Importar"</li>
                    </ol>
                    <p>Los eventos de Zegel IPAE aparecerán automáticamente en tu Outlook Calendar.</p>
                </div>
                <div class="integration-actions">
                    <button class="btn btn-primary" onclick="openOutlookCalendar()">
                        <i class="fab fa-microsoft"></i>
                        Abrir Outlook Calendar
                    </button>
                    <button class="btn btn-secondary" onclick="copyCalendarURL()">
                        <i class="fas fa-copy"></i>
                        Copiar URL
                    </button>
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

function openOutlookCalendar() {
    window.open('https://outlook.live.com/calendar', '_blank');
}

// Initialize calendar when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCalendar();
    
    // Update theme when it changes
    document.addEventListener('themeChanged', updateCalendarTheme);
});

// Export calendar functions
window.CalendarManager = {
    initializeCalendar,
    renderCalendar,
    showDayDetails,
    addEventToDay,
    exportDayToCalendar,
    integrateWithGoogleCalendar,
    integrateWithOutlookCalendar,
    updateCalendarTheme
};
