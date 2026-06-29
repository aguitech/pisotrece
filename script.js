// =================================================================
// PISO TRECE · JS Premium
// =================================================================

(function() {
  'use strict';

  // Year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Navbar scroll + back top
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');
  function handleScroll() {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    if (backTop) {
      if (window.scrollY > 600) backTop.classList.add('show');
      else backTop.classList.remove('show');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
    });
    navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.textContent = '☰';
    }));
  }

  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => revealObs.observe(el));

  // Counters
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      const v = target * easeOutCubic(p);
      el.textContent = Number.isInteger(target) ? Math.floor(v).toLocaleString('es-MX') : v.toFixed(1);
      if (p < 1) requestAnimationFrame(update);
      else el.textContent = Number.isInteger(target) ? target.toLocaleString('es-MX') : target.toFixed(1);
    }
    requestAnimationFrame(update);
  }
  const counters = document.querySelectorAll('[data-target]');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); counterObs.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterObs.observe(el));

  // Magnetic
  document.querySelectorAll('.btn-primary, .btn-wa, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Filter blog
  const filterChips = document.querySelectorAll('.filter-chip');
  const blogCards = document.querySelectorAll('.blog-card[data-cat]');
  if (filterChips.length) {
    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.dataset.cat;
        blogCards.forEach(card => {
          if (cat === 'all' || card.dataset.cat === cat) {
            card.style.display = '';
            setTimeout(() => card.style.opacity = 1, 10);
          } else {
            card.style.opacity = 0;
            setTimeout(() => card.style.display = 'none', 300);
          }
        });
      });
    });
  }

  // QR generator (real using free API)
  const qrForm = document.getElementById('qrForm');
  const qrOutput = document.getElementById('qrOutput');
  let qrSize = 300;
  document.querySelectorAll('.qr-size').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.qr-size').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      qrSize = parseInt(btn.dataset.size);
    });
  });
  if (qrForm) {
    qrForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('qrText').value.trim();
      if (!text) { window.showToast('Por favor ingresa un texto o URL.'); return; }
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(text)}&margin=10`;
      qrOutput.innerHTML = `
        <img src="${url}" alt="QR Code" style="border-radius: 12px; max-width: 100%; height: auto;">
        <p style="margin-top: 1rem; font-size: 0.92rem; color: var(--text-2);">
          <a href="${url}" download="qr-pisotrece.png" class="btn btn-primary" style="margin-top: 0.5rem; display: inline-block;">⬇️ Descargar QR</a>
        </p>`;
      window.showToast('✓ ¡QR generado correctamente!', 'success');
    });
  }

  // Active nav
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) a.classList.add('active');
  });

  // Toast
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.className = 'toast show';
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 3200);
  }
  window.showToast = showToast;

  console.log(
    '%c🏙️ PISO TRECE %c· Agencia de Marketing Digital',
    'color:#0ea5e9;font-weight:900;font-size:18px',
    'color:#6366f1;font-size:14px'
  );
})();

/* ===================== FORM HANDLER ===================== */
function submitContact(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !email) { window.showToast('Por favor completa tu nombre y email.'); return false; }

  const waText = encodeURIComponent(
    `Hola Piso Trece! 👋\n\n` +
    `Nombre: ${name}\nEmail: ${email}\nTel: ${phone}\n` +
    `Servicio: ${service}\nMensaje: ${message}\n\nQuiero una propuesta.`
  );
  const waUrl = `https://wa.me/525613357474?text=${waText}`;
  window.showToast('✓ ¡Mensaje enviado! Abriendo WhatsApp...');
  setTimeout(() => window.open(waUrl, '_blank'), 700);
  return false;
}
