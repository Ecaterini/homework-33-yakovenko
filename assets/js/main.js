// Выпадающее меню в шапке
(function () {
  const menu = document.querySelector('[data-menu]');
  if (!menu) return;

  const btn = menu.querySelector('.menu__btn');
  const drop = menu.querySelector('.menu__dropdown');

  const open = () => {
    btn.setAttribute('aria-expanded', 'true');
    menu.classList.add('is-open');
  };
  const close = () => {
    btn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  };
  const toggle = () => (menu.classList.contains('is-open') ? close() : open());

  btn.addEventListener('click', toggle);
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
      drop?.focus?.();
    }
  });

  // закрытие по клику вне
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) close();
  });
  // закрытие по ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
})();
