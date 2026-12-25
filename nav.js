'use strict';

const header = document.querySelector('[data-site-nav]');
const destinations = [
  ['index.html', 'Home'],
  ['technology.html', 'AI Technology'],
  ['tools.html', 'AI Tools'],
  ['applications.html', 'Applications'],
  ['future.html', 'Future of AI'],
];

const layout = document.createElement('div');
layout.className = 'shell header-inner';
layout.innerHTML = `
  <a class="wordmark" href="index.html"><span class="brand-mark" aria-hidden="true"></span>NEURA</a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
    <span class="menu-icon" aria-hidden="true"></span><span>Menu</span>
  </button>
  <nav class="primary-nav" id="primary-nav" aria-label="Primary">
    <ul></ul>
  </nav>
`;

const menu = layout.querySelector('.primary-nav');
const links = menu.querySelector('ul');
const toggle = layout.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 760px)');

for (const [file, label] of destinations) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = file;
  link.textContent = label;
  if (file === document.body.dataset.page) {
    link.setAttribute('aria-current', 'page');
  }
  item.append(link);
  links.append(item);
}

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') === 'false');
});

menu.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

mobile.addEventListener('change', () => {
  const focusWasInMenu = menu.contains(document.activeElement);
  const focusWasOnToggle = document.activeElement === toggle;
  setMenu(false);
  if (mobile.matches && focusWasInMenu) {
    toggle.focus();
  }
  if (!mobile.matches && focusWasOnToggle) {
    menu.querySelector('[aria-current="page"]').focus();
  }
});

setMenu(false);
header.append(layout);
