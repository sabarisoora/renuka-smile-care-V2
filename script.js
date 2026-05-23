(function () {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('navBurger');
  const drawer = document.getElementById('navDrawer');
  const stickyCta = document.getElementById('stickyCta');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    }, { passive: true });
  }

  function closeMenu() {
    nav?.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  burger?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeMenu();
  });

  document.querySelectorAll('.nav__menu a').forEach((a) => {
    a.addEventListener('click', closeMenu);
  });

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMenu();
      }
    });
  });

  // Patient gallery slider controls
  const galleryScroll = document.querySelector('.patient-gallery__scroll');
  const galleryPrev = document.querySelector('.gallery-prev');
  const galleryNext = document.querySelector('.gallery-next');
  if (galleryScroll && (galleryPrev || galleryNext)) {
    const updateButtons = () => {
      if (!galleryPrev || !galleryNext) return;
      galleryPrev.disabled = galleryScroll.scrollLeft <= 8;
      galleryNext.disabled = galleryScroll.scrollLeft + galleryScroll.offsetWidth >= galleryScroll.scrollWidth - 8;
      galleryPrev.style.opacity = galleryPrev.disabled ? 0.5 : 1;
      galleryNext.style.opacity = galleryNext.disabled ? 0.5 : 1;
    };

    const scrollByCard = (dir = 1) => {
      const card = galleryScroll.querySelector('.patient-card');
      if (!card) return;
      const gap = parseInt(getComputedStyle(galleryScroll).gap || 18, 10) || 18;
      const step = card.offsetWidth + gap;
      galleryScroll.scrollBy({ left: step * dir, behavior: 'smooth' });
    };

    galleryPrev?.addEventListener('click', () => scrollByCard(-1));
    galleryNext?.addEventListener('click', () => scrollByCard(1));
    galleryScroll.addEventListener('scroll', () => { window.requestAnimationFrame(updateButtons); });
    window.addEventListener('resize', () => { window.requestAnimationFrame(updateButtons); });
    // init
    setTimeout(updateButtons, 150);
  }
})();
