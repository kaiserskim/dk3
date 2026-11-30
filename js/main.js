/* DK3 Cattle Co. — site behaviors */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var navToggle = header.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var ddToggle = header.querySelector('.dropdown-toggle');
  var ddItem = ddToggle && ddToggle.closest('.has-dropdown');
  var desktop = window.matchMedia('(min-width: 1024px)');
  var canHover = window.matchMedia('(hover: hover)');

  /* ---------- Header: clear over the hero, frosted after scrolling ---------- */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- "What We Offer" dropdown ---------- */
  var closeTimer;
  function setDropdown(open) {
    if (!ddToggle) return;
    clearTimeout(closeTimer);
    ddToggle.setAttribute('aria-expanded', String(open));
  }
  if (ddToggle) {
    ddToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setDropdown(ddToggle.getAttribute('aria-expanded') !== 'true');
    });
    ddItem.addEventListener('mouseenter', function () {
      if (desktop.matches && canHover.matches) setDropdown(true);
    });
    ddItem.addEventListener('mouseleave', function () {
      if (!desktop.matches || !canHover.matches) return;
      closeTimer = setTimeout(function () { setDropdown(false); }, 160);
    });
    document.addEventListener('click', function (e) {
      if (desktop.matches && !ddItem.contains(e.target)) setDropdown(false);
    });
    ddItem.addEventListener('focusout', function (e) {
      if (desktop.matches && !ddItem.contains(e.relatedTarget)) setDropdown(false);
    });
  }

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('nav-locked', open);
    if (!open) setDropdown(false);
  }
  navToggle.addEventListener('click', function () {
    setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      setMenu(false);
      setDropdown(false);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (ddToggle && ddToggle.getAttribute('aria-expanded') === 'true') {
      setDropdown(false);
      ddToggle.focus();
    } else if (header.classList.contains('nav-open')) {
      setMenu(false);
      navToggle.focus();
    }
  });
  desktop.addEventListener('change', function (mq) {
    if (mq.matches) setMenu(false);
    setDropdown(false);
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Phone quick-action bar: show after the hero, hide near the form ---------- */
  var actionBar = document.getElementById('action-bar');
  var hero = document.getElementById('top');
  var contact = document.getElementById('contact');
  if (actionBar && 'IntersectionObserver' in window) {
    var heroVisible = true, contactVisible = false;
    var update = function () { actionBar.classList.toggle('is-visible', !heroVisible && !contactVisible); };
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }, { threshold: 0.05 }).observe(hero);
    new IntersectionObserver(function (e) { contactVisible = e[0].isIntersecting; update(); }, { threshold: 0.05 }).observe(contact);
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var serviceSelect = form.querySelector('#f-service');
  var phone = form.querySelector('#f-phone');
  var email = form.querySelector('#f-email');
  var hint = document.getElementById('contact-hint');
  var status = document.getElementById('form-status');
  var submitBtn = form.querySelector('button[type="submit"]');

  // Links like "Reserve Beef" and "Ask About Hay" pre-select a service in the form.
  document.querySelectorAll('a[data-service]').forEach(function (link) {
    link.addEventListener('click', function () {
      var wanted = link.getAttribute('data-service');
      Array.prototype.forEach.call(serviceSelect.options, function (opt) {
        if (opt.text === wanted) serviceSelect.value = opt.value || opt.text;
      });
    });
  });

  function setStatus(message, kind) {
    status.textContent = message;
    status.classList.remove('is-success', 'is-error');
    if (kind) status.classList.add('is-' + kind);
  }

  function markInvalid(field, invalid) {
    if (invalid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function validate() {
    var firstBad = null;

    ['#f-name', '#f-message'].forEach(function (sel) {
      var el = form.querySelector(sel);
      var bad = !el.value.trim();
      markInvalid(el, bad);
      if (bad && !firstBad) firstBad = el;
    });

    var emailBad = email.value.trim() !== '' && !email.checkValidity();
    markInvalid(email, emailBad);
    if (emailBad && !firstBad) firstBad = email;

    var noContact = !phone.value.trim() && !email.value.trim();
    hint.classList.toggle('is-error', noContact);
    markInvalid(phone, noContact);
    if (noContact && !firstBad) firstBad = phone;

    if (firstBad) {
      setStatus(noContact && firstBad === phone
        ? 'Please add a phone number or email so we can reach you.'
        : 'Please fill in the highlighted fields.', 'error');
      firstBad.focus();
      return false;
    }
    return true;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;
    setStatus('Sending…');

    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(function () {
        form.reset();
        hint.classList.remove('is-error');
        setStatus('Thanks! Your request was sent. We’ll be in touch soon.', 'success');
      })
      .catch(function () {
        setStatus('Sorry, something went wrong sending your request. Please try again, or call us at (785) 221-8778.', 'error');
      })
      .then(function () {
        submitBtn.disabled = false;
      });
  });

  // Clear error styling as people type.
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) {
      markInvalid(e.target, false);
      if (e.target === phone || e.target === email) {
        markInvalid(phone, false);
        hint.classList.remove('is-error');
      }
    }
  });
})();
