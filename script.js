// script.js - dark mode toggle + scroll reveal + form demo

(function() {
  // ---------- DARK MODE ----------
  const toggleBtn = document.getElementById('darkmode-toggle');
  const body = document.body;

  // check localStorage
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
  }

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });

  // ---------- SCROLL REVEAL (Intersection Observer) ----------
  const revealElements = document.querySelectorAll('.js-reveal');

  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // optional: unobserve after reveal to reduce load
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -20px 0px' }); // subtle offset

    revealElements.forEach(el => observer.observe(el));
  }

  // ---------- CONTACT FORM (demo) ----------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // simple demo feedback
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message').value.trim();

      if (name && email && msg) {
        alert(`✨ Thanks for reaching out, ${name}. (Demo — your message was not actually sent.)`);
        contactForm.reset();
      } else {
        alert('Please fill all fields.');
      }
    });
  }

  // ---------- SMOOTH SCROLL (internal links, if any) ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();