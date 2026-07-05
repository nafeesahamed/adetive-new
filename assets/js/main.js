/* ADETIVE — shared interaction layer (GSAP + vanilla) */
document.addEventListener('DOMContentLoaded', () => {

  /* ---- Nav scroll state + mobile toggle ---- */
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  window.addEventListener('scroll', () => {
    nav && nav.classList.toggle('is-scrolled', window.scrollY > 20);
  });
  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* ---- Duplicate marquee content for seamless loop ---- */
  document.querySelectorAll('.marquee').forEach(m => { m.innerHTML += m.innerHTML; });

  /* ---- GSAP scroll reveals ---- */
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.reveal').forEach((el, i) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        delay: (i % 4) * 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    // stat counters
    gsap.utils.toArray('.stat .num').forEach(el => {
      const raw = el.textContent.trim();
      const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
      const suffix = raw.replace(/[0-9.]/g, '');
      if (isNaN(num)) return;
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(obj, {
          val: num, duration: 1.6, ease: 'power2.out',
          onUpdate: () => el.textContent = (Number.isInteger(num) ? Math.round(obj.val) : obj.val.toFixed(1)) + suffix
        })
      });
    });

    // pipeline fill + step activation (used on homepage "how it works")
    const track = document.querySelector('.pipeline-track');
    if (track) {
      const fill = track.querySelector('.fill');
      const steps = document.querySelectorAll('.pstep');
      ScrollTrigger.create({
        trigger: document.querySelector('.pipeline'),
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: true,
        onUpdate: self => {
          const p = self.progress * 100;
          fill.style.width = p + '%';
          steps.forEach((s, i) => {
            const threshold = (i / steps.length) * 100;
            s.classList.toggle('is-active', p >= threshold);
          });
        }
      });
    }

    // gentle parallax on hero copy vs stage
    if (document.querySelector('.hero-stage')) {
      gsap.to('.hero-stage', { y: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const answer = item.querySelector('.faq-a');
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => { o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; });
      if (!isOpen) { item.classList.add('open'); answer.style.maxHeight = answer.scrollHeight + 'px'; }
    });
  });

  /* ---- Video card placeholder click ---- */
  document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.dataset.video;
      if (!src) return;
      const iframe = document.createElement('iframe');
      iframe.src = src + (src.includes('?') ? '&' : '?') + 'autoplay=1';
      iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
      iframe.setAttribute('allowfullscreen', '');
      iframe.style.width = '100%'; iframe.style.height = '100%'; iframe.style.border = '0'; iframe.style.position='absolute'; iframe.style.inset='0';
      card.innerHTML = ''; card.style.cursor = 'default';
      card.appendChild(iframe);
    });
  });
});
