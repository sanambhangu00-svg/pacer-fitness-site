// ===== Mobile nav toggle =====
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
      var expanded = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
  }

  // ===== Accordion (FAQ) =====
  document.querySelectorAll('.accordion-item').forEach(function (item) {
    var trigger = item.querySelector('.accordion-trigger');
    var panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;
    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // close siblings in the same group
      var group = item.closest('.accordion-group');
      if (group) {
        group.querySelectorAll('.accordion-item.open').forEach(function (sib) {
          if (sib !== item) {
            sib.classList.remove('open');
            sib.querySelector('.accordion-panel').style.maxHeight = null;
            sib.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
          }
        });
      }
      if (isOpen) {
        item.classList.remove('open');
        panel.style.maxHeight = null;
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ===== FAQ category filter =====
  var catBtns = document.querySelectorAll('.faq-cat-btn');
  if (catBtns.length) {
    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.getAttribute('data-cat');
        document.querySelectorAll('.accordion-group .accordion-item').forEach(function (item) {
          var show = cat === 'all' || item.getAttribute('data-cat') === cat;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // ===== Animated live readout numbers (hero signature element) =====
  var hrEl = document.querySelector('[data-readout="hr"]');
  var paceEl = document.querySelector('[data-readout="pace"]');
  var calEl = document.querySelector('[data-readout="cal"]');
  if (hrEl || paceEl || calEl) {
    var hr = 128, cal = 340;
    setInterval(function () {
      hr = 124 + Math.round(Math.random() * 12);
      cal += Math.round(Math.random() * 3);
      if (hrEl) hrEl.textContent = hr;
      if (calEl) calEl.textContent = cal;
      if (paceEl) {
        var sec = 30 + Math.round(Math.random() * 20);
        paceEl.textContent = "6:" + (sec < 10 ? "0" + sec : sec);
      }
    }, 1800);
  }

  // ===== Contact form (front-end only) =====
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var success = document.getElementById('contact-success');
      if (success) {
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }

  // ===== Newsletter form (front-end only) =====
  var newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(function (nf) {
    nf.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = nf.querySelector('input');
      var btn = nf.querySelector('button');
      if (btn) {
        var original = btn.textContent;
        btn.textContent = "Subscribed ✓";
        setTimeout(function () { btn.textContent = original; }, 2400);
      }
      if (input) input.value = '';
    });
  });
});
