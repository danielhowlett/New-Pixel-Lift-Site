(() => {
  const header = document.querySelector('[data-site-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const siteNav = document.querySelector('[data-site-nav]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobileMenuQuery = window.matchMedia('(max-width: 58rem)');
  let lastFocusedElement = null;

  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (!menuToggle || !siteNav || !header) return;
    const wasOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
    header.classList.remove('is-menu-open');
    document.body.classList.remove('menu-open');

    if (restoreFocus && wasOpen) {
      (lastFocusedElement instanceof HTMLElement ? lastFocusedElement : menuToggle).focus();
    }
  };

  const openMenu = () => {
    if (!menuToggle || !siteNav || !header) return;
    lastFocusedElement = document.activeElement;
    menuToggle.setAttribute('aria-expanded', 'true');
    siteNav.classList.add('is-open');
    header.classList.add('is-menu-open');
    document.body.classList.add('menu-open');
    siteNav.querySelector('a')?.focus();
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) closeMenu({ restoreFocus: true });
    else openMenu();
  });

  siteNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  document.addEventListener('keydown', (event) => {
    const menuIsOpen = menuToggle?.getAttribute('aria-expanded') === 'true';
    if (event.key === 'Escape' && menuIsOpen) {
      event.preventDefault();
      closeMenu({ restoreFocus: true });
      return;
    }

    if (event.key !== 'Tab' || !menuIsOpen || !menuToggle || !siteNav) return;
    const focusableItems = [menuToggle, ...siteNav.querySelectorAll('a')];
    const firstItem = focusableItems[0];
    const lastItem = focusableItems.at(-1);

    if (event.shiftKey && document.activeElement === firstItem) {
      event.preventDefault();
      lastItem?.focus();
    } else if (!event.shiftKey && document.activeElement === lastItem) {
      event.preventDefault();
      firstItem.focus();
    }
  });

  mobileMenuQuery.addEventListener?.('change', (event) => {
    if (!event.matches) closeMenu();
  });

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  const revealItems = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const tiltCard = document.querySelector('[data-tilt-card]');
  const tiltMedia = tiltCard?.querySelector('.featured-media');

  if (tiltCard && tiltMedia && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    tiltCard.addEventListener('pointermove', (event) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tiltMedia.style.transform = `rotateX(${y * -2.25}deg) rotateY(${x * 2.25}deg)`;
    });

    tiltCard.addEventListener('pointerleave', () => {
      tiltMedia.style.transform = '';
    });
  }

  const testimonials = Array.from(document.querySelectorAll('[data-testimonial]'));
  const previousButton = document.querySelector('[data-slider-prev]');
  const nextButton = document.querySelector('[data-slider-next]');
  const currentLabel = document.querySelector('[data-slider-current]');
  const progress = document.querySelector('[data-slider-progress]');
  let currentIndex = 0;

  const showTestimonial = (index) => {
    if (!testimonials.length) return;
    currentIndex = (index + testimonials.length) % testimonials.length;

    testimonials.forEach((testimonial, testimonialIndex) => {
      const isActive = testimonialIndex === currentIndex;
      testimonial.hidden = !isActive;
      testimonial.classList.toggle('is-active', isActive);
    });

    if (currentLabel) currentLabel.textContent = String(currentIndex + 1).padStart(2, '0');
    if (progress) progress.style.transform = `translateX(${currentIndex * 100}%)`;
  };

  previousButton?.addEventListener('click', () => showTestimonial(currentIndex - 1));
  nextButton?.addEventListener('click', () => showTestimonial(currentIndex + 1));
  showTestimonial(0);

  document.querySelectorAll('[data-placeholder-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
    });
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('title', 'Replace with the approved Pixel Lift social profile URL before launch');
  });

  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
