/**
 * DecodeX — Core Application
 * Theme, navigation, search, toasts, scroll, accessibility
 */

(function () {
  'use strict';

  // Path helper: works from root or /pages/
  function getPath(path) {
    const inPages = /\/pages\//.test(window.location.pathname);
    if (path.startsWith('http') || path.startsWith('#')) return path;
    if (inPages) {
      if (path.startsWith('pages/')) return path.replace(/^pages\//, '');
      if (path === 'index.html' || path === './') return '../index.html';
      return '../' + path;
    }
    return path;
  }

  // ---------- Theme: Light mode ----------
  function initTheme() {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.style.colorScheme = 'light';
  }
    function initNavDropdown() {
    const dropdown = document.querySelector('.nav-dropdown');
    if (!dropdown) return;
    const btn = dropdown.querySelector('.nav-dropdown__btn');

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dropdown.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  // ---------- Mobile Nav ----------
  function initMobileNav() {
    const toggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav-mobile');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  // ---------- Header scroll ----------
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Scroll progress ----------
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const maxScroll = Math.max(1, h.scrollHeight - h.clientHeight);
      const pct = Math.min(100, Math.max(0, (h.scrollTop / maxScroll) * 100));
      bar.style.width = pct + '%';
    }, { passive: true });
  }

  // ---------- Back to top ----------
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Toast ----------
  function showToast(message, type = 'info', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  window.showToast = showToast;

  // ---------- Global Search ----------
  function initSearch() {
    let overlay = document.getElementById('search-overlay');

    // Some lightweight pages intentionally omit the search markup.
    // Create it here so the shared header search works consistently everywhere.
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'search-overlay';
      overlay.className = 'search-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Site search');
      overlay.innerHTML = `
        <div class="search-modal">
          <div class="search-input-wrap">
            <input type="search" id="search-input" placeholder="Search phones, videos, pages…" autocomplete="off" aria-label="Search">
            <button type="button" id="search-close" class="btn btn--ghost btn--sm" aria-label="Close search">Close</button>
          </div>
          <div id="search-results" class="search-results" aria-live="polite"></div>
        </div>`;
      document.body.appendChild(overlay);
    }

    const input = overlay.querySelector('#search-input');
    const results = overlay.querySelector('#search-results');
    const openBtns = document.querySelectorAll('[data-search-open]');
    const closeBtn = overlay.querySelector('#search-close');
    if (!input || !results) return;

    let previouslyFocused = null;

    function openSearch() {
      previouslyFocused = document.activeElement;
      overlay.classList.add('open');
      input.value = '';
      results.innerHTML = '<div class="search-empty">Type to search phones, videos, reviews…</div>';
      document.body.style.overflow = 'hidden';
      input.focus();
    }

    function closeSearch() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') previouslyFocused.focus();
    }

    openBtns.forEach((btn) => btn.addEventListener('click', openSearch));
    if (closeBtn) closeBtn.addEventListener('click', closeSearch);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSearch();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeSearch();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openSearch();
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        results.innerHTML = '<div class="search-empty">Type at least 2 characters…</div>';
        return;
      }
      const items = [];
      if (window.PHONES_DATA) {
        window.PHONES_DATA.forEach((p) => {
          const hay = `${p.name} ${p.brand} ${p.chipset} ${p.tags?.join(' ') || ''}`.toLowerCase();
          if (hay.includes(q)) {
            items.push({
              type: 'Phone',
              title: p.name,
              subtitle: `${p.brand} · ${p.pricePKR ? "PKR " + p.pricePKR.toLocaleString() : "Price not verified"}`,
              href: getPath(`pages/reviews.html#${p.id}`)
            });
          }
        });
      }
      if (window.VIDEOS_DATA) {
        window.VIDEOS_DATA.forEach((v) => {
          if (v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q)) {
            items.push({
              type: 'Video',
              title: v.title,
              subtitle: v.category,
              href: v.url
            });
          }
        });
      }
      // Static pages
      const pages = [
        { type: 'Page', title: 'About DecodeX', subtitle: 'Brand & creator', href: getPath('pages/about.html') },
        { type: 'Page', title: 'Phone Reviews', subtitle: 'Phone reviews and specifications', href: getPath('pages/reviews.html') },
        { type: 'Page', title: 'Phone Finder', subtitle: 'Find your next phone', href: getPath('pages/finder.html') },
        { type: 'Page', title: 'Compare Phones', subtitle: 'Compare phone specifications', href: getPath('pages/compare.html') },
        { type: 'Page', title: 'Videos', subtitle: 'Watch DecodeX videos', href: getPath('pages/videos.html') },
        { type: 'Page', title: 'Achievements', subtitle: 'Creator milestones', href: getPath('pages/achievements.html') },
        { type: 'Page', title: 'Giveaways', subtitle: 'Community giveaways', href: getPath('pages/giveaways.html') },
        { type: 'Page', title: 'Contact', subtitle: 'Get in touch', href: getPath('pages/contact.html') },
        { type: 'Page', title: 'Gadgets', subtitle: 'Accessories and more', href: getPath('pages/gadgets.html') },
        { type: 'Page', title: 'Blog', subtitle: 'Tips and guides', href: getPath('pages/blog.html') },
        { type: 'Page', title: 'Privacy Policy', subtitle: 'Privacy and data use', href: getPath('pages/privacy.html') },
        { type: 'Page', title: 'Terms and Conditions', subtitle: 'Website terms', href: getPath('pages/terms.html') }
      ];
      pages.forEach((p) => {
        if (p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)) {
          items.push(p);
        }
      });

      if (items.length === 0) {
        results.innerHTML = '<div class="search-empty">No results found. Try a different term.</div>';
        return;
      }
      results.innerHTML = items.slice(0, 12).map((item) => `
        <a href="${item.href}" class="search-result-item" ${item.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>
          <span class="badge badge--neutral">${item.type}</span>
          <div>
            <div style="font-weight:600;color:var(--color-text-primary)">${item.title}</div>
            <div style="font-size:var(--fs-xs);color:var(--color-text-muted)">${item.subtitle}</div>
          </div>
        </a>
      `).join('');
    });
  }

  // ---------- Video carousel ----------
  function initVideoCarousel() {
    const track = document.getElementById('video-track');
    const prev = document.getElementById('video-prev');
    const next = document.getElementById('video-next');
    if (!track) return;

    function scrollByCard(dir) {
      const card = track.querySelector('.video-card');
      if (!card) return;
      const amount = card.offsetWidth + 16;
      track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    }

    if (prev) prev.addEventListener('click', () => scrollByCard(-1));
    if (next) next.addEventListener('click', () => scrollByCard(1));
  }

  // ---------- Render videos ----------
    function extractVideoId(v) {
    if (v.platform === 'youtube') {
      const m = v.url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{6,})/);
      return m ? m[1] : null;
    }
    if (v.platform === 'tiktok') {
      const m = v.url.match(/video\/(\d+)/);
      return m ? m[1] : null;
    }
    return null;
  }

  function renderVideos() {
    const track = document.getElementById('video-track');
    if (!track || !window.VIDEOS_DATA) return;
    track.innerHTML = window.VIDEOS_DATA.map((v) => {
      const vid = extractVideoId(v);
      const playAttrs = vid
        ? `data-platform="${v.platform}" data-video-id="${vid}"`
        : `data-external="${v.url}"`;
      return `
      <article class="video-card">
        <div class="video-card__thumb">
          <img src="${v.thumbnail}" alt="${v.title}" loading="lazy" width="260" height="460">
          <span class="video-card__platform">${v.platform}</span>
          <button class="video-card__play" ${playAttrs} aria-label="Watch ${v.title}">
            <span class="video-card__play-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
          </button>
        </div>
        <div class="video-card__body">
          <h3 class="video-card__title">${v.title}</h3>
          <p class="video-card__meta">${v.category} · ${v.date}</p>
        </div>
      </article>
    `;
    }).join('');
  }
    function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const frame = document.getElementById('video-modal-frame');
    if (!modal || !frame) return;

    function openModal(platform, id) {
      let src = '';
      if (platform === 'youtube') {
        src = `https://www.youtube.com/embed/${id}?autoplay=1`;
      } else if (platform === 'tiktok') {
        src = `https://www.tiktok.com/embed/v2/${id}`;
      }
      frame.innerHTML = `<iframe src="${src}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      frame.innerHTML = '';
      document.body.style.overflow = '';
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.video-card__play');
      if (!btn) return;
      const external = btn.getAttribute('data-external');
      if (external) {
        window.open(external, '_blank', 'noopener');
        return;
      }
      const platform = btn.getAttribute('data-platform');
      const id = btn.getAttribute('data-video-id');
      if (platform && id) openModal(platform, id);
    });

    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }
  // ---------- Render featured phones ----------
  function renderFeaturedPhones() {
    const grid = document.getElementById('featured-phones');
    if (!grid || !window.PHONES_DATA) return;
    const featured = window.PHONES_DATA.filter((p) => Number.isFinite(p.pricePKR)).slice(0, 4);
    grid.innerHTML = featured.map((p) => `
      <article class="phone-card">
        <div class="phone-card__img">
          <img src="${p.image}" alt="${p.name}" loading="lazy" width="200" height="200">
        </div>
        <div class="phone-card__body">
          <span class="phone-card__brand">${p.brand}</span>
          <h3 class="phone-card__name">${p.name}</h3>
          ${p.rating != null ? `<div class="phone-card__rating"><span class="stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5 - Math.floor(p.rating))}</span><span style="font-size:var(--fs-xs);color:var(--color-text-muted)">${p.rating} <a href="${p.ratingSource}" target="_blank" rel="noopener">user rating source</a></span></div>` : ''}
          <div class="phone-card__price">PKR ${p.pricePKR.toLocaleString()}</div>
          <p class="phone-card__price-note">${p.priceChecked ? "Checked " + p.priceChecked : "Price may vary"}</p>
          <div class="phone-card__specs">
            <span class="tag">${p.display.size}</span>
            <span class="tag">${p.ram}</span>
            <span class="tag">${p.battery}</span>
          </div>
          <div class="phone-card__actions">
            <a href="pages/reviews.html#${p.id}" class="btn btn--primary btn--sm">View Review</a>
            <button class="btn btn--ghost btn--sm" data-fav="${p.id}" aria-label="Save ${p.name}">♡</button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-fav]').forEach((btn) => {
      const id = btn.getAttribute('data-fav');
      let saved = [];
      try {
        const parsed = JSON.parse(localStorage.getItem('decodex-favs') || '[]');
        if (Array.isArray(parsed)) saved = parsed;
      } catch (_) {}
      const isSaved = saved.includes(id);
      btn.textContent = isSaved ? '♥' : '♡';
      btn.setAttribute('aria-pressed', String(isSaved));

      btn.addEventListener('click', () => {
        let favs = [];
        try {
          const parsed = JSON.parse(localStorage.getItem('decodex-favs') || '[]');
          if (Array.isArray(parsed)) favs = parsed;
        } catch (_) {}

        const nowSaved = !favs.includes(id);
        favs = nowSaved ? [...favs, id] : favs.filter((x) => x !== id);
        try {
          localStorage.setItem('decodex-favs', JSON.stringify(favs));
          btn.textContent = nowSaved ? '♥' : '♡';
          btn.setAttribute('aria-pressed', String(nowSaved));
          showToast(nowSaved ? 'Saved to favourites' : 'Removed from favourites');
        } catch (_) {
          showToast('Your browser could not save favourites.', 'error');
        }
      });
    });
  }

  // ---------- Phone Finder ----------
  function initPhoneFinder() {
    const form = document.getElementById('finder-form');
    const resultsEl = document.getElementById('finder-results');
    if (!form || !resultsEl || !Array.isArray(window.PHONES_DATA)) return;

    const chips = form.querySelectorAll('.criteria-chip');
    chips.forEach((chip) => {
      const input = chip.querySelector('input');
      if (!input) return;
      chip.classList.toggle('active', input.checked);
      input.addEventListener('change', () => chip.classList.toggle('active', input.checked));
    });

    const budgetSlider = form.querySelector('#budget-slider');
    const budgetDisplay = form.querySelector('#budget-display');
    const formatPrice = (price) => Number(price).toLocaleString('en-PK');
    if (budgetSlider && budgetDisplay) {
      const updateBudget = () => {
        budgetDisplay.textContent = 'Up to PKR ' + formatPrice(budgetSlider.value);
      };
      budgetSlider.addEventListener('input', updateBudget);
      updateBudget();
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const selected = Array.from(form.querySelectorAll('.criteria-chip input:checked'))
        .map((input) => input.closest('.criteria-chip')?.dataset.criteria)
        .filter(Boolean);
      const maxBudget = budgetSlider ? Number(budgetSlider.value) : 500000;
      const weights = {
        gaming: 25, camera: 25, battery: 20, performance: 25,
        display: 15, budget: 20, 'content-creation': 20, 'daily-use': 10
      };

      const pricedPhones = window.PHONES_DATA.filter((p) =>
        Number.isFinite(p.pricePKR) && p.pricePKR > 0 && p.pricePKR <= maxBudget
      );
      const scored = pricedPhones.map((p) => {
        const categories = Array.isArray(p.categories) ? p.categories : [];
        const matches = {
          gaming: categories.includes('gaming') || categories.includes('performance'),
          camera: categories.includes('camera'),
          battery: categories.includes('battery') || Number.parseInt(p.battery, 10) >= 5000,
          performance: categories.includes('performance') || categories.includes('flagship') || categories.includes('flagship-killer'),
          display: categories.includes('display') || /amoled|oled/i.test(p.display?.type || ''),
          budget: p.pricePKR < 80000,
          'content-creation': categories.includes('content-creation') || categories.includes('camera'),
          'daily-use': categories.includes('daily-use') || categories.includes('value')
        };
        const labels = {
          gaming: 'Gaming / performance focused', camera: 'Camera-focused option',
          battery: 'Large battery', performance: 'Strong chipset category',
          display: 'OLED / display-focused option', budget: 'Budget-friendly',
          'content-creation': 'Suitable for content creation', 'daily-use': 'Everyday-use option'
        };
        let earned = 0;
        const reasons = [];
        selected.forEach((criterion) => {
          if (matches[criterion]) {
            earned += weights[criterion] || 0;
            reasons.push(labels[criterion] || criterion);
          }
        });
        const possible = selected.reduce((sum, criterion) => sum + (weights[criterion] || 0), 0);
        const score = selected.length ? Math.round((earned / (possible || 1)) * 100) : 50;
        if (!selected.length) reasons.push('Within your selected budget');
        return { phone: p, score, reasons };
      }).filter((item) => !selected.length || item.score > 0)
        .sort((a, b) => b.score - a.score || a.phone.pricePKR - b.phone.pricePKR)
        .slice(0, 6);

      const unknownPrice = window.PHONES_DATA.filter((p) =>
        (!Number.isFinite(p.pricePKR) || p.pricePKR <= 0) &&
        (!selected.length || selected.some((criterion) => {
          const cats = Array.isArray(p.categories) ? p.categories : [];
          return criterion === 'gaming' ? cats.includes('gaming') || cats.includes('performance')
            : criterion === 'camera' ? cats.includes('camera')
            : criterion === 'battery' ? cats.includes('battery') || Number.parseInt(p.battery, 10) >= 5000
            : criterion === 'performance' ? cats.includes('performance') || cats.includes('flagship') || cats.includes('flagship-killer')
            : criterion === 'display' ? cats.includes('display') || /amoled|oled/i.test(p.display?.type || '')
            : criterion === 'content-creation' ? cats.includes('content-creation') || cats.includes('camera')
            : criterion === 'daily-use' ? cats.includes('daily-use') || cats.includes('value')
            : false;
        }))
      ).slice(0, 4);

      const priceNote = '<p class="finder-note" style="font-size:var(--fs-xs);color:var(--color-text-muted);margin:0 0 var(--space-4)">Only phones with a listed Pakistan price are counted against your budget. Unverified-price phones are shown separately and are not confirmed to fit your budget.</p>';
      const pricedMarkup = scored.length ? `
        <h3 style="margin-bottom:var(--space-4)">Recommended matches</h3>
        <p style="font-size:var(--fs-sm);color:var(--color-text-muted);margin-bottom:var(--space-6)">Scores reflect your selected priorities and the available catalogue data.</p>
        ${scored.map(({ phone: p, score, reasons }) => `
          <div class="match-card">
            <div class="match-score">${score}%</div>
            <div>
              <strong style="color:var(--color-text-primary)">${p.name}</strong>
              <div style="font-size:var(--fs-sm);color:var(--color-text-muted)">${p.brand} · PKR ${formatPrice(p.pricePKR)} · ${p.priceChecked ? 'checked ' + p.priceChecked : 'price date unavailable'}</div>
              <div style="font-size:var(--fs-xs);margin-top:var(--space-2);color:var(--color-text-secondary)">${reasons.slice(0, 3).join(' · ') || 'General match'}</div>
              ${p.priceSource ? `<a href="${p.priceSource}" target="_blank" rel="noopener" style="font-size:var(--fs-xs)">Price source</a>` : ''}
            </div>
            <a href="${getPath('pages/reviews.html#' + p.id)}" class="btn btn--outline btn--sm">Details</a>
          </div>
        `).join('')}
      ` : '<div class="empty-state"><p class="empty-state__title">No verified-price matches</p><p class="empty-state__desc">Increase your budget or clear some priorities. Phones without a verified Pakistan price are listed separately below.</p></div>';

      const unknownMarkup = unknownPrice.length ? `
        <h3 style="margin:var(--space-8) 0 var(--space-3)">More phones to explore</h3>
        <p style="font-size:var(--fs-xs);color:var(--color-text-muted);margin-bottom:var(--space-4)">Current Pakistan price not verified — these phones are not included in the budget match above.</p>
        ${unknownPrice.map((p) => `
          <div class="match-card">
            <div style="min-width:52px"><span class="badge badge--neutral">Price N/A</span></div>
            <div>
              <strong style="color:var(--color-text-primary)">${p.name}</strong>
              <div style="font-size:var(--fs-sm);color:var(--color-text-muted)">${p.brand} · ${p.chipset || 'Chipset not listed'}</div>
              <div style="font-size:var(--fs-xs);color:var(--color-text-secondary)">${p.display?.size || 'Display N/A'} · ${p.ram || 'RAM N/A'} · ${p.battery || 'Battery N/A'}</div>
            </div>
            <a href="${getPath('pages/reviews.html#' + p.id)}" class="btn btn--outline btn--sm">Details</a>
          </div>
        `).join('')}
      ` : '';

      resultsEl.innerHTML = priceNote + pricedMarkup + unknownMarkup;
    });
  }

  // ---------- Contact form ----------
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fallback = document.getElementById('contact-fallback');
    const fallbackLink = document.getElementById('contact-fallback-link');

    function revealEmailFallback() {
      if (!fallback || !fallbackLink) return;
      const subject = form.querySelector('#subject')?.value || 'DecodeX enquiry';
      const body = [
        'Name: ' + (form.querySelector('#name')?.value || ''),
        'Email: ' + (form.querySelector('#email')?.value || ''),
        'Category: ' + (form.querySelector('#category')?.value || ''),
        '',
        form.querySelector('#message')?.value || ''
      ].join('\\n');
      fallbackLink.href = 'mailto:itsdecordex@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      fallback.hidden = false;
    }

    form.addEventListener('input', () => {
      form.querySelectorAll('.form-group.has-error').forEach((group) => {
        const field = group.querySelector('input, select, textarea');
        if (field && field.value.trim()) group.classList.remove('has-error');
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fields = ['name', 'email', 'category', 'subject', 'message'];
      let valid = true;
      fields.forEach((id) => {
        const el = form.querySelector(`#${id}`);
        const group = el?.closest('.form-group');
        if (!el || !el.value.trim()) {
          group?.classList.add('has-error');
          valid = false;
        } else {
          group?.classList.remove('has-error');
        }
      });
      const email = form.querySelector('#email');
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.closest('.form-group')?.classList.add('has-error');
        valid = false;
      }
      if (!valid) {
        showToast('Please fill all required fields correctly.', 'error');
        return;
      }

      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending…';

      const data = new FormData(form);
      data.append('_subject', `DecodeX Contact: ${data.get('subject')}`);
      data.append('_replyto', data.get('email'));
      data.append('_template', 'table');

      try {
        const response = await fetch('https://formsubmit.co/ajax/itsdecordex@gmail.com', {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: data
        });
        const result = await response.json();

        // FormSubmit can return HTTP 200 even when activation or validation fails.
        if (result.success === true || result.success === 'true') {
          showToast('Message sent successfully. Thank you for contacting DecodeX!', 'success');
          form.reset();
          form.querySelectorAll('.has-error').forEach((group) => group.classList.remove('has-error'));
          if (fallback) fallback.hidden = true;
        } else if (/activat/i.test(result.message || '')) {
          showToast('The contact service needs its one-time email activation. You can send this message directly by email below.', 'error', 7000);
          revealEmailFallback();
        } else {
          showToast('Message could not be sent. Use the direct email option below.', 'error', 6000);
          revealEmailFallback();
        }
      } catch (error) {
        console.error('DecodeX contact form submission failed:', error);
        showToast('Connection problem. Use the direct email option below.', 'error', 6000);
        revealEmailFallback();
      } finally {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
    });
  }

  // ---------- Announcement banner ----------
  function initAnnouncement() {
    const banner = document.getElementById('announcement-banner');
    if (!banner) return;
    try {
      if (localStorage.getItem('decodex-announcement-dismissed') === '1') {
        banner.remove();
        return;
      }
    } catch (_) {}
    const close = banner.querySelector('.announcement-banner__close');
    if (close) {
      close.addEventListener('click', () => {
        banner.remove();
        try { localStorage.setItem('decodex-announcement-dismissed', '1'); } catch (_) {}
      });
    }
  }

  // ---------- Active nav ----------
  function setActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-link, .nav-mobile__link').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      if (href === 'index.html' || href === '/' || href === './') {
        if (path.endsWith('/') || path.endsWith('index.html') || path.endsWith('decodex')) {
          link.classList.add('active');
        }
      } else if (
        path.includes(href.replace('../', '').replace('pages/', '')) ||
        (href.endsWith('blog.html') && path.includes('/pages/blog-'))
      ) {
        link.classList.add('active');
      }
    });
  }

  // ---------- Easter egg ----------
  function initEasterEgg() {
    let keys = [];
    const code = ['d', 'e', 'c', 'o', 'd', 'e', 'x'];
    document.addEventListener('keydown', (e) => {
      keys.push(e.key.toLowerCase());
      keys = keys.slice(-7);
      if (keys.join('') === code.join('')) {
        showToast('🔓 DecodeX secret unlocked — stay curious!', 'success', 5000);
        const char = document.querySelector('.hero-character__img');
        if (char) {
          char.style.transition = 'transform 0.5s';
          char.style.transform = 'scale(1.08) rotate(3deg)';
          setTimeout(() => { char.style.transform = ''; }, 800);
        }
      }
    });
  }

  // ---------- Init ----------
  document.addEventListener('DOMContentLoaded', () => {
    
    initTheme();
    initMobileNav();
       initNavDropdown();
    initHeaderScroll();
    initScrollProgress();
    initBackToTop();
    initSearch();
    initVideoCarousel();
    initVideoModal();
    renderVideos();
    renderFeaturedPhones();
    initPhoneFinder();
    initContactForm();
    initAnnouncement();
    setActiveNav();
    initEasterEgg();
  });
})();
