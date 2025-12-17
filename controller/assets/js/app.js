/* ====================================
   CONTROLLER DASHBOARD - UI INTERACTIONS
   Minimal JS for visual-only interactions
   ==================================== */

document.addEventListener('DOMContentLoaded', function() {

  // Mobile Sidebar Toggle
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const sidebar = document.querySelector('.sidebar');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.toggle('mobile-open');
    });

    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInside = sidebar.contains(event.target) || menuToggle.contains(event.target);
      if (!isClickInside && sidebar.classList.contains('mobile-open')) {
        sidebar.classList.remove('mobile-open');
      }
    });
  }

  // Active Navigation State
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.sidebar-item');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Simulate live updates (visual only)
  updateTimestamps();
  setInterval(updateTimestamps, 60000); // Update every minute
});

function updateTimestamps() {
  const timestamps = document.querySelectorAll('.timestamp');
  const now = new Date();

  timestamps.forEach(el => {
    const format = el.dataset.format || 'relative';
    if (format === 'relative') {
      el.textContent = getRelativeTime(new Date(el.dataset.date || now));
    }
  });
}

function getRelativeTime(date) {
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);

  if (diff < 60) return 'Just now';
  if (diff < 3600) return Math.floor(diff / 60) + ' min ago';
  if (diff < 86400) return Math.floor(diff / 3600) + ' hours ago';
  if (diff < 604800) return Math.floor(diff / 86400) + ' days ago';
  return date.toLocaleDateString();
}

// Export for reuse
window.ControllerUI = {
  updateTimestamps,
  getRelativeTime
};
