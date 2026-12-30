const root = document.documentElement;
const header = document.getElementById('site-header');
const progress = document.getElementById('scroll-progress');
const themeToggle = document.getElementById('theme-toggle');
const metaTheme = document.getElementById('meta-theme-color');
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('site-nav');

function setTheme(theme: 'light' | 'dark') {
  root.dataset.theme = theme;
  metaTheme?.setAttribute('content', theme === 'dark' ? '#060913' : '#f6f7fb');
}

themeToggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try {
    localStorage.setItem('theme', next);
  } catch {
    // 忽略隐私模式下的存储失败
  }
});

function closeNav() {
  nav?.classList.remove('is-open');
  navToggle?.classList.remove('is-active');
  navToggle?.setAttribute('aria-expanded', 'false');
}

navToggle?.addEventListener('click', () => {
  const isOpen = nav?.classList.toggle('is-open') ?? false;
  navToggle.classList.toggle('is-active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNav);
});

document.addEventListener('click', (event) => {
  const target = event.target as Node;
  if (!nav?.contains(target) && !navToggle?.contains(target)) {
    closeNav();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNav();
});

const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav a[data-nav]'));

function updateScroll() {
  const scrollY = window.scrollY;
  header?.classList.toggle('is-scrolled', scrollY > 8);

  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) {
    progress.style.width = max > 0 ? `${Math.min(100, (scrollY / max) * 100)}%` : '0%';
  }

  let currentId = '';
  for (const section of sections) {
    if (section.offsetTop - 140 <= scrollY) {
      currentId = section.id;
    }
  }

  navLinks.forEach((link) => {
    const active = link.dataset.nav === currentId;
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        updateScroll();
        ticking = false;
      });
    }
  },
  { passive: true },
);
window.addEventListener('resize', updateScroll);
updateScroll();

const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );
  revealItems.forEach((el) => observer.observe(el));
}
