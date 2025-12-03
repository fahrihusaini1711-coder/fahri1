/* script.js
   Recreated: interactions without loading overlay
   - theme toggle (persist)
   - mobile nav toggle
   - smooth scroll with offset for sticky header
   - back-to-top button
   - CV download (txt fallback)
   - contact form handling (mailto)
   - animate skill bars when visible
*/

(function () {
  // Elements
  const THEME_KEY = 'pf_theme';
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('year');
  const downloadCvBtn = document.getElementById('download-cv');
  const contactForm = document.getElementById('contact-form');
  const mailtoBtn = document.getElementById('mailto-btn');
  const whatsappLink = document.getElementById('whatsapp-link');
  const skillSpans = document.querySelectorAll('.skill-bar span');

  // Set year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeToggle) themeToggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeToggle) themeToggle.setAttribute('aria-pressed', 'false');
    }
  }
  const savedTheme = localStorage.getItem(THEME_KEY) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // Mobile nav toggle
  function toggleMobileNav(force) {
    if (!primaryNav || !navToggle) return;
    const shouldShow = typeof force === 'boolean' ? force : primaryNav.getAttribute('data-visible') !== 'true';
    primaryNav.setAttribute('data-visible', shouldShow ? 'true' : 'false');
    primaryNav.style.display = shouldShow ? 'flex' : '';
    navToggle.setAttribute('aria-expanded', shouldShow ? 'true' : 'false');
  }
  if (navToggle) navToggle.addEventListener('click', () => toggleMobileNav());
  window.addEventListener('resize', () => { if (window.innerWidth > 880) toggleMobileNav(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleMobileNav(false); });

  // Smooth scroll for internal links with offset (to account for sticky header)
  function offsetScrollTo(elem) {
    const headerOffset = 80; // adjust as needed
    const rect = elem.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const targetY = rect.top + scrollTop - headerOffset;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        offsetScrollTo(target);
        // close mobile nav if open
        if (primaryNav && primaryNav.getAttribute('data-visible') === 'true') toggleMobileNav(false);
      }
    });
  });

  // Back to top visibility
  function checkBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 480) backToTop.style.display = 'block';
    else backToTop.style.display = 'none';
  }
  window.addEventListener('scroll', checkBackToTop);
  checkBackToTop();
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Download CV (simple text fallback). Replace or swap with a PDF link if you add a PDF file.
  function createCvText() {
    return [
      'Muhammad Fahri Husaini',
      'Asal: Jawa Tengah',
      'Pendidikan: SMP Fauzaniyyah -> SMA Fauzaniyyah -> Universitas Komputama',
      '',
      'Profil Singkat:',
      'Mahasiswa Universitas Komputama yang disiplin, tekun belajar, suka teknologi, dan menyukai tantangan.',
      '',
      'Hard Skills:',
      '- Dasar komputer',
      '- Produktivitas digital',
      '- Office tools',
      '- Pengelolaan data dasar',
      '',
      'Soft Skills:',
      '- Komunikasi',
      '- Teamwork',
      '- Leadership',
      '- Manajemen waktu',
      '- Problem solving',
      '',
      'Kontak:',
      'Email: youremail@example.com',
      'WhatsApp: https://wa.me/',
      '',
      'Catatan: Silakan ganti kontak dan tambahkan pengalaman/proyek aktual.'
    ].join('\n');
  }
  function downloadFile(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const text = createCvText();
      downloadFile('Muhammad_Fahri_Husaini_CV.txt', text);
    });
  }

  // Contact form - open mail client via mailto (no backend)
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const name = (form.name.value || '').trim();
      const email = (form.email.value || '').trim();
      const message = (form.message.value || '').trim();
      if (!name || !email || !message) {
        alert('Mohon lengkapi semua kolom sebelum mengirim.');
        return;
      }
      const subject = encodeURIComponent('Pesan dari portofolio — ' + name);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;

      // simple feedback
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        const prev = submitBtn.textContent;
        submitBtn.textContent = 'Mengirim...';
        setTimeout(() => { submitBtn.disabled = false; submitBtn.textContent = prev; }, 1400);
      }
    });
  }
  if (mailtoBtn) {
    mailtoBtn.addEventListener('click', () => {
      const form = contactForm || {};
      const name = (form.name && form.name.value) ? form.name.value.trim() : '';
      const email = (form.email && form.email.value) ? form.email.value.trim() : '';
      const message = (form.message && form.message.value) ? form.message.value.trim() : '';
      const subject = encodeURIComponent('Pesan dari portofolio — ' + name);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
    });
  }

  // WhatsApp quick link: attach prefilled message when clicked
  if (whatsappLink) {
    whatsappLink.addEventListener('click', (e) => {
      const base = whatsappLink.getAttribute('href') || 'https://wa.me/';
      const message = encodeURIComponent('Halo, saya melihat portofolio Anda dan tertarik untuk berkolaborasi.');
      // Use wa.me with ?text= when supported
      const full = base.includes('wa.me') ? `${base}?text=${message}` : `${base}?text=${message}`;
      whatsappLink.setAttribute('href', full);
      // allow default navigation
    });
  }

  // Skill bars: read inline width (e.g. "width:85%") and animate when in viewport
  function initSkillSpans() {
    skillSpans.forEach((s) => {
      const inline = s.getAttribute('style') || '';
      const match = inline.match(/width\s*:\s*(\d+)%/i);
      const target = match ? `${match[1]}%` : '0%';
      // reset to zero for animation
      s.style.width = '0%';
      s.dataset.target = target;
    });
  }
  function revealSkillBars() {
    skillSpans.forEach((s) => {
      if (!s.dataset.target) return;
      const rect = s.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        // set to target (triggers CSS transition)
        s.style.width = s.dataset.target;
      }
    });
  }
  initSkillSpans();
  window.addEventListener('scroll', revealSkillBars);
  window.addEventListener('resize', revealSkillBars);
  // also run once after load
  window.addEventListener('load', () => {
    // slight delay so layout settles
    setTimeout(revealSkillBars, 250);
  });

})();