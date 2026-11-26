// ==========================================================================
// BEM FIK UBL — shared interactions
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Navbar scroll state + mobile toggle ---- */
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.burger');

  function onScroll(){
    if (window.scrollY > 12) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (burger) {
    burger.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    document.querySelectorAll('.mobile-panel a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Lightbox for struktur image ---- */
  var lightboxTrigger = document.querySelector('[data-lightbox]');
  var lightbox = document.querySelector('.lightbox');
  if (lightboxTrigger && lightbox) {
    var lightboxImg = lightbox.querySelector('img');
    lightboxTrigger.addEventListener('click', function () {
      lightboxImg.src = lightboxTrigger.getAttribute('data-lightbox');
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    lightbox.addEventListener('click', function () {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  /* ---- Contact form -> mailto ---- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var subject = document.getElementById('cf-subject').value.trim() || 'Pesan dari Website BEM FIK';
      var message = document.getElementById('cf-message').value.trim();

      var body = 'Nama: ' + name + '%0D%0AEmail: ' + email + '%0D%0A%0D%0A' + encodeURIComponent(message);
      var mailto = 'mailto:bemfikubl708@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + body;
      window.location.href = mailto;
    });
  }
});
