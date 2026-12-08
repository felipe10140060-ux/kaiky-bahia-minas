    /* ============================================================
       SPA ROUTER — troca de páginas
    ============================================================ */
    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-links a');
    const pageButtons = document.querySelectorAll('[data-page]');
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinksEl = document.getElementById('navLinks');

    function navigateTo(pageId) {
      // esconde todas
      pages.forEach(p => p.classList.remove('active'));
      // mostra a alvo
      const target = document.getElementById('page-' + pageId);
      if (target) target.classList.add('active');

      // atualiza nav
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('data-page') === pageId);
      });

      // fecha menu mobile
      navLinksEl.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');

      // scroll para o topo
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });

      // re-inicializa reveals da página visível
      setTimeout(() => initReveals(), 60);

      // atualiza hash na URL (opcional, mas útil)
      history.replaceState(null, '', '#' + pageId);
    }

    // delegação de eventos para todos os elementos com data-page
    pageButtons.forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = el.getAttribute('data-page');
        if (pageId) navigateTo(pageId);
      });
    });

    // suporte ao hash inicial
    function handleHash() {
      const hash = window.location.hash.replace('#', '');
      const validPages = ['home','historia','volta','beneficios','desafios','galeria','fontes'];
      if (hash && validPages.includes(hash)) {
        navigateTo(hash);
      } else {
        navigateTo('home');
      }
    }

    window.addEventListener('hashchange', handleHash);

    /* ============================================================
       NAVBAR — scroll state
    ============================================================ */
    const onScrollNavbar = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    onScrollNavbar();
    window.addEventListener('scroll', onScrollNavbar, { passive: true });

    /* ============================================================
       MOBILE MENU
    ============================================================ */
    navToggle.addEventListener('click', () => {
      const isOpen = navLinksEl.classList.toggle('open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    /* ============================================================
       ACTIVE NAV LINK (scroll dentro da página)
       Como é SPA, o active é controlado pelo navigateTo.
    ============================================================ */

    /* ============================================================
       BACK TO TOP
    ============================================================ */
    const backTop = document.getElementById('backTop');
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('show', window.scrollY > 600);
    }, { passive: true });

    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ============================================================
       REVEAL ON SCROLL
    ============================================================ */
    let revealObserver = null;

    function initReveals() {
      const targets = document.querySelectorAll('.page.active .reveal, .page.active .reveal-stagger');
      if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('in'));
        return;
      }
      if (revealObserver) revealObserver.disconnect();
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      targets.forEach(el => {
        el.classList.remove('in');
        revealObserver.observe(el);
      });
    }

    /* ============================================================
       LIGHTBOX
    ============================================================ */
    const lightbox = document.getElementById('lightbox');
    const lbTitle = document.getElementById('lbTitle');
    const lbDesc = document.getElementById('lbDesc');

    function openLightbox(title, desc) {
      lbTitle.textContent = title;
      lbDesc.textContent = desc;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });

    /* ============================================================
       INICIALIZAÇÃO
    ============================================================ */
    handleHash();
    setTimeout(() => initReveals(), 120);
  
