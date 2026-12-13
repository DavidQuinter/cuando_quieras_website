(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('menu-principal');

  if (toggle && nav) {
    const label = toggle.querySelector('.sr-only');

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      if (label) label.textContent = open ? 'Cerrar menú' : 'Abrir menú';
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
    });

    // Al pasar a escritorio, cerrar el menú abierto.
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Hero: el cliente aprueba y el pedido pasa a pagado ---------- */
  const status = document.querySelector('.hero-status');
  const label = status && status.querySelector('.hero-status__label');
  const approve = document.querySelector('.hero-approve');

  const setPaid = (paid) => {
    if (!status || !label) return;
    status.dataset.state = paid ? 'paid' : 'pending';
    label.textContent = paid ? 'Pagado' : 'Pendiente';
  };

  if (status && approve) {
    if (reduceMotion.matches) {
      setPaid(true);
    } else {
      let timers = [];
      const cycle = () => {
        setPaid(false);
        timers = [
          setTimeout(() => approve.classList.add('is-pressed'), 1400),
          setTimeout(() => { approve.classList.remove('is-pressed'); setPaid(true); }, 1650),
        ];
      };
      cycle();
      let loop = setInterval(cycle, 4800);

      // Pausar cuando la pestaña no está visible.
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          clearInterval(loop);
          timers.forEach(clearTimeout);
        } else {
          cycle();
          loop = setInterval(cycle, 4800);
        }
      });
    }
  }

  /* ---------- Año del pie ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
