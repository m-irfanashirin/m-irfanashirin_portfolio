const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- preloader ---------- */
(function preloader() {
  const el = document.querySelector('#preloader');
  const count = document.querySelector('#preloader-count');
  if (!el) return;

  if (reduceMotion) { el.classList.add('done'); return; }

  document.body.style.overflow = 'hidden';

  let pct = 0;
  const tick = setInterval(() => {
    pct = Math.min(100, pct + Math.round(4 + Math.random() * 10));
    count.textContent = pct + '%';
    if (pct >= 100) clearInterval(tick);
  }, 90);

  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('fill')));

  setTimeout(() => el.classList.add('exit'), 1750);
  setTimeout(() => {
    el.classList.add('done');
    document.body.style.overflow = '';
  }, 2650);
})();

/* ---------- scroll progress bar ---------- */
(function progressBar() {
  const bar = document.querySelector('#progress-bar');
  if (!bar) return;
  let ticking = false;
  const update = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrolled))})`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  });
  update();
})();

/* ---------- custom cursor (desktop / fine pointer only) ---------- */
(function cursor() {
  if (!window.matchMedia('(pointer: fine)').matches || reduceMotion) return;
  const dot = document.querySelector('#cursor-dot');
  const ring = document.querySelector('#cursor-ring');
  if (!dot || !ring) return;

  document.documentElement.classList.add('has-cursor');

  let ringX = 0, ringY = 0, targetX = 0, targetY = 0;
  window.addEventListener('mousemove', event => {
    targetX = event.clientX; targetY = event.clientY;
    dot.style.left = targetX + 'px'; dot.style.top = targetY + 'px';
  });

  const loop = () => {
    ringX += (targetX - ringX) * .18;
    ringY += (targetY - ringY) * .18;
    ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px';
    requestAnimationFrame(loop);
  };
  loop();

  document.querySelectorAll('a, button, .project-card').forEach(node => {
    node.addEventListener('mouseenter', () => ring.classList.add('is-active'));
    node.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
  });
})();

/* ---------- hero reel ---------- */
const video = document.querySelector('#hero-video');
const reelButton = document.querySelector('#reel-button');
const reelLabel = document.querySelector('#reel-label');
if (reelButton && video) {
  reelButton.addEventListener('click', () => {
    if (video.paused) { video.play(); reelLabel.textContent = 'Pause reel'; reelButton.querySelector('b').textContent = 'Ⅱ'; }
    else { video.pause(); reelLabel.textContent = 'Play reel'; reelButton.querySelector('b').textContent = '▶'; }
  });
}

/* ---------- mobile nav ---------- */
const menuButton = document.querySelector('#menu-button');
const mobileNav = document.querySelector('#mobile-nav');
if (menuButton && mobileNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuButton.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    menuButton.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

/* ---------- active nav link on scroll ---------- */
(function activeNav() {
  const links = document.querySelectorAll('.desktop-nav a');
  if (!links.length) return;
  const sections = Array.from(links)
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(section => navObserver.observe(section));
})();

/* ---------- project data + dialog ---------- */
const projects = {
  bus: {
    number: '01 / SMART BUS TRACKING',
    title: 'Smart Bus Tracking System',
    copy: 'A real-time bus tracking system with distance-based alerts. Geolocation services monitor bus movement and trigger an alarm when the bus reaches a predefined distance from students.',
    highlights: ['Live location updates via geolocation services', 'Configurable distance threshold for alerts', 'Alarm notification triggered automatically'],
    tech: 'HTML · CSS · JAVASCRIPT · MONGODB'
  },
  anime: {
    number: '02 / ANIME STREAMING',
    title: 'Anime Streaming Website',
    copy: 'A responsive streaming interface with anime search, category filtering, detailed pages, reusable React components, and React Router navigation.',
    highlights: ['Search and category filtering', 'Reusable, componentised React UI', 'Client-side routing with React Router'],
    tech: 'REACT.JS · HTML · CSS · JAVASCRIPT'
  },
  'restaurant-react': {
    number: '03 / RESTAURANT — REACT REBUILD',
    title: 'Restaurant Website (React Rebuild)',
    copy: 'The original restaurant site rebuilt in React.js with reusable components, cleaner routing, and better long-term maintainability.',
    highlights: ['Rebuilt as componentised React app', 'Page navigation via React Router', 'Improved performance and maintainability'],
    tech: 'REACT.JS · ROUTER · CSS'
  },
  food: {
    number: '04 / FOOD ORDERING',
    title: 'Online Food Ordering Web Application',
    copy: 'A responsive platform for browsing menus and managing orders, supported by a structured database for users, menus, and order data.',
    highlights: ['Menu browsing and cart flow', 'Order management backed by MongoDB', 'Structured schema for users, menus, orders'],
    tech: 'HTML · CSS · JAVASCRIPT · MONGODB'
  },
  'restaurant-html': {
    number: '05 / RESTAURANT WEBSITE',
    title: 'Restaurant Website',
    copy: 'A fully responsive multi-page restaurant experience covering Home, About, Menu, Gallery, Offers, and Contact, with search and interactive animations.',
    highlights: ['Six-page responsive layout', 'Menu search and image gallery', 'Interactive scroll and hover animations'],
    tech: 'HTML · CSS · JAVASCRIPT'
  },
  todo: {
    number: '06 / TO-DO LIST',
    title: 'To-Do List Web Application',
    copy: 'A lightweight task management app with add, update, and delete functionality, backed by local storage so tasks survive a page refresh.',
    highlights: ['Add, update, and delete tasks', 'Persistent state via local storage', 'Fast, dependency-free vanilla JS'],
    tech: 'HTML · CSS · JAVASCRIPT'
  }
};

const dialog = document.querySelector('#project-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogCopy = document.querySelector('#dialog-copy');
const dialogNumber = document.querySelector('#dialog-number');
const dialogTech = document.querySelector('#dialog-tech');
const dialogHighlights = document.querySelector('#dialog-highlights');

if (dialog) {
  document.querySelectorAll('.project-card').forEach(card => card.addEventListener('click', () => {
    const project = projects[card.dataset.project];
    if (!project) return;
    dialogNumber.textContent = project.number;
    dialogTitle.textContent = project.title;
    dialogCopy.textContent = project.copy;
    dialogTech.textContent = project.tech;
    dialogHighlights.innerHTML = project.highlights.map(item => `<li>${item}</li>`).join('');
    dialog.showModal();
  }));

  document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
}

/* ---------- scroll reveal ---------- */
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('visible');
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
