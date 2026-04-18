/* =========================================================
   For Mruganshi — a little bit of scripting magic.
   ========================================================= */

(function () {
  'use strict';

  // ---------- Intro curtain ----------
  window.addEventListener('load', () => {
    const intro = document.getElementById('intro');
    if (!intro) return;
    setTimeout(() => intro.classList.add('is-done'), 2200);
  });

  // ---------- Scroll reveal ----------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // ---------- Falling petals ----------
  const petalLayer = document.querySelector('.petals');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (petalLayer && !prefersReduced) {
    const PETAL_COUNT = window.innerWidth < 600 ? 14 : 26;
    const palette = [
      'radial-gradient(circle at 30% 30%, #f9cfc0, #c77b6a 70%)',
      'radial-gradient(circle at 30% 30%, #ffe3d4, #e6b3a0 70%)',
      'radial-gradient(circle at 30% 30%, #fce0cf, #b8874b 75%)',
      'radial-gradient(circle at 30% 30%, #fff3ea, #d9b483 75%)'
    ];
    for (let i = 0; i < PETAL_COUNT; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      const size = 8 + Math.random() * 14;
      p.style.width  = size + 'px';
      p.style.height = size + 'px';
      p.style.left   = Math.random() * 100 + 'vw';
      p.style.background = palette[(Math.random() * palette.length) | 0];
      p.style.animationDuration = 10 + Math.random() * 16 + 's';
      p.style.animationDelay    = -(Math.random() * 20) + 's';
      p.style.opacity = (0.35 + Math.random() * 0.4).toFixed(2);
      petalLayer.appendChild(p);
    }
  }

  // ---------- Countdown ----------
  // Target: April 19, 2026 at 00:00 IST (India Standard Time = UTC+05:30)
  // We use a fixed timezone offset so the countdown is consistent for everyone.
  const TARGET_ISO = '2026-04-19T00:00:00+05:30';
  const target = new Date(TARGET_ISO).getTime();
  const section = document.getElementById('countdown');
  const caption = document.getElementById('countdownCaption');
  const units = {
    days:    section.querySelector('[data-unit="days"]'),
    hours:   section.querySelector('[data-unit="hours"]'),
    minutes: section.querySelector('[data-unit="minutes"]'),
    seconds: section.querySelector('[data-unit="seconds"]')
  };

  function pad(n, len) {
    const s = String(Math.max(0, n));
    return s.length >= len ? s : '0'.repeat(len - s.length) + s;
  }

  // Reached: show how long ago
  function renderAfter(diffMs) {
    const sec = Math.floor(diffMs / 1000);
    const days  = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins  = Math.floor((sec % 3600) / 60);
    const secs  = sec % 60;

    if (units.days)    units.days.textContent    = pad(days, 2);
    if (units.hours)   units.hours.textContent   = pad(hours, 2);
    if (units.minutes) units.minutes.textContent = pad(mins, 2);
    if (units.seconds) units.seconds.textContent = pad(secs, 2);

    section.classList.add('is-today');

    const title = section.querySelector('.countdown__title');
    if (title && !title.dataset.rewritten) {
      title.innerHTML = '<span class="script">Today.</span> Exactly four years of <em>us.</em>';
      title.dataset.rewritten = '1';
    }
    if (caption) {
      caption.textContent =
        "Every second past this moment is a brand-new one I get to spend loving you.";
    }
  }

  // Before: show countdown
  function renderBefore(diffMs) {
    const sec = Math.floor(diffMs / 1000);
    const days  = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const mins  = Math.floor((sec % 3600) / 60);
    const secs  = sec % 60;

    if (units.days)    units.days.textContent    = pad(days, 2);
    if (units.hours)   units.hours.textContent   = pad(hours, 2);
    if (units.minutes) units.minutes.textContent = pad(mins, 2);
    if (units.seconds) units.seconds.textContent = pad(secs, 2);

    if (caption) {
      if (days > 0) {
        caption.textContent =
          "Less than " + (days + 1) + " sleeps until our fourth. I'm already smiling.";
      } else if (hours > 0) {
        caption.textContent =
          "Just a few hours left — I can't wait to say I love you at midnight.";
      } else {
        caption.textContent =
          "Almost there. Almost there. Almost — there.";
      }
    }
  }

  function tick() {
    const now  = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      renderAfter(-diff);
    } else {
      renderBefore(diff);
    }
  }
  tick();
  setInterval(tick, 1000);

  // ---------- Tilt the polaroids with the cursor (subtle) ----------
  if (!prefersReduced && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.polaroid').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top)  / rect.height - 0.5;
        card.style.transform =
          'rotate(0deg) translateY(-6px) rotateX(' + (-y * 4).toFixed(2) +
          'deg) rotateY(' + (x * 6).toFixed(2) + 'deg) scale(1.02)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ---------- Gentle heart pulse on page idle ----------
  // (kept minimal — beat animation lives in CSS)
})();
