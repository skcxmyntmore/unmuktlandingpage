(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Paste the Zoho form link here when it's ready. Every "Join the
     Guestlist" button (header, hero, closing) will then open it.
  ------------------------------------------------------------------ */
  var REGISTER_URL = 'https://zfrmz.in/vG6mjLl3vncC5oDPncPZ';

  // Guest list closes at the end of Tuesday, 2 February 2027 (IST).
  var CLOSES_AT = new Date('2027-02-02T23:59:59+05:30');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Sticky header ---------- */
  var header = $('#header');
  var burger = $('#burger');
  function onScroll() { header.classList.toggle('is-solid', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function closeMenu() {
    header.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  }
  burger.addEventListener('click', function () {
    var open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* ---------- Current section in menu ---------- */
  var links = $$('#menu a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var s = $(l.getAttribute('href')); if (s) spy.observe(s); });
  }

  /* ---------- Register buttons ---------- */
  var toast = $('#toast'), toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-show'); }, 2800);
  }
  /* ---------- Form popup: the Zoho form opens on this same page ---------- */
  var modal = $('#formModal');
  var frame = $('#formFrame');
  var closeBtn = $('.modal__close', modal);
  var lastFocus = null;
  function openForm() {
    if (!frame.getAttribute('src')) frame.setAttribute('src', REGISTER_URL);
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }
  function closeForm() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('.js-register').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      closeMenu();
      openForm();
    });
  });
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeForm); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeForm();
  });

  /* ---------- Fade-ins ---------- */
  var fades = $$('.fade');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-in', e.isIntersecting); });
    }, { threshold: 0.1, rootMargin: '-6% 0px -6% 0px' });
    fades.forEach(function (el) { io.observe(el); });
  } else {
    fades.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Process: a winding road, with a traveller that keeps moving to the next step ---------- */
  var journey = $('#journey');
  var jSteps = $$('.journey__step', journey);
  var road = $('#road'), roadBody = $('#roadBody'), roadProg = $('#roadProg'), roadCar = $('#roadCar'), roadTmp = $('#roadTmp');
  var NS = jSteps.length;
  var lens = [], total = 0, cur = 0, jIndex = reduceMotion ? NS - 1 : 0, jTimer = null, jRaf = 0, jReset = 0;

  function setStates(i) {
    jIndex = i;
    jSteps.forEach(function (s, n) {
      s.classList.toggle('is-active', n === i);
      s.classList.toggle('is-done', n < i);
    });
  }
  function paint() {
    roadProg.style.strokeDasharray = total + ' ' + total;
    roadProg.style.strokeDashoffset = String(total - cur);
    var p = roadBody.getPointAtLength(cur);
    roadCar.setAttribute('cx', p.x.toFixed(1));
    roadCar.setAttribute('cy', p.y.toFixed(1));
  }
  function goTo(i, instant) {
    cancelAnimationFrame(jRaf);
    var from = cur, to = lens[i];
    if (instant || reduceMotion) { cur = to; paint(); setStates(i); return; }
    var t0 = null, dur = 450;
    jRaf = requestAnimationFrame(function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      cur = from + (to - from) * e;
      paint();
      if (p < 1) jRaf = requestAnimationFrame(step); else setStates(i);
    });
  }
  function curve(a, b, vertical) {
    var d;
    if (vertical) {
      d = (b.y - a.y) / 2;
      return ' C' + a.x.toFixed(1) + ' ' + (a.y + d).toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + (b.y - d).toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
    }
    d = (b.x - a.x) / 2;
    return ' C' + (a.x + d).toFixed(1) + ' ' + a.y.toFixed(1) + ' ' + (b.x - d).toFixed(1) + ' ' + b.y.toFixed(1) + ' ' + b.x.toFixed(1) + ' ' + b.y.toFixed(1);
  }
  function buildRoad() {
    var jr = journey.getBoundingClientRect();
    var W = jr.width, H = jr.height;
    var vertical = window.matchMedia('(max-width: 960px)').matches;
    var pts = jSteps.map(function (s) {
      var r = $('.journey__dot', s).getBoundingClientRect();
      return { x: r.left - jr.left + r.width / 2, y: r.top - jr.top + r.height / 2 };
    });
    var first = pts[0], last = pts[NS - 1];
    var d = vertical
      ? 'M' + first.x.toFixed(1) + ' 0 L' + first.x.toFixed(1) + ' ' + first.y.toFixed(1)
      : 'M0 ' + first.y.toFixed(1) + ' L' + first.x.toFixed(1) + ' ' + first.y.toFixed(1);
    var prefixes = [d];
    for (var n = 1; n < NS; n++) { d += curve(pts[n - 1], pts[n], vertical); prefixes.push(d); }
    d += vertical
      ? ' L' + last.x.toFixed(1) + ' ' + H.toFixed(1)
      : ' L' + W.toFixed(1) + ' ' + last.y.toFixed(1);
    road.setAttribute('viewBox', '0 0 ' + W.toFixed(1) + ' ' + H.toFixed(1));
    ['roadEdge', 'roadBody', 'roadDash', 'roadProg'].forEach(function (id) { $('#' + id).setAttribute('d', d); });
    lens = prefixes.map(function (p) { roadTmp.setAttribute('d', p); return roadTmp.getTotalLength(); });
    total = roadBody.getTotalLength();
    goTo(jIndex, true);
  }

  function advance() {
    if (jIndex < NS - 1) { goTo(jIndex + 1); return; }
    road.classList.add('is-reset');
    clearTimeout(jReset);
    jReset = setTimeout(function () { goTo(0, true); road.classList.remove('is-reset'); }, 550);
  }
  function startJourney() { if (jTimer) return; setTimeout(advance, 250); jTimer = setInterval(advance, 1100); }
  function stopJourney() { clearInterval(jTimer); jTimer = null; }

  buildRoad();
  if ('ResizeObserver' in window) {
    var rq = 0;
    new ResizeObserver(function () { cancelAnimationFrame(rq); rq = requestAnimationFrame(buildRoad); }).observe(journey);
  } else {
    window.addEventListener('resize', buildRoad);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildRoad);

  if ('IntersectionObserver' in window && !reduceMotion) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) startJourney(); else stopJourney();
    }, { threshold: 0.25 }).observe(journey);
  }

  /* ---------- Count-up stats ---------- */
  function countUp(el) {
    var to = parseInt(el.dataset.to, 10);
    if (reduceMotion) { el.textContent = to; return; }
    var start = null, dur = 1800;
    (function tick(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(performance.now());
  }
  var counts = $$('.count');
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counts.forEach(function (c) { co.observe(c); });
  } else {
    counts.forEach(function (c) { c.textContent = c.dataset.to; });
  }

  /* ---------- Countdown ---------- */
  var cells = {
    days: $('[data-unit="days"]'),
    hours: $('[data-unit="hours"]'),
    minutes: $('[data-unit="minutes"]'),
    seconds: $('[data-unit="seconds"]')
  };
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function setCell(el, val) {
    if (el.textContent === val) return;
    el.textContent = val;
    if (!reduceMotion) {
      el.classList.remove('is-flip');
      void el.offsetWidth;
      el.classList.add('is-flip');
    }
  }
  function tickCountdown() {
    var secs = Math.floor(Math.max(0, CLOSES_AT - new Date()) / 1000);
    setCell(cells.days, pad(Math.floor(secs / 86400)));
    setCell(cells.hours, pad(Math.floor(secs / 3600) % 24));
    setCell(cells.minutes, pad(Math.floor(secs / 60) % 60));
    setCell(cells.seconds, pad(secs % 60));
  }
  tickCountdown();
  setInterval(tickCountdown, 250);

  /* ---------- Video ---------- */
  var play = $('#videoPlay');
  if (play) {
    play.addEventListener('click', function () {
      // TODO: replace with Abhishek's video (<video controls> or an embed) once shared.
      showToast("Abhishek's video will play here once it's added.");
    });
  }
})();
