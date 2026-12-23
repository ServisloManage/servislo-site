/* ============================================================
   SERVISLO — EDIT YOUR CONTACT DETAILS HERE (one place only)
   ============================================================ */
const CONTACT = {
  email: 'hello@servislo.ae',
  instagram: 'servislo.ae',
  tiktok: 'servislo.ae',
  whatsapp: '971522855118',
};

(function () {
  const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

  document.querySelectorAll('[data-email]').forEach((a) => { a.href = 'mailto:' + CONTACT.email; a.textContent = CONTACT.email; });
  document.querySelectorAll('[data-instagram]').forEach((a) => { a.href = 'https://instagram.com/' + CONTACT.instagram; a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-tiktok]').forEach((a) => { a.href = 'https://www.tiktok.com/@' + CONTACT.tiktok; a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Sticky header border once scrolled
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Interactive flip demo
  const card = document.querySelector('.demo-card');
  if (card) {
    const btn = card.querySelector('[data-flip]');
    const status = card.querySelector('.demo-status');
    const setState = (on) => {
      card.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
      status.textContent = on ? card.dataset.onText : card.dataset.offText;
      btn.textContent = on ? card.dataset.onBtn : card.dataset.offBtn;
    };
    btn.addEventListener('click', () => setState(!card.classList.contains('on')));
    card.querySelector('.demo-stage').addEventListener('click', () => btn.click());
    setState(false);
  }

  // Demo request form: send the details to Servislo on WhatsApp (no server needed)
  document.querySelectorAll('.demo-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      if (d.get('website')) return; // spam trap
      const lines = lang === 'ar'
        ? ['طلب عرض مباشر - سرفسلو', 'الاسم: ' + d.get('name'), 'المطعم: ' + d.get('venue'), 'الهاتف: ' + d.get('phone'), 'البريد: ' + (d.get('email') || '-'), 'الإمارة: ' + d.get('emirate')]
        : ['Servislo live demonstration request', 'Name: ' + d.get('name'), 'Venue: ' + d.get('venue'), 'Phone: ' + d.get('phone'), 'Email: ' + (d.get('email') || '-'), 'Emirate: ' + d.get('emirate')];
      window.open('https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });

  // Reveal sections on scroll
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add('in'));
  }
})();
