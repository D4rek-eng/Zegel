document.addEventListener('DOMContentLoaded', function() {
    // Simulated data for demonstration
    const courseData = {
        title: "Curso de Ejemplo",
        progress: 45, // percentage
        status: "en-curso", // en-curso, pendiente, finalizado
        teacher: "Profesor Ejemplo",
        modality: "Presencial",
        schedule: "Lunes y Miércoles 18:00-20:00",
        links: {
            materials: "#",
            forums: "#",
            evaluations: "#"
        }
    };

    // Populate the page with data
    document.getElementById('course-title').textContent = courseData.title;
    document.getElementById('progress').style.width = courseData.progress + "%";
    const statusEl = document.getElementById('course-status');
    statusEl.textContent = courseData.status.replace('-', ' ').toUpperCase();
    statusEl.className = 'status ' + courseData.status;
    document.getElementById('teacher-name').textContent = courseData.teacher;
    document.getElementById('modality').textContent = courseData.modality;
    document.getElementById('schedule').textContent = courseData.schedule;
    document.getElementById('link-materials').href = courseData.links.materials;
    document.getElementById('link-forums').href = courseData.links.forums;
    document.getElementById('link-evaluations').href = courseData.links.evaluations;

    // Add calendar button functionality
    document.getElementById('btn-add-calendar').addEventListener('click', function() {
        alert('Clase añadida al calendario');
    });
});
