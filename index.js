/* script.js
   Interactivity: theme toggle, smooth nav, download CV, form handling,
   loading screen, back-to-top, mobile nav toggle
*/

(function(){
  // Elements
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const loadingScreen = document.getElementById('loading-screen');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('year');
  const downloadCvBtn = document.getElementById('download-cv');
  const contactForm = document.getElementById('contact-form');
  const mailtoBtn = document.getElementById('mailto-btn');
  const whatsappLink = document.getElementById('whatsapp-link');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');

  // Set current year
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Theme (dark/light) with localStorage persistence ---
  const THEME_KEY = 'pf_theme';
  function applyTheme(theme){
    if(theme === 'dark') {
      document.documentElement.setAttribute('data-theme','dark');
      themeToggle.setAttribute('aria-pressed','true');
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeToggle.setAttribute('aria-pressed','false');
    }
  }
  const savedTheme = localStorage.getItem(THEME_KEY) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  // --- Loading screen ---
  window.addEventListener('load', () => {
    // Small delay so animation is perceivable
    setTimeout(() => {
      if(loadingScreen){
        loadingScreen.style.opacity = '0';
        loadingScreen.style.pointerEvents = 'none';
        loadingScreen.setAttribute('aria-hidden','true');
        setTimeout(()=> loadingScreen.remove(), 450);
      }
    }, 300);
  });

  // --- Smooth scroll polyfill for anchors (native in modern browsers, but ensure offset for sticky header) ---
  function offsetScrollTo(el){
    const top = el.getBoundingClientRect().top + window.pageYOffset;
    const headerOffset = 72; // safe offset for sticky header
    window.scrollTo({
      top: Math.max(0, top - headerOffset),
      behavior: 'smooth'
    });
  }

  // Attach behavior to internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href === "#" || href === "#!") return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        offsetScrollTo(target);
        // close mobile nav if open
        if(primaryNav && primaryNav.getAttribute('data-visible') === 'true'){
          toggleMobileNav(false);
        }
      }
    });
  });

  // --- Back to top and scroll-based UI tweaks ---
  window.addEventListener('scroll', () => {
    if(window.scrollY > 480) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  });
  backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // --- Download CV (creates a formatted .txt CV and triggers download) ---
  function createCvText(){
    // Basic CV content — ready to be replaced with a real file if available
    const lines = [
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
    ];
    return lines.join('\n');
  }

  function downloadFile(filename, content){
    const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=> URL.revokeObjectURL(url), 1000);
  }

  if(downloadCvBtn){
    downloadCvBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      const text = createCvText();
      downloadFile('Muhammad_Fahri_Husaini_CV.txt', text);
    });
  }

  // --- Contact form handling (no backend) ---
  if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const form = e.target;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        alert('Mohon lengkapi semua kolom sebelum mengirim.');
        return;
      }

      // Compose mailto as fallback to send via email client
      const subject = encodeURIComponent('Pesan dari portofolio — ' + name);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;

      // Visual feedback
      const submitBtn = form.querySelector('button[type="submit"]');
      if(submitBtn){
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim...';
        setTimeout(()=>{ submitBtn.disabled=false; submitBtn.textContent='Kirim Pesan'; }, 1500);
      }
    });
  }

  // Mailto button (compose full email)
  if(mailtoBtn){
    mailtoBtn.addEventListener('click', ()=>{
      const form = contactForm;
      const name = form.name.value.trim() || '';
      const email = form.email.value.trim() || '';
      const message = form.message.value.trim() || '';
      const subject = encodeURIComponent('Pesan dari portofolio — ' + name);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:youremail@example.com?subject=${subject}&body=${body}`;
    });
  }

  // WhatsApp link: keep placeholder but allow dynamic quick message
  if(whatsappLink){
    whatsappLink.addEventListener('click', (e)=>{
      // If a number was provided in href, it will open; otherwise open wa.me base
      // We attach a prefilled message for convenience
      const message = encodeURIComponent('Halo, saya melihat portofolio Anda dan tertarik untuk berkolaborasi.');
      const base = whatsappLink.getAttribute('href') || 'https://wa.me/';
      const url = base.endsWith('/') ? base : (base + '/');
      // If no specific number, open general wa.me/ with message param (not all clients accept text param for wa.me)
      const full = url.includes('wa.me') ? `${url}?text=${message}` : `${url}?text=${message}`;
      whatsappLink.setAttribute('href', full);
    });
  }

  // --- Mobile nav toggle ---
  function toggleMobileNav(force){
    const visible = typeof force === 'boolean' ? force : (primaryNav.getAttribute('data-visible') !== 'true');
    primaryNav.setAttribute('data-visible', visible ? 'true' : 'false');
    primaryNav.style.display = visible ? 'flex' : '';
    navToggle.setAttribute('aria-expanded', visible ? 'true' : 'false');
  }
  if(navToggle){
    navToggle.addEventListener('click', ()=> toggleMobileNav());
  }

  // Close mobile nav when resizing to larger screens
  window.addEventListener('resize', ()=>{
    if(window.innerWidth > 880){
      toggleMobileNav(false);
    }
  });

  // --- Accessibility: keyboard to close mobile nav with Escape ---
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && primaryNav && primaryNav.getAttribute('data-visible') === 'true'){
      toggleMobileNav(false);
    }
  });

  // Small enhancement: animate skill bars when in viewport
  const skillBars = document.querySelectorAll('.skill-bar span');
  function revealSkills(){
    skillBars.forEach(s=>{
      const p = s.getBoundingClientRect().top;
      if(p < window.innerHeight - 80){
        s.style.width = s.style.width || s.getAttribute('style').replace('width:','').trim();
      }
    });
  }
  window.addEventListener('scroll', revealSkills);
  window.addEventListener('load', revealSkills);
  revealSkills();

})();