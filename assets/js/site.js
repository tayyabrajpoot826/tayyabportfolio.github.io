(function () {
  'use strict';

  function all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* Preloader: fade the letters, wipe the panels to the right, then fade out. */
  window.addEventListener('load', function () {
    var preloader = document.getElementById('preloader');
    if (!preloader) return;

    var text = preloader.querySelector('.animation-preloader');
    text.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-in-out', fill: 'forwards' });

    all('.preloader-layer .overly', preloader).forEach(function (panel) {
      panel.style.transform = 'translate3d(0, 0, 0)';
      panel.animate([{ left: getComputedStyle(panel).left }, { left: '100%' }], { duration: 650, fill: 'forwards' });
    });

    setTimeout(function () {
      var fade = preloader.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-in-out', fill: 'forwards' });
      fade.onfinish = function () { preloader.style.display = 'none'; };
    }, 650);
  });

  /* Entrance animations, driven by the data-settings on each element. */
  function animateIn(el) {
    var settings = JSON.parse(el.dataset.settings || '{}');
    var name = settings._animation || settings.animation;
    var delay = settings._animation_delay || settings.animation_delay || 0;
    setTimeout(function () {
      el.classList.remove('elementor-invisible');
      if (name && name !== 'none') el.classList.add('animated', name);
    }, delay);
  }

  var entrances = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entrances.unobserve(entry.target);
      animateIn(entry.target);
    });
  });
  all('.elementor-invisible').forEach(function (el) { entrances.observe(el); });

  /* Sticky header */
  all('.noxfolio-sticky').forEach(function (header) {
    var height = header.clientHeight;
    var threshold = header.offsetTop + height;
    var gap = document.createElement('div');
    gap.className = 'noxfolio-sticky-gap';
    gap.style.height = height + 'px';
    header.after(gap);

    function update() {
      var stuck = window.scrollY >= threshold;
      header.classList.toggle('noxfolio-sticky-active', stuck);
      gap.classList.toggle('active-sticky-gap', stuck);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  });

  /* Slide-in panels: the mobile menu and the desktop side panel */
  function panel(root, toggle, wrapper, closers, openClass) {
    var target = root.querySelector(wrapper);
    root.querySelector(toggle).addEventListener('click', function () { target.classList.add(openClass); });
    closers.forEach(function (selector) {
      root.querySelector(selector).addEventListener('click', function () { target.classList.remove(openClass); });
    });
  }
  all('.noxfolio-nav-menu').forEach(function (nav) {
    panel(nav, '.navbar-toggler', '.slide-panel-wrapper', ['.slide-panel-close', '.slide-panel-overly'], 'show-panel');
  });
  all('.noxfolio-offcanvas').forEach(function (menu) {
    panel(menu, '.offcanvas-toggle', '.noxfolio-offcanvas-wrapper', ['.offcanvas-close', '.offcanvas-overly'], 'show-offcanvas');
  });

  /* Back to top */
  var backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    backToTop.classList.toggle('active', window.scrollY > window.innerHeight);
  }, { passive: true });
  backToTop.addEventListener('click', function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* "View all projects" toggles */
  all('.plw-show-btn').forEach(function (button) {
    var section = document.getElementById(button.id.replace(/_btn$/, ''));
    var extras = all('.plw-item.plw-hidden', section);
    var label = button.querySelector('.plw-btn-txt');

    button.addEventListener('click', function () {
      var expand = !button.classList.contains('expanded');
      extras.forEach(function (item, i) {
        item.style.animationDelay = i * 0.1 + 's';
        item.classList.toggle('plw-hidden', !expand);
        item.classList.toggle('plw-reveal', expand);
      });
      button.classList.toggle('expanded', expand);
      label.textContent = expand ? 'Show Less' : 'View All Projects ↓ ';
      if (!expand) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* Contact and email forms */
  function showMessage(form, ok) {
    var old = form.querySelector('.elementor-message');
    if (old) old.remove();
    var message = document.createElement('div');
    message.className = 'elementor-message ' + (ok ? 'elementor-message-success' : 'elementor-message-danger');
    message.setAttribute('role', 'alert');
    message.textContent = ok
      ? 'Your submission was successful.'
      : 'Your submission failed because of an error.';
    form.appendChild(message);
  }

  all('form.elementor-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      form.classList.add('elementor-form-waiting');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (response) {
        if (!response.ok) throw new Error('Form service returned ' + response.status);
        form.reset();
        showMessage(form, true);
      }).catch(function () {
        showMessage(form, false);
      }).then(function () {
        button.disabled = false;
        form.classList.remove('elementor-form-waiting');
      });
    });
  });
})();
