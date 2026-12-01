'use strict';
// Update GITHUB_URL with your real profile link (e.g. "https://github.com/yourname"). It was not in the resume.
const PROFILE = {
  github: 'https://github.com/Rahuma07',
  linkedin: 'https://www.linkedin.com/in/rahuma-s-1b856839a',
  email: 'rahumasahulhameed0807@gmail.com'
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Social links
$$('[data-link]').forEach(a => {
  const key = a.dataset.link;
  if (key === 'email') { a.href = `mailto:${PROFILE.email}`; return; }
  if (PROFILE[key]) {
    a.href = PROFILE[key]; a.target = '_blank'; a.rel = 'noopener noreferrer';
  } else {
    a.href = '#contact';
    a.title = 'GitHub URL not added yet – set PROFILE.github in script.js';
    a.addEventListener('click', e => { e.preventDefault(); alert('GitHub profile link is not added yet. Set PROFILE.github in script.js.'); });
  }
});

// Mobile menu
const burger = $('.burger'), menu = $('.menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Active nav highlighting
const links = $$('.menu a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => spy.observe(s));

// Scroll reveal (one gentle entrance for content blocks)
const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } }), { threshold: .12 });
$$('.sec .card, .sec .arch, .sec .panel-box').forEach(el => { el.classList.add('reveal'); rev.observe(el); });

// Contact form
const form = $('#contact-form'), status = $('.status');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let ok = true;
  $$('input,textarea', form).forEach(f => {
    const bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
    f.classList.toggle('invalid', bad); if (bad) ok = false;
  });
  if (!ok) { status.style.color = '#b3412f'; status.textContent = 'Please fill in every field with a valid email address.'; return; }
  const body = `${d.message}\n\n— ${d.name} (${d.email})`;
  window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
  status.style.color = '#723E31'; status.textContent = 'Opening your email app to send the message…';
  form.reset();
});

$('#year').textContent = new Date().getFullYear();