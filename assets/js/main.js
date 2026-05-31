(() => {
  'use strict';

  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = () => window.matchMedia('(min-width: 992px)').matches;
  const hasGSAP = () => Boolean(window.gsap);
  const hasST = () => Boolean(window.gsap && window.ScrollTrigger);

  const initPreloader = () => {
    const preloader = qs('.preloader');
    const copy = qs('[data-preloader-copy]');
    if (!preloader) return;

    const messages = [
      'posicionando marcas agro',
      'estruturando percepção',
      'criando desejo técnico',
      'elevando bioinsumos'
    ];
    let index = 0;
    const interval = setInterval(() => {
      if (!copy) return;
      index = (index + 1) % messages.length;
      copy.textContent = messages[index];
    }, 520);

    const hide = () => {
      clearInterval(interval);
      preloader.classList.add('is-hidden');
      setTimeout(() => preloader.remove(), 900);
    };

    if (reducedMotion) {
      hide();
      return;
    }

    window.addEventListener('load', () => setTimeout(hide, 650), { once: true });
    setTimeout(hide, 2600);
  };

  const initHeader = () => {
    const header = qs('[data-header]');
    const menu = qs('[data-mobile-menu]');
    const open = qs('[data-menu-open]');
    const close = qs('[data-menu-close]');
    const links = qsa('.mobile-menu a');

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const openMenu = () => {
      if (!menu || !open) return;
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      open.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };
    const closeMenu = () => {
      if (!menu || !open) return;
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      open.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    open?.addEventListener('click', openMenu);
    close?.addEventListener('click', closeMenu);
    links.forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  };

  const smoothScroll = () => {
    document.documentElement.style.scrollBehavior = 'smooth';

    if (!hasGSAP()) return;
    const { gsap } = window;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    if (window.ScrollToPlugin) gsap.registerPlugin(window.ScrollToPlugin);

    if (window.ScrollSmoother && window.ScrollTrigger && !reducedMotion && isDesktop()) {
      try {
        gsap.registerPlugin(window.ScrollSmoother);
        window.ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.15,
          smoothTouch: 0.08,
          effects: true
        });
      } catch (error) {
        console.warn('ScrollSmoother indisponível. Usando scroll nativo.', error);
      }
    }

    qsa('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (event) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = qs(id);
        if (!target) return;
        if (hasGSAP() && window.ScrollToPlugin) {
          event.preventDefault();
          gsap.to(window, { duration: 0.85, scrollTo: { y: target, offsetY: 86 }, ease: 'power3.out' });
        }
      });
    });
  };

  const splitTitleFallback = (element) => {
    const text = element.textContent.trim();
    element.innerHTML = text
      .split(/(\s+)/)
      .map(part => part.trim() ? `<span class="word">${part}</span>` : part)
      .join('');
    return qsa('.word', element);
  };

  const initTextReveal = () => {
    const titles = qsa('.split-title');
    if (!titles.length) return;

    if (!hasGSAP() || reducedMotion) {
      titles.forEach(title => { title.style.opacity = 1; });
      return;
    }

    const { gsap, ScrollTrigger, SplitText } = window;
    titles.forEach((title) => {
      let parts = [];
      try {
        if (SplitText) {
          const split = new SplitText(title, { type: 'words', wordsClass: 'word' });
          parts = split.words;
        } else {
          parts = splitTitleFallback(title);
        }
      } catch (error) {
        parts = splitTitleFallback(title);
      }

      gsap.set(title, { opacity: 1 });
      gsap.from(parts, {
        yPercent: 115,
        opacity: 0,
        duration: 0.95,
        ease: 'power4.out',
        stagger: 0.035,
        scrollTrigger: ScrollTrigger ? {
          trigger: title,
          start: 'top 82%'
        } : undefined
      });
    });
  };

  const initScrollAnimations = () => {
    const elements = qsa('[data-animate]');
    if (!elements.length) return;

    if (!hasST() || reducedMotion) {
      elements.forEach(el => {
        el.style.opacity = 1;
        el.style.transform = 'none';
      });
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const presets = {
      fadeUp: { y: 46, opacity: 0 },
      fadeDown: { y: -46, opacity: 0 },
      fadeRight: { x: -52, opacity: 0 },
      fadeZoom: { scale: 0.92, opacity: 0 }
    };

    elements.forEach((el) => {
      const type = el.dataset.animate || 'fadeUp';
      const delay = parseFloat(el.dataset.delay || '0');
      gsap.fromTo(el, presets[type] || presets.fadeUp, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.9,
        delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          toggleActions: 'play none none reverse'
        }
      });
    });
  };

  const initSolutionStack = () => {
    const stack = qs('[data-solutions-stack]');
    if (!stack) return;
    const panels = qsa('.solution-panel', stack);
    if (panels.length < 2) return;

    const reset = () => {
      stack.classList.remove('js-stack');
      panels.forEach(panel => {
        panel.style.removeProperty('transform');
        panel.style.removeProperty('z-index');
        panel.style.removeProperty('opacity');
      });
    };

    if (!hasST() || reducedMotion || !isDesktop()) {
      reset();
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    stack.classList.add('js-stack');

    panels.forEach((panel, index) => {
      gsap.set(panel, { zIndex: index + 1, yPercent: index === 0 ? 0 : 112, scale: index === 0 ? 1 : 0.96 });
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: stack,
        start: 'top top+=98',
        end: () => '+=' + (panels.length - 1) * Math.min(window.innerHeight * 0.85, 760),
        scrub: 0.85,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    panels.forEach((panel, index) => {
      if (index === 0) return;
      const inner = qsa('h3, p, li, .solution-panel__mockup', panel);
      timeline
        .to(panel, { yPercent: 0, scale: 1, duration: 1, ease: 'none' }, index - 1)
        .from(inner, { y: 24, opacity: 0, stagger: 0.035, duration: 0.45, ease: 'power2.out' }, index - 0.82);
    });

    window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
    }, { passive: true });
  };

  const initTimelineProgress = () => {
    const timeline = qs('[data-timeline]');
    if (!timeline) return;

    if (!hasST() || reducedMotion) {
      timeline.style.setProperty('--progress', '100%');
      return;
    }

    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: timeline,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: true,
      onUpdate: self => timeline.style.setProperty('--progress', `${Math.round(self.progress * 100)}%`)
    });
  };

  const initMagneticButtons = () => {
    if (reducedMotion || !isDesktop()) return;
    qsa('.magnetic').forEach((element) => {
      let rect;
      const onEnter = () => { rect = element.getBoundingClientRect(); };
      const onMove = (event) => {
        rect = rect || element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const moveX = (x - rect.width / 2) * 0.22;
        const moveY = (y - rect.height / 2) * 0.22;
        element.style.setProperty('--mx', `${x}px`);
        element.style.setProperty('--my', `${y}px`);
        element.style.transform = `translate(${moveX}px, ${moveY}px)`;
      };
      const onLeave = () => { element.style.transform = ''; rect = null; };
      element.addEventListener('mouseenter', onEnter);
      element.addEventListener('mousemove', onMove);
      element.addEventListener('mouseleave', onLeave);
    });
  };

  const initTiltCards = () => {
    if (reducedMotion || !isDesktop()) return;
    qsa('.tilt-card').forEach((card) => {
      const max = 7;
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * max;
        const rotateX = ((0.5 - y / rect.height)) * max;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };

  const initHeroParallax = () => {
    const visual = qs('[data-parallax-card]');
    if (!visual || reducedMotion || !isDesktop()) return;

    window.addEventListener('mousemove', (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 18;
      const y = (event.clientY / window.innerHeight - 0.5) * 18;
      if (hasGSAP()) {
        window.gsap.to(visual, { x, y, rotateY: x * 0.2, rotateX: -y * 0.16, duration: 0.8, ease: 'power3.out' });
      } else {
        visual.style.transform = `translate(${x}px, ${y}px)`;
      }
    }, { passive: true });
  };

  const initComparison = () => {
    const compare = qs('[data-compare]');
    const layer = qs('[data-before-layer]', compare || document);
    const handle = qs('[data-compare-handle]', compare || document);
    if (!compare || !layer || !handle) return;

    const setPosition = (clientX) => {
      const rect = compare.getBoundingClientRect();
      const percent = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
      layer.style.width = `${percent}%`;
      handle.style.left = `${percent}%`;
    };

    const onPointer = (event) => {
      const point = event.touches ? event.touches[0] : event;
      if (!point) return;
      setPosition(point.clientX);
    };

    compare.addEventListener('mousemove', onPointer);
    compare.addEventListener('touchmove', onPointer, { passive: true });
    handle.addEventListener('keydown', (event) => {
      const current = parseFloat(handle.style.left || '50');
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const percent = Math.max(8, current - 5);
        layer.style.width = `${percent}%`;
        handle.style.left = `${percent}%`;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const percent = Math.min(92, current + 5);
        layer.style.width = `${percent}%`;
        handle.style.left = `${percent}%`;
      }
    });
  };

  const initCursorTrail = () => {
    const canvas = qs('#cursorTrail');
    if (!canvas || reducedMotion || !isDesktop()) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let points = [];
    let ripples = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const move = (event) => {
      points.push({ x: event.clientX, y: event.clientY, life: 1 });
      if (points.length > 18) points.shift();
    };

    const click = (event) => {
      ripples.push({ x: event.clientX, y: event.clientY, r: 0, a: 0.45 });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      points.forEach(point => { point.life *= 0.93; });
      points = points.filter(point => point.life > 0.04);

      if (points.length > 1) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i += 1) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        const last = points[points.length - 1];
        const first = points[0];
        const gradient = ctx.createLinearGradient(first.x, first.y, last.x, last.y);
        gradient.addColorStop(0, 'rgba(185,255,59,0)');
        gradient.addColorStop(1, 'rgba(185,255,59,.58)');
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ripples.forEach((ripple) => {
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(185,255,59,${ripple.a})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ripple.r += 1.8;
        ripple.a *= 0.94;
      });
      ripples = ripples.filter(ripple => ripple.a > 0.02);

      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('click', click, { passive: true });
    draw();
  };

  const initHeroParticles = () => {
    const canvas = qs('#heroParticles');
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    const count = window.innerWidth < 720 ? 36 : 78;

    const resize = () => {
      width = canvas.offsetWidth || window.innerWidth;
      height = canvas.offsetHeight || window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.8 + 0.4,
        a: Math.random() * 0.45 + 0.12
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(185,255,59,${p.a})`;
        ctx.fill();
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(185,255,59,${(1 - d / 110) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    draw();
  };

  const initContactForm = () => {
    const form = qs('[data-contact-form]');
    const status = qs('[data-form-status]');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const required = ['nome', 'empresa', 'email', 'whatsapp', 'segmento', 'necessidade'];
      const missing = required.some(key => !String(data.get(key) || '').trim());
      if (missing) {
        if (status) status.textContent = 'Preencha os campos obrigatórios para solicitar o diagnóstico.';
        return;
      }
      const message = [
        'Olá, quero solicitar um diagnóstico de posicionamento da IAX Agro.',
        `Nome: ${data.get('nome')}`,
        `Empresa: ${data.get('empresa')}`,
        `Cargo: ${data.get('cargo') || '-'}`,
        `E-mail: ${data.get('email')}`,
        `WhatsApp: ${data.get('whatsapp')}`,
        `Segmento: ${data.get('segmento')}`,
        `Necessidade: ${data.get('necessidade')}`,
        `Mensagem: ${data.get('mensagem') || '-'}`
      ].join('\n');
      if (status) status.textContent = 'Solicitação pronta. Abrindo WhatsApp com as informações preenchidas.';
      window.open(`https://wa.me/5500000000000?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  };

  const initFocusStyles = () => {
    document.body.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') document.body.classList.add('is-tabbing');
    });
    document.body.addEventListener('mousedown', () => document.body.classList.remove('is-tabbing'));
  };

  const init = () => {
    initPreloader();
    initHeader();
    smoothScroll();
    initTextReveal();
    initScrollAnimations();
    initSolutionStack();
    initTimelineProgress();
    initMagneticButtons();
    initTiltCards();
    initHeroParallax();
    initComparison();
    initCursorTrail();
    initHeroParticles();
    initContactForm();
    initFocusStyles();

    if (hasST() && !reducedMotion) {
      window.ScrollTrigger.refresh();
    }
  };

  document.addEventListener('DOMContentLoaded', init);
})();
