/* ============================================
   이승재 프리미엄 개인 홈페이지 - Main Application
   ============================================ */

(function () {
  'use strict';

  // ─── DOM References ───
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const loader = $('#loader');
  const cursorDot = $('#cursorDot');
  const cursorRing = $('#cursorRing');
  const nav = $('#mainNav');
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');
  const navLogo = $('#navLogo');
  const particlesContainer = $('#particles');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxClose = $('#lightboxClose');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');
  const heroScroll = $('#heroScroll');

  // ─── State ───
  let currentPage = 'home';
  let currentLightboxIndex = 0;
  const galleryImages = [
    '내사진/myphoto.jpg',
    '내사진/22.jpg',
    '내사진/33.jpg',
    '내사진/44.jpg'
  ];

  // ─── Loading Screen ───
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      setTimeout(() => { loader.style.display = 'none'; }, 600);
    }, 800);
  });

  // ─── Custom Cursor ───
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice) {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      // Dot follows immediately
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;
      cursorDot.style.left = dotX - 4 + 'px';
      cursorDot.style.top = dotY - 4 + 'px';

      // Ring follows with delay
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX - 18 + 'px';
      cursorRing.style.top = ringY - 18 + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const interactiveElements = 'a, button, .gallery__item, .skill-card, .stat-card, .tag, .contact__link, .btn';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveElements)) {
        cursorRing.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveElements)) {
        cursorRing.classList.remove('hover');
      }
    });
  } else {
    cursorDot.style.display = 'none';
    cursorRing.style.display = 'none';
  }

  // ─── Magnetic Hover Effect ───
  $$('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });

  // ─── Navigation Scroll Effect ───
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = scrollY;
  }, { passive: true });

  // ─── Mobile Navigation Toggle ───
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav when clicking a link
  $$('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // ─── Page Navigation (SPA) ───
  function navigateTo(pageName) {
    if (pageName === currentPage) return;

    const activePage = $(`.page.active`);
    const targetPage = $(`#${pageName}Page`);

    if (!targetPage) return;

    // Fade out current page
    activePage.classList.remove('visible');

    setTimeout(() => {
      activePage.classList.remove('active');
      targetPage.classList.add('active');

      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'instant' });

      // Fade in new page
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          targetPage.classList.add('visible');
        });
      });

      // Update nav active state
      $$('.nav__link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageName);
      });

      currentPage = pageName;

      // Re-trigger scroll reveals for the new page
      setTimeout(() => observeElements(), 100);
    }, 300);
  }

  // Nav link click handlers
  $$('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      navigateTo(page);
    });
  });

  // ─── Hero Scroll Button ───
  if (heroScroll) {
    heroScroll.addEventListener('click', () => {
      const aboutSection = $('#aboutSection');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ─── About "더 알아보기" button ───
  const heroAboutBtn = $('#heroAboutBtn');
  if (heroAboutBtn) {
    heroAboutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const aboutSection = $('#aboutSection');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // ─── Floating Particles ───
  function createParticles() {
    const count = window.innerWidth < 768 ? 15 : 30;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');

      const size = Math.random() * 4 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = Math.random() * 15 + 10 + 's';
      particle.style.animationDelay = Math.random() * 15 + 's';
      particle.style.opacity = 0;

      // Random colors from palette
      const colors = [
        'rgba(16, 185, 129, 0.5)',
        'rgba(52, 211, 153, 0.4)',
        'rgba(110, 231, 183, 0.4)',
        'rgba(251, 191, 36, 0.3)',
        'rgba(167, 243, 208, 0.5)'
      ];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];

      particlesContainer.appendChild(particle);
    }
  }
  createParticles();

  // ─── Scroll Reveal Animation ───
  function observeElements() {
    const revealElements = $$('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      });

      revealElements.forEach(el => {
        if (!el.classList.contains('visible')) {
          observer.observe(el);
        }
      });
    } else {
      // Fallback: show everything
      revealElements.forEach(el => el.classList.add('visible'));
    }
  }
  observeElements();

  // ─── Gallery Lightbox ───
  function openLightbox(index) {
    currentLightboxIndex = index;
    lightboxImg.src = galleryImages[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function nextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % galleryImages.length;
    lightboxImg.style.opacity = 0;
    setTimeout(() => {
      lightboxImg.src = galleryImages[currentLightboxIndex];
      lightboxImg.style.opacity = 1;
    }, 200);
  }

  function prevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    lightboxImg.style.opacity = 0;
    setTimeout(() => {
      lightboxImg.src = galleryImages[currentLightboxIndex];
      lightboxImg.style.opacity = 1;
    }, 200);
  }

  // Gallery item click handlers
  $$('.gallery__item').forEach(item => {
    item.addEventListener('click', () => {
      const index = parseInt(item.dataset.index, 10);
      openLightbox(index);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', prevImage);
  lightboxNext.addEventListener('click', nextImage);

  // Close lightbox on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });

  // ─── Smooth Parallax on Hero ───
  const heroBg = $('.hero__bg img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      if (currentPage !== 'home') return;
      const scrollY = window.scrollY;
      const heroHeight = $('.hero').offsetHeight;

      if (scrollY < heroHeight) {
        const parallax = scrollY * 0.4;
        heroBg.style.transform = `translateY(${parallax}px) scale(1.1)`;
      }
    }, { passive: true });
  }

  // ─── Text Typing Effect for Hero Greeting ───
  const heroGreeting = $('.hero__greeting');
  if (heroGreeting) {
    const text = heroGreeting.textContent;
    heroGreeting.textContent = '';
    heroGreeting.style.opacity = 1;
    heroGreeting.style.animation = 'none';

    let charIndex = 0;
    function typeChar() {
      if (charIndex < text.length) {
        heroGreeting.textContent += text[charIndex];
        charIndex++;
        setTimeout(typeChar, 60);
      }
    }

    // Start typing after loader is done
    setTimeout(typeChar, 1200);
  }

  // ─── Counter Animation for Stats ───
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const isPlus = el.dataset.suffix === '+';

    function update() {
      start += increment;
      if (start >= target) {
        el.textContent = target + (isPlus ? '+' : '');
        return;
      }
      el.textContent = Math.floor(start) + (isPlus ? '+' : '');
      requestAnimationFrame(update);
    }
    update();
  }

  // ─── Tilt Effect on Cards ───
  $$('.skill-card, .stat-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / centerY * -5;
      const rotateY = (x - centerX) / centerX * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ─── Gallery Item Hover Tilt ───
  $$('.gallery__item').forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / centerY * -3;
      const rotateY = (x - centerX) / centerX * 3;

      item.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ─── Smooth Scroll for Anchor Links ───
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      e.preventDefault();
      const targetEl = $(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── Lightbox Image Transition ───
  lightboxImg.style.transition = 'opacity 0.3s ease';

  // ─── Resize Handler ───
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Recreate particles on resize
      particlesContainer.innerHTML = '';
      createParticles();
    }, 250);
  });

  // ─── Console Easter Egg ───
  console.log(
    '%c🔒 이승재 | Information Security & AI 🤖',
    'background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 12px 24px; border-radius: 8px; font-size: 16px; font-weight: bold;'
  );
  console.log(
    '%c이 사이트의 소스 코드에 관심이 있으신가요? 연락 주세요!',
    'color: #059669; font-size: 12px;'
  );

})();
