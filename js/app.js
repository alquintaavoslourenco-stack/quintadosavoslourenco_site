/* ==========================================================
   QUINTA DOS AVÓS LOURENÇO — APP.JS (versão final híbrida)
   ========================================================== */
(() => {
  'use strict';

  /* Helpers */
  const qs  = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const on  = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);

  /* ===================== Dados — Testemunhos ===================== */
  const TESTEMUNHOS_AIRBNB = [
    { texto: `Casa muito agradável e acolhedora, onde adorámos ficar. Pão fresco logo pela manhã e um espaço exterior excelente para os animais.`, autor: `— Sónia Lopes, Google (dezembro 2026)` },
    { texto: `Tivemos uma estadia incrível e sentimo-nos imediatamente em casa. Comunicação muito atenciosa e fácil e muito acolhedora para animais de estimação.`, autor: `— Maria, Airbnb (setembro 2026)` },
    { texto: `Estadia agradável numa quinta, muito limpa. Os porcos e o burro adoráveis vêm dar um olá à vedação!`, autor: `— Matthew, Airbnb (setembro 2026)` },
    { texto: `Uma estadia encantadora numa fazenda com porcos e um burro no campo ao lado da casa! Casa muito limpa. Tudo muito confortável.`, autor: `— Victoria Vale, Google (setembro 2026)` },
    { texto: `Tudo superou as expectativas: casa impecável, anfitriões atenciosos e animais muito bem cuidados. Ambiente tranquilo; teríamos todo o prazer em voltar!`, autor: `— Anna, Booking (julho 2026)` },
    { texto: `Fátima recebeu-nos calorosamente. Casa perfeita para cães, com terreno cercado, ótimo aquecimento e um pôr do sol incrível. Voltaremos com prazer!`, autor: `— Helmut, Booking (março 2026)` },
    { texto: `Estadia perfeita: lugar lindo, casa impecável e anfitriões extremamente simpáticos. Levámos 5 patudos; adoraram o exterior e o A/C. Queremos voltar!`, autor: `— Laura, Airbnb (julho 2025)` },
    { texto: `Local perfeito para fugir à correria: comodidades excelentes e jardim fantástico. Animais felizes e pão quentinho no portão. Sentimo-nos em casa.`, autor: `— Tisha, Airbnb (maio 2025)` },
    { texto: `Casa incrivelmente equipada: beleza do antigo com comodidades do presente. Vista incrível. Excelente estadia.`, autor: `— Joana, Airbnb (abril 2025)` },
    { texto: `Estadia maravilhosa: casa muito limpa, rústica e acolhedora com comodidades modernas. Anfitrião sempre disponível.`, autor: `— Beatriz, Airbnb (abril 2025)` },
    { texto: `Refúgio na serra para descansar. Pequeno-almoço divinal e anfitriões 24/7. Casa ampla e exterior impecável.`, autor: `— Patrícia, Airbnb (fevereiro 2025)` },
    { texto: `Propriedade incrível: muito limpa e confortável. Cão e gato felizes. Amei o burro Uva e os porcos Elvis e Shakira.`, autor: `— Juliane, Airbnb (setembro 2025)` },
    { texto: `Anfitriões afáveis e sempre disponíveis. Casa bem equipada; exterior fantástico e cercado. Pequeno-almoço diário delicioso.`, autor: `— Diogo, Airbnb (março 2025)` }
  ];

  /* ===================== Renderiza Testemunhos ===================== */
  function renderTestemunhos() {
    const sliderEl = qs('#testemunhos .testemunhos-slider') || qs('.testemunhos-slider');
    if (!sliderEl) return;

    // cria .dots se não existir
    let dotsEl = sliderEl.querySelector('.dots');
    if (!dotsEl) {
      dotsEl = document.createElement('div');
      dotsEl.className = 'dots';
      sliderEl.appendChild(dotsEl);
    }

    // evita duplicar slides
    if (sliderEl.querySelectorAll('.slide').length === 0) {
      TESTEMUNHOS_AIRBNB.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'slide' + (idx === 0 ? ' active' : '');
        div.innerHTML = `
          <p style="color:#FFD700; font-size:20px; margin-bottom:6px;">★★★★★</p>
          <p><em>${item.texto}</em></p>
          <p class="note">${item.autor}</p>
        `;
        sliderEl.insertBefore(div, dotsEl);
      });
    }
  }

  /* ===================== Slider (infinito) ===================== */
  function initSlider() {
    const slider = qs('.testemunhos-slider');
    if (!slider) return;

    const slides = qsa('.testemunhos-slider .slide');
    if (slides.length === 0) return;

    const dotsContainer = qs('.testemunhos-slider .dots');
    let dots = [];
    let slideIndex = 0;
    let autoPlay = null;

    // (Re)cria pontos
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.setAttribute('role', 'button');
        dot.setAttribute('aria-label', `Ir para testemunho ${i + 1}`);
        on(dot, 'click', () => showSlide(i));
        dotsContainer.appendChild(dot);
      });
      dots = qsa('span', dotsContainer);
    }

    function showSlide(index) {
      slideIndex = (index + slides.length) % slides.length;
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[slideIndex].classList.add('active');
      if (dots[slideIndex]) dots[slideIndex].classList.add('active');
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    const INTERVAL = 6000;

    const nextSlide = () => showSlide(slideIndex + 1);
    const startAutoPlay = () => { stopAutoPlay(); if (!reduceMotion) autoPlay = setInterval(nextSlide, INTERVAL); };
    const stopAutoPlay  = () => { if (autoPlay) { clearInterval(autoPlay); autoPlay = null; } };

    on(document, 'visibilitychange', () => { if (document.hidden) stopAutoPlay(); else startAutoPlay(); });
    on(slider, 'mouseenter', stopAutoPlay);
    on(slider, 'mouseleave', startAutoPlay);
    on(slider, 'touchstart', stopAutoPlay, { passive: true });
    on(slider, 'touchend',   startAutoPlay, { passive: true });
    on(slider, 'keydown', (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft')  showSlide(slideIndex - 1);
    });

    showSlide(0);
    startAutoPlay();
  }

  /* ===================== Galeria — Lightbox ===================== */
  function initLightbox() {
    const galleryImgs = qsa('.gallery img');
    if (galleryImgs.length === 0) return;

    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    const lightboxImg = document.createElement('img');
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);

    galleryImgs.forEach(img => {
      img.style.cursor = 'pointer';
      on(img, 'click', () => {
        lightboxImg.src = img.getAttribute('src');
        lightbox.style.display = 'flex';
      });
    });

    on(lightbox, 'click', (e) => { if (e.target !== lightboxImg) lightbox.style.display = 'none'; });
    on(document, 'keydown', (e) => { if (e.key === 'Escape') lightbox.style.display = 'none'; });
  }

  /* ===================== Menu Mobile ===================== */
  function initMobileMenu() {
    const menu   = qs('.menu');
    const toggle = qs('.menu-toggle');
    if (!menu || !toggle) return;

    on(toggle, 'click', () => {
      const open = menu.classList.toggle('active');
      toggle.textContent = open ? '✕' : '☰';
      document.dispatchEvent(new CustomEvent('menu:state', { detail: { open } }));
    });

    qsa('.menu a').forEach(a => on(a, 'click', () => {
      const wasOpen = menu.classList.contains('active');
      menu.classList.remove('active');
      toggle.textContent = '☰';
      if (wasOpen) document.dispatchEvent(new CustomEvent('menu:state', { detail: { open:false } }));
    }));

    on(window, 'resize', () => {
      if (window.innerWidth > 768) {
        const wasOpen = menu.classList.contains('active');
        menu.classList.remove('active');
        toggle.textContent = '☰';
        if (wasOpen) document.dispatchEvent(new CustomEvent('menu:state', { detail: { open:false } }));
      }
    });
  }

  /* ===================== Header fixo + esconder ao descer ===================== */
  function initTopbarBehavior() {
    const topbar = qs('.topbar');
    const hero = qs('.hero');
    if (!topbar) return;

    let lastY = window.scrollY;
    const SHOW_AT_TOP = 10;
    const DELTA = 6;
    const HIDE_MS = 250;
    let hideTimer = null;

    function heroVisible() {
      if (!hero) return false;
      const rect = hero.getBoundingClientRect();
      return rect.bottom > 60 && rect.top < window.innerHeight * 0.9;
    }

    function setOverlay(isOverlay) {
      if (isOverlay) { topbar.classList.add('is-overlay'); topbar.classList.remove('is-solid'); }
      else { topbar.classList.remove('is-overlay'); topbar.classList.add('is-solid'); }
    }

    function updateOverlay() {
      const nearHero = heroVisible();
      const needSolid = !hero || (window.scrollY > 40 && !nearHero);
      setOverlay(!needSolid);
    }

    function onScroll() {
      const y = window.scrollY;
      const dy = y - lastY;

      if (y <= SHOW_AT_TOP) {
        topbar.classList.remove('is-hidden', 'is-hiding');
        if (hideTimer) clearTimeout(hideTimer);
      } else if (dy > DELTA && !topbar.classList.contains('is-hidden')) {
        topbar.classList.add('is-hiding', 'is-hidden');
        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(() => topbar.classList.remove('is-hiding'), HIDE_MS);
      }

      lastY = y;
      updateOverlay();
    }

    on(window, 'scroll', onScroll, { passive: true });
    on(window, 'resize', updateOverlay);
    on(window, 'load', updateOverlay);
  }

  /* ===================== Redes sociais ===================== */
  function addSocialRow() {
    if (qs('.social-row')) return;

    const wrap = document.createElement('div');
    wrap.className = 'social-row';
    wrap.style.marginBottom = '40px';
    wrap.innerHTML = `
      <a class="social-link" href="https://www.facebook.com/QuintaDosAvosLourenco" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <svg class="icon" viewBox="0 0 24 24"><path d="M22 12.06C22 6.49 17.52 2 12 2S2 6.49 2 12.06c0 5.01 3.66 9.17 8.44 9.94v-7.03H7.9v-2.91h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.62.77-1.62 1.56v1.87h2.77l-.44 2.91h-2.33V22c4.78-.77 8.44-4.93 8.44-9.94z"/></svg>
      </a>
      <a class="social-link" href="https://www.instagram.com/QuintaDosAvosLourenco" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <svg class="icon" viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5A5.5 5.5 0 116.5 13 5.5 5.5 0 0112 7.5zm0 2A3.5 3.5 0 1015.5 13 3.5 3.5 0 0012 9.5zm5.75-3a1.25 1.25 0 11-1.25 1.25A1.25 1.25 0 0117.75 6.5z"/></svg>
      </a>
    `;

    const footer = qs('.footer');
    if (footer) footer.insertAdjacentElement('beforebegin', wrap);
    else document.body.appendChild(wrap);
  }

  /* ===================== Boot ===================== */
  on(document, 'DOMContentLoaded', () => {
    renderTestemunhos();
    initSlider();
    initLightbox();
    initMobileMenu();
    initTopbarBehavior();  // menu fixo + desaparece ao descer + só volta no topo
    addSocialRow();
  });
})();
