/* ==========================================================================
   Hachi Takoyaki — Two-Tier Core vs. Specialty & Catering Vault Menu Module
   Tier 1 (Core Everyday Menu): Signature Takoyaki · Quesabirria · Cloud Drinks
   Tier 2 (Specialty & Catering Vault): Hachi Rolls · Soba · Glaze · Refreshers · Tiramisu
   ========================================================================== */
(function () {
  'use strict';

  const CORE_IDS = new Set(['original', 'chizuyaki', 'kaniyaki', 'veggieyaki', 'loaded', 'quesabirria', 'ube-matcha-cloud', 'matcha-cloud', 'ube-cloud']);

  window.mountHachiTieredMenu = function mountHachiTieredMenu(container, options) {
    if (!container || !window.HACHI_DATA) return null;
    const opts = Object.assign({
      photoDir: 'photos-vibrant',
      photoOverrides: null,
      onTryInAtelier: null,
      onAddToQuote: null,
      onOrderDirect: null
    }, options || {});

    const DATA = window.HACHI_DATA;
    const swapPhoto = (p, itemId) => {
      if (itemId && opts.photoOverrides && opts.photoOverrides[itemId]) {
        return opts.photoOverrides[itemId];
      }
      return p ? p.replace('/assets/images/photos/', `/assets/images/${opts.photoDir}/`) : '';
    };

    const coreItems = DATA.menu.filter((m) => CORE_IDS.has(m.id));
    const vaultItems = DATA.menu.filter((m) => !CORE_IDS.has(m.id));

    let activeTier = 'core'; // 'core' | 'vault'
    let activeDiet = 'any';

    container.innerHTML = `
      <div class="tm-switcher" role="tablist" aria-label="Menu tier switcher">
        <button class="tm-tier-btn is-active" type="button" data-tier="core" aria-selected="true">
          <span class="tm-tier-badge">Always Serving</span>
          <strong>Core Everyday Menu</strong>
          <small>Takoyaki · Quesabirria · Cloud Drinks</small>
        </button>
        <button class="tm-tier-btn" type="button" data-tier="vault" aria-selected="false">
          <span class="tm-tier-badge tm-tier-badge--gold">Pop-Ups &amp; Catering Guaranteed</span>
          <strong>Specialty &amp; Catering Vault</strong>
          <small>Hachi Rolls · Soba · Glaze · Refreshers · Tiramisu</small>
        </button>
      </div>

      <div class="tm-subbar" data-role="subbar">
        <div class="tm-diets" role="group" aria-label="Dietary filter">
          <span class="tm-diet-lbl">Dietary:</span>
          <button class="tm-diet is-active" type="button" data-diet="any" aria-pressed="true">Everything</button>
          <button class="tm-diet" type="button" data-diet="bestseller" aria-pressed="false">Fan Favorites</button>
          <button class="tm-diet" type="button" data-diet="no-seafood" aria-pressed="false">No Seafood</button>
          <button class="tm-diet" type="button" data-diet="vegetarian" aria-pressed="false">Vegetarian</button>
        </div>
        <a class="tm-uber-link" href="${DATA.brand.instagram}" target="_blank" rel="noopener" data-order-direct="Small Order">Order via IG DM or Phone →</a>
      </div>

      <div data-role="body"></div>
    `;

    const bodyEl = container.querySelector('[data-role="body"]');

    function filterList(list) {
      return list.filter((it) => activeDiet === 'any' || (it.diet && it.diet.includes(activeDiet)));
    }

    function cardHTML(item, isVault) {
      const imgSrc = swapPhoto(item.img, item.id);
      const isDrink = item.cat === 'drinks';
      const toneClass = item.id === 'ube-matcha-cloud' ? 'tm-card--ube tm-card--drink'
        : item.id === 'ube-cloud' ? 'tm-card--berry tm-card--drink'
        : item.id === 'matcha-cloud' ? 'tm-card--matcha tm-card--drink'
        : item.id === 'quesabirria' ? 'tm-card--birria'
        : isDrink ? 'tm-card--fresh tm-card--drink' : '';

      return `
        <article class="tm-card ${toneClass}">
          <div class="tm-media">
            ${imgSrc
              ? `<img src="${imgSrc}" alt="${item.alt}">`
              : `<div class="tm-ph">${item.placeholderLabel || item.title}</div>`}
            <span class="tm-pill ${isVault ? 'tm-pill--vault' : ''}">${isVault ? 'Catering Always Available' : item.sizes}</span>
          </div>
          <div class="tm-body">
            <div class="tm-top">
              <h4>${item.title}</h4>
              <span class="tm-meta">${item.meta}</span>
            </div>
            <p>${item.desc}</p>
            <div class="tm-foot">
              <div class="tm-tags">${item.tags.map((t) => `<span class="tm-tag">${t}</span>`).join('')}</div>
              ${isVault
                ? `<button class="tm-cta-link" type="button" data-add-quote="${item.title}">+ Add to Event Quote</button>`
                : item.atelierFilling
                  ? `<button class="tm-cta-link" type="button" data-try="${item.atelierFilling}">Build in Atelier →</button>`
                  : `<a class="tm-cta-link" href="${DATA.brand.instagram}" target="_blank" rel="noopener" data-order-direct="${item.title}">Order via IG / Phone →</a>`}
            </div>
          </div>
        </article>
      `;
    }

    function render() {
      if (activeTier === 'core') {
        const tako = filterList(coreItems.filter((x) => x.cat === 'takoyaki'));
        const birria = filterList(coreItems.filter((x) => x.id === 'quesabirria'));
        const clouds = filterList(coreItems.filter((x) => x.cat === 'drinks'));

        let html = '';

        // Co-Star Feature: Hachi Quesabirria Spotlight (if passes dietary filter)
        if (birria.length) {
          const b = birria[0];
          html += `
            <div class="tm-birria-spotlight">
              <div class="tm-birria-media">
                <img src="${swapPhoto(b.img, b.id)}" alt="${b.alt}" loading="lazy">
                <span class="tm-pill">Co-Signature Star · Halal &amp; Gluten-Free</span>
              </div>
              <div class="tm-birria-copy">
                <span class="tm-kicker">Co-Star Alongside Takoyaki</span>
                <h3>${b.title}</h3>
                <p>${b.desc}</p>
                <div class="tm-birria-highlights">
                  <span>Halal Beef</span>
                  <span>Gluten-Free</span>
                  <span>Crispy Melted Cheese Crust</span>
                  <span>Served Hot w/ Rich Consommé</span>
                </div>
                <div class="tm-birria-acts">
                  <a class="btn-c btn-c--primary btn-c--sm" href="${DATA.brand.instagram}" target="_blank" rel="noopener" data-order-direct="Hachi Quesabirria Tacos">Order via IG / Phone</a>
                  <button class="btn-c btn-c--outline btn-c--sm" type="button" data-add-quote="Hachi Quesabirria Tacos Station">Add to Event Quote</button>
                </div>
              </div>
            </div>
          `;
        }

        // Core Section 1: Signature Takoyaki
        if (tako.length) {
          html += `
            <div class="tm-group-head">
              <div>
                <h3>Signature Osaka-Style Takoyaki</h3>
                <p>Available in 4 · 6 · 8 pcs · Party Pack (32 pcs) · Choice of 5 house sauces</p>
              </div>
            </div>
            <div class="tm-grid">${tako.map((it) => cardHTML(it, false)).join('')}</div>
            <div class="tm-sauces">
              <strong>5 House Sauces:</strong>
              ${DATA.sauces.map((s) => `<span class="tm-sauce-chip"><i style="background:${s.color};"></i>${s.name}</span>`).join('')}
            </div>
          `;
        }

        // Core Section 2: Signature Cloud Drinks
        if (clouds.length) {
          html += `
            <div class="tm-group-head" style="margin-top:34px;">
              <div>
                <h3>Signature Cloud Drinks</h3>
                <p>Velvety whipped clouds in all 3 signature flavors — Ube Matcha, Matcha Strawberry &amp; Strawberry Ube</p>
              </div>
            </div>
            <div class="tm-grid">${clouds.map((it) => cardHTML(it, false)).join('')}</div>
          `;
        }

        if (!html) {
          html = `<div class="tm-empty">No everyday items match that dietary filter—switch back to <strong>Everything</strong>.</div>`;
        }
        bodyEl.innerHTML = html;
      } else {
        const list = filterList(vaultItems);
        const foods = list.filter((x) => x.cat !== 'drinks');
        const refreshers = list.filter((x) => x.cat === 'drinks');
        bodyEl.innerHTML = `
          <div class="tm-vault-banner">
            <div>
              <span class="tm-kicker">Specialty &amp; Catering Vault</span>
              <h3>Rotating Pop-Up Drops · Always Guaranteed for Private Events</h3>
              <p>At our daily truck window, we focus on piping-hot Takoyaki, Quesabirria &amp; Cloud Drinks so your line moves fast. Our Specialty Vault dishes &amp; Refreshers appear at select pop-ups—and are <strong>100% available anytime for Catering &amp; Group Pre-Orders!</strong></p>
            </div>
            <a class="btn-c btn-c--primary btn-c--sm" href="#catering">Plan a Catering Menu ↓</a>
          </div>
          ${foods.length ? `<div class="tm-group-head"><div><h3>Specialty Street Foods &amp; Sweets</h3><p>Tap "+ Add to Event Quote" on any dish to include it in your catering inquiry</p></div></div><div class="tm-grid">${foods.map((it) => cardHTML(it, true)).join('')}</div>` : ''}
          ${refreshers.length ? `<div class="tm-group-head" style="margin-top:32px;"><div><h3>Chilled Fruit Refreshers</h3><p>Crisp iced Honeydew &amp; Peach Refreshers — seasonal pop-ups &amp; full-time catering bar option</p></div></div><div class="tm-grid tm-grid--2">${refreshers.map((it) => cardHTML(it, true)).join('')}</div>` : ''}
          ${!list.length ? `<div class="tm-empty">No specialty items match that dietary filter—try <strong>Everything</strong>.</div>` : ''}
        `;
      }

      bodyEl.querySelectorAll('[data-try]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (opts.onTryInAtelier) opts.onTryInAtelier(btn.getAttribute('data-try'));
        });
      });
      bodyEl.querySelectorAll('[data-add-quote]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const itemName = btn.getAttribute('data-add-quote');
          if (opts.onAddToQuote) opts.onAddToQuote(itemName);
          btn.textContent = '✓ Added to Quote!';
          setTimeout(() => { btn.textContent = '+ Add to Event Quote'; }, 2000);
        });
      });
      bodyEl.querySelectorAll('[data-order-direct]').forEach((link) => {
        link.addEventListener('click', (e) => {
          if (typeof opts.onOrderDirect === 'function') {
            e.preventDefault();
            opts.onOrderDirect(link.getAttribute('data-order-direct'));
          }
        });
      });
    }

    container.querySelectorAll('[data-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTier = btn.getAttribute('data-tier');
        container.querySelectorAll('[data-tier]').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
        });
        render();
      });
    });

    container.querySelectorAll('[data-diet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDiet = btn.getAttribute('data-diet');
        container.querySelectorAll('[data-diet]').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        render();
      });
    });

    const subDirect = container.querySelector('.tm-subbar [data-order-direct]');
    if (subDirect) {
      subDirect.addEventListener('click', (e) => {
        if (typeof opts.onOrderDirect === 'function') {
          e.preventDefault();
          opts.onOrderDirect(subDirect.getAttribute('data-order-direct'));
        }
      });
    }

    function setTier(tier) {
      activeTier = tier;
      container.querySelectorAll('[data-tier]').forEach((b) => {
        const on = b.getAttribute('data-tier') === tier;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      render();
    }

    render();
    return {
      openCore: () => setTier('core'),
      openVault: () => setTier('vault')
    };
  };
})();
