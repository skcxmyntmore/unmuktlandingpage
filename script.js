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
  $$('.js-register').forEach(function (btn) {
    if (REGISTER_URL) {
      btn.href = REGISTER_URL;
      btn.target = '_blank';
      btn.rel = 'noopener';
      return;
    }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      showToast('The registration form opens here soon.');
    });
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

  /* ---------- Journey: keeps moving on to the next step ---------- */
  var journey = $('#journey');
  var jSteps = $$('.journey__step', journey);
  var jIndex = 0, jTimer = null;
  function setStep(i) {
    jIndex = i;
    journey.style.setProperty('--p', i);
    jSteps.forEach(function (s, n) {
      s.classList.toggle('is-active', n === i);
      s.classList.toggle('is-done', n < i);
    });
  }
  function startJourney() {
    if (jTimer) return;
    jTimer = setInterval(function () { setStep((jIndex + 1) % jSteps.length); }, 2600);
  }
  function stopJourney() { clearInterval(jTimer); jTimer = null; }
  if ('IntersectionObserver' in window && !reduceMotion) {
    setStep(0);
    new IntersectionObserver(function (entries) {
      var on = entries[0].isIntersecting;
      journey.classList.toggle('is-in', on);
      if (on) startJourney(); else stopJourney();
    }, { threshold: 0.3 }).observe(journey);
  } else {
    journey.classList.add('is-in');
    setStep(jSteps.length - 1);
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
    minutes: $('[data-unit="minutes"]')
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
    var ms = Math.max(0, CLOSES_AT - new Date());
    var mins = Math.floor(ms / 60000);
    setCell(cells.days, pad(Math.floor(mins / 1440)));
    setCell(cells.hours, pad(Math.floor(mins / 60) % 24));
    setCell(cells.minutes, pad(mins % 60));
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ---------- Video ---------- */
  var play = $('#videoPlay');
  if (play) {
    play.addEventListener('click', function () {
      // TODO: replace with Abhishek's video (<video controls> or an embed) once shared.
      showToast("Abhishek's video will play here once it's added.");
    });
  }
})();
