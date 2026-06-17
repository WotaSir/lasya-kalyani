/* =========================================================
   LASYA KALYANI — script.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('is-hidden'), 350);
  });
  setTimeout(() => preloader && preloader.classList.add('is-hidden'), 2500);

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Hero video mute/unmute ---------- */
  const heroVideo = document.getElementById('heroVideo');
  const muteToggle = document.getElementById('muteToggle');

  muteToggle.addEventListener('click', () => {
    heroVideo.muted = !heroVideo.muted;
    const isUnmuted = !heroVideo.muted;

    muteToggle.setAttribute('aria-pressed', String(isUnmuted));
    muteToggle.setAttribute(
      'aria-label',
      isUnmuted ? 'Mute video' : 'Unmute video'
    );

    if (isUnmuted) {
      heroVideo.play().catch(() => {});
    }
  });

  /* ---------- Story lightbox ---------- */
  const lightbox = document.getElementById('storyLightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxClose = document.getElementById('lightboxClose');
  const storyCards = document.querySelectorAll('.story-card[data-video]');

  function openLightbox(src, poster) {
    lightboxVideo.setAttribute('poster', poster || '');
    lightboxVideo.src = src;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxVideo.play().catch(() => {});
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
  }

  storyCards.forEach(card => {
    card.addEventListener('click', () => {
      openLightbox(card.dataset.video, card.dataset.poster);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (
      e.key === 'Escape' &&
      lightbox.classList.contains('is-open')
    ) {
      closeLightbox();
    }
  });

  /* ---------- Pause hero video when scrolled out of view ---------- */
  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            heroVideo.play().catch(() => {});
          } else {
            heroVideo.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    heroObserver.observe(heroVideo);
  }

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent =
    new Date().getFullYear();

  /* ---------- EmailJS ---------- */
  const EMAILJS_PUBLIC_KEY = 'deX7mLLMDLr1PPtzl';
  const EMAILJS_SERVICE_ID = 'service_ebpk0u3';
  const CONTACT_TEMPLATE_ID = 'template_qxxzheo';
  const AUTOREPLY_TEMPLATE_ID = 'template_gj9cmw8';

  if (window.emailjs) {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY
    });
  }

  const form = document.getElementById('enquireForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusEl = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    statusEl.textContent = 'Sending your enquiry...';
    statusEl.className = 'form-status';

    emailjs.sendForm(
      EMAILJS_SERVICE_ID,
      CONTACT_TEMPLATE_ID,
      form
    )
    .then(() => {
      return emailjs.send(
        EMAILJS_SERVICE_ID,
        AUTOREPLY_TEMPLATE_ID,
        {
          from_name: form.from_name.value,
          from_email: form.from_email.value,
          from_phone: form.from_phone.value,
          age_group: form.age_group.value,
          message: form.message.value
        }
      );
    })
    .then(() => {
      statusEl.textContent =
        'Thank you! Your enquiry has been sent successfully. Please check your email.';
      statusEl.className = 'form-status success';
      form.reset();
    })
    .catch((error) => {
      console.error('EmailJS Error:', error);
      statusEl.textContent =
        'Something went wrong. Please try again.';
      statusEl.className = 'form-status error';
    })
    .finally(() => {
      submitBtn.disabled = false;
    });
  });

});