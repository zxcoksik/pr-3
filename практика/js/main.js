document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initMenuTabs();
  initSubscribeForm();
  highlightCurrentPage();
});

function initMobileNav() {
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');
  if (!burger || !navLinks) return;

  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', open);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });
}

function initSubscribeForm() {
  const form = document.getElementById('subscribe-form');
  const msg = document.getElementById('form-msg');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = 'Спасибо! Вы в списке на партию №048.';
    form.reset();
    setTimeout(() => { msg.textContent = ''; }, 5000);
  });
}

function highlightCurrentPage() {
  const page = document.body.dataset.page;
  if (!page) return;

  document.querySelectorAll('.nav-links a[data-page]').forEach((link) => {
    link.classList.toggle('active', link.dataset.page === page);
  });
}
