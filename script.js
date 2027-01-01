// Highlight the nav link for the section currently in view
const links = [...document.querySelectorAll('.section-nav a')];
const sections = links.map((link) => document.querySelector(link.hash));

function updateNav() {
  const line = window.innerHeight * 0.35;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  });
  if (atBottom && window.scrollY > 0) current = sections.length - 1;

  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
updateNav();

// Light/dark toggle: follows the device setting until the visitor picks one
const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
const deviceDark = matchMedia('(prefers-color-scheme: dark)');

function setTheme(theme) {
  root.dataset.theme = theme;
  toggle.setAttribute('aria-checked', String(theme === 'dark'));
  themeColor.content = theme === 'dark' ? '#1d2b22' : '#ffffff'; // matches --bg in style.css
}

toggle.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('theme', theme); } catch {}
});

deviceDark.addEventListener('change', (event) => {
  let saved;
  try { saved = localStorage.getItem('theme'); } catch {}
  if (!saved) setTheme(event.matches ? 'dark' : 'light');
});

setTheme(root.dataset.theme || 'light');
