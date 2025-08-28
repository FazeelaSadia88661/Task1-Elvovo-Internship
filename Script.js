// Select sidebar and toggle button
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggle-btn');

// Initialize sidebar state based on screen size
function initializeSidebar() {
    if (window.innerWidth <= 768) {
        sidebar.classList.add('collapsed');
        sidebar.classList.remove('expanded');
    } else {
        sidebar.classList.remove('collapsed', 'expanded');
    }
}

// Toggle sidebar open/close on button click
toggleBtn.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('expanded');
        sidebar.classList.toggle('collapsed');
    } else {
        sidebar.classList.toggle('collapsed');
        sidebar.classList.remove('expanded');
    }
});

// Adjust sidebar state on window resize
window.addEventListener('resize', () => {
    initializeSidebar();
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeSidebar);