/* ═══════════════════════════════════════════
   Baby Luna — Baby Shower · Script principal
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── COUNTDOWN ─── */
  (function initCountdown() {
    const target = new Date('2026-07-12T15:00:00');
    const els = {
      days:  document.getElementById('cd-days'),
      hours: document.getElementById('cd-hours'),
      mins:  document.getElementById('cd-mins'),
      secs:  document.getElementById('cd-secs'),
    };

    function pad(n) { return String(n).padStart(2, '0'); }

    function tick() {
      const diff = target - new Date();

      if (diff <= 0) {
        Object.values(els).forEach(el => { if (el) el.textContent = '00'; });
        return;
      }

      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      const s = Math.floor((diff % 6e4) / 1e3);

      if (els.days)  els.days.textContent  = d;
      if (els.hours) els.hours.textContent = pad(h);
      if (els.mins)  els.mins.textContent  = pad(m);
      if (els.secs)  els.secs.textContent  = pad(s);

      setTimeout(tick, 1000);
    }

    tick();
  })();


  /* ─── PREDICTION GAME ─── */
  window.predict = function (btn, type) {
    document.querySelectorAll('.pred-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const messages = {
      tranquila: '¡Votaste que Luna será una nena tranquila! Ya lo veremos muy pronto.',
      activa:    '¡Votaste que Luna será una nena súper activa! Habrá mucha energía en casa.',
    };

    const el = document.getElementById('pred-result');
    if (!el) return;

    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = messages[type];
      el.style.opacity = '1';
    }, 180);
  };


  /* ─── LIBRO DE MENSAJES ─── */
  const bookForm = document.getElementById('bookForm');
  if (bookForm) {
    bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      this.innerHTML = `
        <p class="book-success">
          ¡Gracias por tu mensaje! Luna lo leerá cuando crezca.
          <br />
          <span style="font-size: 13px; color: var(--gray-lt); display: block; margin-top: 8px; font-style: normal;">
            Tu cariño queda guardado para siempre.
          </span>
        </p>`;
    });
  }


  /* ─── RSVP ─── */
  const rsvpForm = document.getElementById('rsvpForm');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      this.innerHTML = `
        <p class="rsvp-success">
          ¡Confirmación recibida!<br />
          <span style="font-size: 14px; font-style: normal; color: rgba(255,255,255,.4); display: block; margin-top: 10px;">
            Te avisamos por WhatsApp con todos los detalles. ¡Te esperamos!
          </span>
        </p>`;
    });
  }


  /* ─── SCROLL REVEAL ─── */
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .65s cubic-bezier(.16,1,.3,1), transform .65s cubic-bezier(.16,1,.3,1)';
    observer.observe(el);
  });

});
