// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Highlight the nav link of the section in view
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && observer.observe(s));

// Project filter
const buttons = document.querySelectorAll('.f');
const projects = document.querySelectorAll('.project');
buttons.forEach(btn => btn.addEventListener('click', () => {
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  projects.forEach(p => {
    p.hidden = !(f === 'all' || p.dataset.cat.split(' ').includes(f));
  });
}));

// Show the "M" monogram if profile.jpg is missing
const img = document.getElementById('profileImg');
const portrait = document.getElementById('portrait');
const showFallback = () => portrait.classList.add('no-img');
img.addEventListener('error', showFallback);
if (img.complete && img.naturalWidth === 0) showFallback();

// Contact form: validate, then open the visitor's email app
const form = document.getElementById('contactForm');
const err = document.getElementById('formError');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.name.trim() || !d.subject.trim() || !d.message.trim()) {
    err.textContent = 'Please fill in your name, subject and message.';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    err.textContent = 'Please enter a valid email address.';
    return;
  }
  err.textContent = '';
  const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`;
  window.location.href = 'mailto:mehdilaghari786@gmail.com?subject=' +
    encodeURIComponent(d.subject) + '&body=' + encodeURIComponent(body);
});
