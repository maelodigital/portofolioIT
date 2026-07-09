document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================
     Setiap fitur dibungkus try-catch secara terpisah.
     Tujuannya: kalau satu fitur gagal (misal elemen tidak
     ditemukan), fitur lain tetap jalan normal — termasuk yang
     paling penting yaitu menampilkan konten (scroll reveal).
  ========================================================== */

  /* ---------- 1. Scroll reveal animation (paling prioritas) ---------- */
  try {
    const revealEls = document.querySelectorAll('.reveal');

    // Class 'pre-reveal' ditambahkan lewat JS, BUKAN lewat CSS statis.
    // Kalau script ini gagal dimuat/dieksekusi, elemen .reveal tetap
    // terlihat normal karena tidak pernah disembunyikan.
    revealEls.forEach(el => el.classList.add('pre-reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } catch (err) {
    console.error('Reveal animation error:', err);
  }

  /* ---------- 2. Navbar scroll state + active link ---------- */
  try {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
      let current = sections[0]?.id;
      const offset = 140;
      sections.forEach(section => {
        const top = section.offsetTop - offset;
        if (window.scrollY >= top) current = section.id;
      });
      links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    }

    function handleScroll() {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
      backToTop.classList.toggle('show', window.scrollY > 500);
      updateActiveLink();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  } catch (err) {
    console.error('Navbar/scroll error:', err);
  }

  /* ---------- 3. Mobile menu ---------- */
  try {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');

    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  } catch (err) {
    console.error('Mobile menu error:', err);
  }

  /* ---------- 4. Animasi progress bar keahlian ---------- */
  try {
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const level = entry.target.getAttribute('data-level') || 0;
          entry.target.style.width = `${level}%`;
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    skillBars.forEach(bar => barObserver.observe(bar));
  } catch (err) {
    console.error('Skill bar animation error:', err);
  }

  /* ---------- 5. Ambient cursor glow (desktop only) ---------- */
  try {
    const glow = document.getElementById('cursorGlow');
    const glowActive = window.matchMedia('(pointer: fine)').matches;

    if (glowActive) {
      window.addEventListener('mousemove', (e) => {
        glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      });
    } else {
      glow.style.display = 'none';
    }
  } catch (err) {
    console.error('Cursor glow error:', err);
  }

  /* ---------- 6. Contact form (demo front-end saja) ---------- */
  try {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = 'Mengirim pesan…';

      // Simulasi pengiriman. Ganti dengan fetch() ke endpoint PHP/back-end asli.
      setTimeout(() => {
        status.textContent = 'Pesan terkirim! Terima kasih sudah menghubungi saya.';
        form.reset();
        setTimeout(() => (status.textContent = ''), 4000);
      }, 900);
    });
  } catch (err) {
    console.error('Contact form error:', err);
  }

});
