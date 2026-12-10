(function () {
  var header = document.getElementById('header');
  var menu = document.getElementById('menu');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();

  // Hero demo: resize the mini page
  var range = document.getElementById('demoRange');
  var frame = document.getElementById('demoFrame');
  var out = document.getElementById('demoOut');
  function updateDemo() {
    frame.style.width = range.value + '%';
    var w = frame.getBoundingClientRect().width;
    out.textContent = w > 430 ? 'Desktop' : w > 340 ? 'Tablet' : 'Phone';
  }
  range.addEventListener('input', updateDemo);
  window.addEventListener('resize', updateDemo);
  updateDemo();

  // Contact form (Netlify Forms, submitted without leaving the page)
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    status.className = 'form-status';
    status.textContent = 'Sending…';
    var body = new URLSearchParams(new FormData(form)).toString();
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
      .then(function (r) {
        if (!r.ok) throw new Error('bad status');
        form.reset();
        status.className = 'form-status ok';
        status.textContent = 'Thanks, your message is sent. I will reply soon.';
      })
      .catch(function () {
        status.className = 'form-status err';
        status.textContent = 'The message did not send. Please use the WhatsApp button or email instead.';
      })
      .finally(function () { btn.disabled = false; });
  });
})();
