/* DK3 Cattle Co. — small site behaviors */
(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
  var header = document.getElementById('site-header');
  var toggle = header && header.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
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

  // Links like "Ask About Hay" pre-select a service in the form.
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

    // Until a real email is set in the form's action URL, don't send anything.
    if (/example\.com/i.test(form.action)) {
      setStatus('This form isn’t connected to an email address yet. Please reach out using the contact details on this page.', 'error');
      return;
    }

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
        setStatus('Sorry, something went wrong sending your request. Please try again, or contact us directly.', 'error');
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
