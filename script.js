(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Solid nav after scrolling past the top
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('is-solid', window.scrollY > 40); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Gentle count-up for the host stats
  var counters = document.querySelectorAll('.count');
  function runCount(el) {
    var to = parseInt(el.dataset.to, 10);
    if (reduceMotion) { el.textContent = to; return; }
    var dur = 1600, start = null;
    function tick(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(runCount);
  }

  // Video: nothing plays on its own. Wire the real video here once supplied.
  var play = document.getElementById('videoPlay');
  if (play) {
    play.addEventListener('click', function () {
      // TODO: swap in Abhishek's video (<video controls> or an embed) when it's shared.
      play.setAttribute('aria-label', 'Video coming soon');
    });
  }

  // Guest list form (placeholder until the Zoho embed is supplied)
  var form = document.getElementById('guestForm');
  var thanks = document.getElementById('thanks');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['name', 'email'].forEach(function (n) {
        var f = form.elements[n];
        var valid = f.value.trim() !== '' && (n !== 'email' || /^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;
      form.hidden = true;
      thanks.hidden = false;
      document.querySelector('#formCard h3').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }

  // Add to calendar (.ics). 10 Feb 2027 is a Wednesday. IST, 9:00 to 11:00.
  var cal = document.getElementById('addCal');
  if (cal) {
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SKC//Conscious Founder Workshop//EN',
      'BEGIN:VEVENT',
      'UID:conscious-founder-workshop-20270210@skc',
      'DTSTAMP:20261201T000000Z',
      'DTSTART;TZID=Asia/Kolkata:20270210T090000',
      'DTEND;TZID=Asia/Kolkata:20270210T110000',
      'SUMMARY:The Conscious Founder Workshop',
      'LOCATION:SKC World\\, New Delhi',
      'DESCRIPTION:Building a Business You Enjoy Leading. Hosted by Abhishek Goel.',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    cal.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
  }
})();
