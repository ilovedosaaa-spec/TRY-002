document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------
     Sticky nav shadow on scroll
  --------------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------------------------------------------
     Mobile nav toggle
  --------------------------------------------------------------- */
  const burger = document.getElementById('navBurger');
  const navLinksWrap = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksWrap.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------------
     Scroll reveal (IntersectionObserver)
  --------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  const gaugeCards = document.querySelectorAll('.gauge-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealItems.forEach(el => revealObserver.observe(el));
  gaugeCards.forEach(el => revealObserver.observe(el)); // reuses .reveal styling too since gauge-card also has .reveal class in markup

  /* ---------------------------------------------------------------
     FAQ Accordion
  --------------------------------------------------------------- */
  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(item => {
    const head = item.querySelector('.accordion__head');
    const body = item.querySelector('.accordion__body');

    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // close all others
      accordionItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.accordion__head').setAttribute('aria-expanded', 'false');
          other.querySelector('.accordion__body').style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('is-open');
        head.setAttribute('aria-expanded', 'false');
        body.style.maxHeight = null;
      } else {
        item.classList.add('is-open');
        head.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------------------------------------------------------------
     Booking form — basic validation + WhatsApp handoff
  --------------------------------------------------------------- */
  const form = document.getElementById('bookingForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = data.get('name');
      const phone = data.get('phone');
      const bikeModel = data.get('bikeModel');
      const serviceType = data.get('serviceType');
      const prefDate = data.get('prefDate');

      const message =
        `Hi ProMechanic, I'd like to book a service.%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Bike Model: ${encodeURIComponent(bikeModel)}%0A` +
        `Service Required: ${encodeURIComponent(serviceType)}%0A` +
        `Preferred Date: ${encodeURIComponent(prefDate)}`;

      formNote.textContent = 'Opening WhatsApp to confirm your booking…';

      window.open(`https://wa.me/919159456789?text=${message}`, '_blank');

      form.reset();
      setTimeout(() => { formNote.textContent = 'Booking request sent. We will confirm shortly!'; }, 600);
    });
  }

  /* ---------------------------------------------------------------
     Minimum date for booking = today
  --------------------------------------------------------------- */
  const dateInput = document.getElementById('prefDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

});
