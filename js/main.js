// Works filter
document.querySelectorAll('.filter-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var filter = btn.dataset.filter;
    document.querySelectorAll('.work-card').forEach(function(card) {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Nav active highlight on scroll
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', function() {
  var current = '';
  sections.forEach(function(s) {
    if (window.scrollY >= s.offsetTop - 80) current = s.id;
  });
  navLinks.forEach(function(a) {
    var isActive = a.getAttribute('href') === '#' + current;
    a.style.color = isActive ? 'var(--blue)' : '';
    a.style.borderColor = isActive ? 'var(--blue)' : '';
  });
}, { passive: true });
