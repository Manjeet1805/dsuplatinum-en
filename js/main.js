/* DSU Platinum – English rebuild */
(() => {
  /* ---------- Smooth scrolling (Lenis) ---------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.Lenis && !reduceMotion) {
    const lenis = new Lenis({
      lerp: 0.1,             // lower = smoother / longer glide
      wheelMultiplier: 1,    // scroll distance per wheel tick
      touchMultiplier: 1.2,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
    });

    // smooth scroll for in-page anchor links
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -20 }); }
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* ---------- Chart: online revenue Germany ---------- */
  const years   = [2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024];
  const revenue = [1.6,2.2,3.0,4.4,6.4,8.4,10.4,12.6,15.6,20.2,24.4,28.0,32.0,35.6,39.9,44.2,48.9,53.3,59.2,72.8,86.7,97.4,85.4,88.8];
  // same values as on the original page
  const change  = [23.1,37.5,36.4,46.7,45.5,31.3,23.8,21.2,23.8,29.5,20.8,14.8,14.3,11.3,12.0,10.8,10.5,9.1,11.0,23.0,19.1,12.4,1,3.8];

  const svg = document.querySelector('.chart__svg');
  if (svg) {
    const NS = 'http://www.w3.org/2000/svg';
    const W = 1176, H = 607;
    const left = 20, right = 20, top = 30, bottom = 40;
    const plotH = H - top - bottom;
    const slot = (W - left - right) / years.length;
    const barW = slot * 0.84;
    const maxRev = 98, maxChg = 67;
    const baseY = H - bottom;
    const el = (tag, attrs, text) => {
      const n = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
      if (text != null) n.textContent = text;
      return n;
    };
    const fmt = (v) => (Number.isInteger(v) && v < 2 ? String(v) : v.toFixed(1));

    const gBars = el('g', {}), gLine = el('g', {}), gLabels = el('g', {});
    const pts = [];

    years.forEach((y, i) => {
      const cx = left + slot * i + slot / 2;
      const h = (revenue[i] / maxRev) * plotH;
      const bar = el('rect', { class: 'bar', x: cx - barW / 2, y: baseY - h, width: barW, height: h });
      bar.style.transitionDelay = `${i * 40}ms`;
      gBars.appendChild(bar);

      gLabels.appendChild(el('text', { x: cx, y: baseY - h - 8 }, fmt(revenue[i])));
      gLabels.appendChild(el('text', { x: cx, y: H - 14 }, y));

      const ly = baseY - (change[i] / maxChg) * plotH;
      pts.push([cx, ly]);
      const inBar = ly - 10 > baseY - h + 4;
      gLabels.appendChild(el('text', { x: cx, y: ly - 10, class: inBar ? 'in-bar' : '' }, fmt(change[i])));
    });

    const path = el('polyline', { class: 'line', points: pts.map((p) => p.join(',')).join(' ') });
    gLine.appendChild(path);
    svg.append(gBars, gLine, gLabels);

    // draw-in animation for the line
    const len = path.getTotalLength ? path.getTotalLength() : 3000;
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.style.transition = 'stroke-dashoffset 1.8s ease .4s';

    const chart = document.getElementById('chart');
    new IntersectionObserver((entries, obs) => {
      if (entries[0].isIntersecting) {
        chart.classList.add('is-in');
        path.style.strokeDashoffset = 0;
        obs.disconnect();
      }
    }, { threshold: 0.3 }).observe(chart);
  }

  /* ---------- Slider ---------- */
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('.slide')];
    const dots = slider.querySelector('.slider__dots');
    let index = 0, timer;

    const go = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s) => (s.style.transform = `translateX(-${index * 100}%)`));
      [...dots.children].forEach((d, j) => d.setAttribute('aria-selected', j === index));
    };
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', `Slide ${i + 1}`);
      b.addEventListener('click', () => { go(i); restart(); });
      dots.appendChild(b);
    });
    const restart = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 4000); };

    // swipe
    let startX = null;
    slider.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
    slider.addEventListener('touchend', (e) => {
      if (startX == null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
      startX = null;
    });

    go(0);
    restart();
  });

  /* ---------- 3D mockup: tilt with mouse position ----------
     Same mapping as the original: mouse across the viewport = -15° … +15°
     on both axes, smoothed. Only on devices with a real mouse. */
  const mock = document.querySelector('[data-mockup3d]');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (mock && finePointer && !noMotion) {
    const MAX = 15;        // degrees
    const EASE = 0.08;     // smoothing (lower = softer)
    let targetX = 0, targetY = 0, curX = 0, curY = 0, visible = false, running = false;

    window.addEventListener('mousemove', (e) => {
      targetY = (e.clientX / window.innerWidth) * 2 * MAX - MAX;   // rotateY
      targetX = MAX - (e.clientY / window.innerHeight) * 2 * MAX;  // rotateX
      if (visible && !running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });

    function tick() {
      curX += (targetX - curX) * EASE;
      curY += (targetY - curY) * EASE;
      mock.style.transform = `perspective(1000px) rotateY(${curY.toFixed(3)}deg) rotateX(${curX.toFixed(3)}deg)`;
      if (visible && (Math.abs(targetX - curX) > 0.01 || Math.abs(targetY - curY) > 0.01)) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    }

    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !running) { running = true; requestAnimationFrame(tick); }
    }).observe(mock);
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
