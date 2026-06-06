(function () {
  'use strict';

  const LOGO = 'https://menamdc.com/wp-content/uploads/2025/02/Logo-MENAN-DC-2024-300x67.png';
  const CUSTOMER_LOGOS = [
    ['Com7', 'https://menamdc.com/wp-content/uploads/2025/02/Com7-300x116.jpg'],
    ['Koito', 'https://menamdc.com/wp-content/uploads/2025/02/Koito-300x116.jpg'],
    ['Synnex', 'https://menamdc.com/wp-content/uploads/2025/02/Synnex-300x116.jpg'],
    ['PK', 'https://menamdc.com/wp-content/uploads/2025/02/PK-300x116.jpg'],
    ['KM', 'https://menamdc.com/wp-content/uploads/2025/03/KM-300x116.jpg'],
    ['VVL', 'https://menamdc.com/wp-content/uploads/2025/03/VVL-300x116.jpg'],
    ['Universal', 'https://menamdc.com/wp-content/uploads/2025/03/Universal-300x116.jpg'],
    ['Logizall', 'https://menamdc.com/wp-content/uploads/2025/03/Logizall-300x116.jpg']
  ];

  const VIDEOS = [
    { id: 't1zzUqx5R7g', titleKey: 'video.menam' },
    { id: 'G_PgEdRRbEA', titleKey: 'video.sorter' },
    { id: '8TOn2PVuto4', titleKey: 'video.asrs' },
    { id: 'tuuexfY98Bg', titleKey: 'video.fulfillment' }
  ];

  function t(key) {
    const lang = window.MENAM_I18N ? window.MENAM_I18N.getLang() : 'th';
    const dict = window.MENAM_I18N ? window.MENAM_I18N.translations[lang] : {};
    return dict[key] || key;
  }

  function currentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path.replace('.html', '') || 'index';
  }

  function navLink(href, labelKey, page) {
    const active = currentPage() === page ? ' active' : '';
    return `<a href="${href}" class="${active}" data-i18n="${labelKey}">${t(labelKey)}</a>`;
  }

  function renderHeader() {
    const el = document.getElementById('site-header');
    if (!el) return;

    el.innerHTML = `
      <header class="site-header" id="header">
        <div class="container header-inner">
          <a href="index.html" class="logo">
            <img src="${LOGO}" alt="MENAM DC" width="300" height="67">
          </a>
          <nav class="nav-desktop" aria-label="Main navigation">
            ${navLink('index.html', 'nav.home', 'index')}
            ${navLink('about-us.html', 'nav.about', 'about-us')}
            ${navLink('our-services.html', 'nav.services', 'our-services')}
            ${navLink('contact-us.html', 'nav.contact', 'contact-us')}
            <div class="nav-item has-dropdown">
              <a href="knowledge-center.html" class="${currentPage() === 'knowledge-center' || ['fulfillment-what','asrs','fulfillment-warehouse','fifo-fefo-lifo'].includes(currentPage()) ? 'active' : ''}" data-i18n="nav.knowledge">${t('nav.knowledge')}</a>
              <div class="nav-dropdown">
                <a href="fulfillment-what.html" data-i18n="nav.kc.fulfillment">${t('nav.kc.fulfillment')}</a>
                <a href="asrs.html" data-i18n="nav.kc.asrs">${t('nav.kc.asrs')}</a>
                <a href="fulfillment-warehouse.html" data-i18n="nav.kc.industries">${t('nav.kc.industries')}</a>
                <a href="fifo-fefo-lifo.html" data-i18n="nav.kc.fifo">${t('nav.kc.fifo')}</a>
              </div>
            </div>
          </nav>
          <div class="header-actions">
            <div class="lang-toggle" role="group" aria-label="Language">
              <button type="button" data-lang="th" class="lang-btn">TH</button>
              <button type="button" data-lang="en" class="lang-btn">EN</button>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-modal="quote" data-i18n="btn.quote">${t('btn.quote')}</button>
            <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        <nav class="mobile-nav" id="mobile-nav" aria-hidden="true">
          <a href="index.html" data-i18n="nav.home">${t('nav.home')}</a>
          <a href="about-us.html" data-i18n="nav.about">${t('nav.about')}</a>
          <a href="our-services.html" data-i18n="nav.services">${t('nav.services')}</a>
          <a href="contact-us.html" data-i18n="nav.contact">${t('nav.contact')}</a>
          <a href="knowledge-center.html" data-i18n="nav.knowledge">${t('nav.knowledge')}</a>
          <div class="sub">
            <a href="fulfillment-what.html" data-i18n="nav.kc.fulfillment">${t('nav.kc.fulfillment')}</a>
            <a href="asrs.html" data-i18n="nav.kc.asrs">${t('nav.kc.asrs')}</a>
            <a href="fulfillment-warehouse.html" data-i18n="nav.kc.industries">${t('nav.kc.industries')}</a>
            <a href="fifo-fefo-lifo.html" data-i18n="nav.kc.fifo">${t('nav.kc.fifo')}</a>
          </div>
          <button type="button" class="btn btn-primary" style="margin-top:1rem;width:100%" data-modal="quote" data-i18n="btn.quote">${t('btn.quote')}</button>
        </nav>
      </header>`;
  }

  function renderFooter() {
    const el = document.getElementById('site-footer');
    if (!el) return;

    el.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <img src="${LOGO}" alt="MENAM DC">
              <p data-i18n="footer.tagline">${t('footer.tagline')}</p>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer.company">${t('footer.company')}</h4>
              <a href="about-us.html" data-i18n="nav.about">${t('nav.about')}</a>
              <a href="our-services.html" data-i18n="nav.services">${t('nav.services')}</a>
              <a href="contact-us.html" data-i18n="nav.contact">${t('nav.contact')}</a>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer.knowledge">${t('footer.knowledge')}</h4>
              <a href="fulfillment-what.html" data-i18n="nav.kc.fulfillment">${t('nav.kc.fulfillment')}</a>
              <a href="asrs.html" data-i18n="nav.kc.asrs">${t('nav.kc.asrs')}</a>
              <a href="fulfillment-warehouse.html" data-i18n="nav.kc.industries">${t('nav.kc.industries')}</a>
              <a href="fifo-fefo-lifo.html" data-i18n="nav.kc.fifo">${t('nav.kc.fifo')}</a>
            </div>
            <div class="footer-col">
              <h4 data-i18n="footer.contact">${t('footer.contact')}</h4>
              <a href="tel:+66898102698">089-810-2698</a>
              <a href="mailto:Sales@menam.co.th">Sales@menam.co.th</a>
              <a href="https://lin.ee/2jEdpuT" target="_blank" rel="noopener">Line Official</a>
              <a href="privacy-policy.html" data-i18n="footer.privacy">${t('footer.privacy')}</a>
            </div>
          </div>
          <div class="footer-bottom">
            <span data-i18n="footer.rights">${t('footer.rights')}</span>
            <span>MENAM Distribution Center</span>
          </div>
        </div>
      </footer>`;
  }

  function renderModals() {
    if (document.getElementById('modals-root')) return;
    const root = document.createElement('div');
    root.id = 'modals-root';
    root.innerHTML = `
      <div class="modal-overlay" id="modal-quote" role="dialog" aria-modal="true">
        <div class="modal" style="position:relative">
          <button class="modal-close" data-close aria-label="Close">&times;</button>
          <h3 data-i18n="modal.quote.title">${t('modal.quote.title')}</h3>
          <p data-i18n="modal.quote.desc">${t('modal.quote.desc')}</p>
          <form id="quote-form">
            <div class="form-group"><input type="text" name="name" required placeholder="${t('form.name')}" data-i18n-placeholder="form.name"></div>
            <div class="form-row">
              <div class="form-group"><input type="email" name="email" required placeholder="${t('form.email')}" data-i18n-placeholder="form.email"></div>
              <div class="form-group"><input type="tel" name="phone" required placeholder="${t('form.phone')}" data-i18n-placeholder="form.phone"></div>
            </div>
            <div class="form-row">
              <div class="form-group"><input type="text" name="product" required placeholder="${t('form.product')}" data-i18n-placeholder="form.product"></div>
              <div class="form-group"><input type="text" name="quantity" required placeholder="${t('form.quantity')}" data-i18n-placeholder="form.quantity"></div>
            </div>
            <div class="form-group"><input type="text" name="message" required placeholder="${t('form.message')}" data-i18n-placeholder="form.message"></div>
            <div class="form-group">
              <select name="callback">
                <option value="phone" data-i18n="form.callback.phone">${t('form.callback.phone')}</option>
                <option value="email" data-i18n="form.callback.email">${t('form.callback.email')}</option>
              </select>
            </div>
            <div class="form-group">
              <select name="source">
                <option value="" data-i18n="form.source">${t('form.source')}</option>
                <option>Google Search</option>
                <option>Facebook / Social Media</option>
                <option data-i18n="form.source.friend">${t('form.source.friend')}</option>
                <option data-i18n="form.source.exhibition">${t('form.source.exhibition')}</option>
                <option data-i18n="form.source.partner">${t('form.source.partner')}</option>
                <option data-i18n="form.source.client">${t('form.source.client')}</option>
                <option data-i18n="form.source.returning">${t('form.source.returning')}</option>
                <option data-i18n="form.source.other">${t('form.source.other')}</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%" data-i18n="form.submit">${t('form.submit')}</button>
          </form>
        </div>
      </div>
      <div class="modal-overlay" id="modal-brochure" role="dialog" aria-modal="true">
        <div class="modal" style="position:relative">
          <button class="modal-close" data-close aria-label="Close">&times;</button>
          <h3 data-i18n="modal.brochure.title">${t('modal.brochure.title')}</h3>
          <p data-i18n="modal.brochure.desc">${t('modal.brochure.desc')}</p>
          <form id="brochure-form">
            <div class="form-group"><input type="email" name="email" required placeholder="${t('form.email')}" data-i18n-placeholder="form.email"></div>
            <button type="submit" class="btn btn-primary" style="width:100%" data-i18n="modal.brochure.btn">${t('modal.brochure.btn')}</button>
          </form>
        </div>
      </div>
      <div class="cookie-banner" id="cookie-banner">
        <div class="cookie-inner">
          <p data-i18n="cookie.text">${t('cookie.text')} <a href="privacy-policy.html" data-i18n="footer.privacy">${t('footer.privacy')}</a></p>
          <button type="button" class="btn btn-primary btn-sm" id="cookie-accept" data-i18n="cookie.accept">${t('cookie.accept')}</button>
        </div>
      </div>`;
    document.body.appendChild(root);
  }

  function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('mobile-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      nav.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('menu-open', open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  function initStickyHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  function initModals() {
    document.addEventListener('click', function (e) {
      const trigger = e.target.closest('[data-modal]');
      if (trigger) {
        e.preventDefault();
        const id = 'modal-' + trigger.getAttribute('data-modal');
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('open');
      }
      if (e.target.matches('[data-close]') || e.target.classList.contains('modal-overlay')) {
        if (e.target.classList.contains('modal-overlay') && e.target !== e.currentTarget) return;
        const overlay = e.target.closest('.modal-overlay') || e.target;
        if (overlay && overlay.classList.contains('modal-overlay')) overlay.classList.remove('open');
      }
    });

    document.querySelectorAll('#quote-form, #brochure-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        alert(t('form.thanks'));
        form.closest('.modal-overlay').classList.remove('open');
        form.reset();
      });
    });
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const animate = function (el) {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 2000;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  function initLogoCarousel() {
    const track = document.getElementById('logo-track');
    if (!track) return;
    const items = CUSTOMER_LOGOS.map(function (l) {
      return `<img src="${l[1]}" alt="${l[0]}" loading="lazy">`;
    }).join('');
    track.innerHTML = items + items;
  }

  function initFaq() {
    document.querySelectorAll('.faq-question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(function (i) { i.classList.remove('open'); });
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  function initVideos() {
    const main = document.getElementById('video-main');
    const tabs = document.querySelectorAll('.video-tab');
    if (!main || !tabs.length) return;

    function loadVideo(id) {
      main.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?rel=0" title="MENAM DC Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        loadVideo(tab.getAttribute('data-video'));
      });
      if (i === 0) {
        tab.classList.add('active');
        loadVideo(tab.getAttribute('data-video'));
      }
    });
  }

  function renderVideoTabs() {
    const list = document.getElementById('video-playlist');
    if (!list) return;
    list.innerHTML = VIDEOS.map(function (v, i) {
      return `<button type="button" class="video-tab${i === 0 ? ' active' : ''}" data-video="${v.id}" data-i18n="${v.titleKey}">${t(v.titleKey)}</button>`;
    }).join('');
  }

  function initCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    const accept = document.getElementById('cookie-accept');
    if (!banner) return;
    if (!localStorage.getItem('menamdc_cookie')) {
      setTimeout(function () { banner.classList.add('show'); }, 1200);
    }
    if (accept) {
      accept.addEventListener('click', function () {
        localStorage.setItem('menamdc_cookie', '1');
        banner.classList.remove('show');
      });
    }
  }

  function initFadeUp() {
    const els = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { observer.observe(el); });
  }

  function bindLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.MENAM_I18N) window.MENAM_I18N.setLang(btn.getAttribute('data-lang'));
      });
    });
  }

  window.MENAM_APP = {
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    renderModals: renderModals,
    renderVideoTabs: renderVideoTabs,
    init: function () {
      renderHeader();
      renderFooter();
      renderModals();
      renderVideoTabs();
      if (window.MENAM_I18N) window.MENAM_I18N.apply();
      bindLangButtons();
      initMobileMenu();
      initStickyHeader();
      initModals();
      initCounters();
      initLogoCarousel();
      initFaq();
      initVideos();
      initCookieBanner();
      initFadeUp();
    },
    refresh: function () {
      renderHeader();
      renderFooter();
      renderVideoTabs();
      if (window.MENAM_I18N) window.MENAM_I18N.apply();
      bindLangButtons();
      initMobileMenu();
      initVideos();
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (window.MENAM_I18N) window.MENAM_I18N.init();
    window.MENAM_APP.init();
  });
})();
