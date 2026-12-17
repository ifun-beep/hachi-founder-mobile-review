/* ==========================================================================
   Hachi Takoyaki — Interactive Catering & Party Pack Estimator Module
   Usage:
     const cat = window.mountHachiCatering(containerEl);
     cat.setCustomBoxNote('8-pc (Original Octopus) · Classic + Mayo ...');
   ========================================================================== */
(function () {
  'use strict';

  window.mountHachiCatering = function mountHachiCatering(container) {
    if (!container || !window.HACHI_DATA) return null;
    const DATA = window.HACHI_DATA;

    container.innerHTML = `
      <div class="hc-grid">
        <div class="hc-calc">
          <div class="hc-calc-head">
            <span class="hc-eyebrow">Live Event Estimator</span>
            <h3>Plan Your Food Truck or Party Pack Order</h3>
            <p>Slide your guest count and pick add-ons to see our recommended setup—then send it straight into the quote form.</p>
          </div>

          <div class="hc-field">
            <div class="hc-row-between">
              <label for="hc-guests">Estimated Guests</label>
              <strong class="hc-guest-val" data-role="guest-val">60 guests</strong>
            </div>
            <input id="hc-guests" class="hc-slider" type="range" min="15" max="250" step="5" value="60">
            <div class="hc-scale"><span>15</span><span>75</span><span>150</span><span>250+</span></div>
          </div>

          <div class="hc-field">
            <span class="hc-label">Service Style</span>
            <div class="hc-pills" role="group" aria-label="Service style">
              <button class="hc-pill is-active" type="button" data-style="truck" aria-pressed="true">🚚 Onsite Food Truck</button>
              <button class="hc-pill" type="button" data-style="packs" aria-pressed="false">📦 32-Pc Party Packs</button>
              <button class="hc-pill" type="button" data-style="hybrid" aria-pressed="false">✨ Truck + Cloud Drinks</button>
            </div>
          </div>

          <div class="hc-field">
            <span class="hc-label">Optional Crowd-Pleaser Add-Ons</span>
            <div class="hc-checks">
              <label class="hc-check"><input type="checkbox" data-addon="Cloud Drinks Bar (Ube Matcha, Matcha Strawberry &amp; Strawberry Ube)" checked><span>🧋 Cloud Drinks Bar</span></label>
              <label class="hc-check"><input type="checkbox" data-addon="Crispy Hachi Rolls Platter"><span>🥢 Hachi Rolls Platter</span></label>
              <label class="hc-check"><input type="checkbox" data-addon="Quesabirria Taco Station"><span>🌮 Quesabirria Station</span></label>
              <label class="hc-check"><input type="checkbox" data-addon="Vegetarian & Seafood-Free Trays" checked><span>🌱 Veg &amp; Cheese Options</span></label>
            </div>
          </div>

          <div class="hc-recommendation">
            <span class="hc-rec-lbl">Chef's Recommended Setup</span>
            <div class="hc-rec-title" data-role="rec-title"></div>
            <p class="hc-rec-desc" data-role="rec-desc"></p>
            <button class="hc-apply-btn" type="button" data-role="apply-calc">↓ Copy Setup Into Inquiry Form</button>
          </div>
        </div>

        <form class="hc-form" data-role="form" novalidate>
          <h3>Request a Custom Quote</h3>
          <p class="hc-form-sub">Replies within 24–48 hours · Or call <a href="${DATA.brand.phoneHref}">${DATA.brand.phone}</a></p>

          <div class="hc-form-2">
            <label class="hc-input-wrap"><span>Your Name *</span><input type="text" name="name" required placeholder="Alex Chen"></label>
            <label class="hc-input-wrap"><span>Email *</span><input type="email" name="email" required placeholder="alex@company.ca"></label>
          </div>
          <div class="hc-form-2">
            <label class="hc-input-wrap"><span>Event Date *</span><input type="date" name="date" required></label>
            <label class="hc-input-wrap"><span>Event Type</span>
              <select name="eventType">
                <option>Corporate / Office Lunch</option>
                <option>Wedding / Late-Night Snack</option>
                <option>Birthday / Private Party</option>
                <option>Community Market / Festival</option>
              </select>
            </label>
          </div>
          <label class="hc-input-wrap">
            <span>Edmonton Area / Venue</span>
            <input type="text" name="location" placeholder="Downtown Edmonton, St. Albert, Sherwood Park...">
          </label>
          <label class="hc-input-wrap">
            <span>Menu Notes &amp; Custom Atelier Box</span>
            <textarea name="notes" rows="4" data-role="notes" placeholder="Tell us about your event, estimated guests, or click 'Use in Event Quote' inside the Takoyaki Atelier!"></textarea>
          </label>
          <div class="hc-form-foot">
            <button class="hc-submit" type="submit">Send Catering Inquiry</button>
            <span class="hc-status" data-role="status" aria-live="polite"></span>
          </div>
        </form>
      </div>
    `;

    let guests = 60;
    let style = 'truck';
    const slider = container.querySelector('#hc-guests');
    const guestVal = container.querySelector('[data-role="guest-val"]');
    const recTitle = container.querySelector('[data-role="rec-title"]');
    const recDesc = container.querySelector('[data-role="rec-desc"]');
    const notesEl = container.querySelector('[data-role="notes"]');
    const form = container.querySelector('[data-role="form"]');
    const statusEl = container.querySelector('[data-role="status"]');

    function getAddons() {
      return Array.from(container.querySelectorAll('[data-addon]:checked')).map((el) => el.getAttribute('data-addon'));
    }

    function updateRecommendation() {
      guestVal.textContent = guests >= 250 ? '250+ guests' : `${guests} guests`;
      const pieces = guests * 5;
      const packs = Math.max(2, Math.ceil(pieces / 32));
      const addons = getAddons();
      const addonStr = addons.length ? ` + ${addons.join(', ')}` : '';
      if (style === 'packs') {
        recTitle.textContent = `${packs} × 32-Piece Hachi Party Packs (~${packs * 32} pcs)`;
        recDesc.textContent = `Ideal for ${guests} guests (~5 hot pieces per person) with mixed Original, Chizuyaki, Kaniyaki & Veggieyaki trays${addonStr}.`;
      } else if (style === 'hybrid') {
        recTitle.textContent = `Full Food Truck Service + Cloud Drinks Bar (${guests} guests)`;
        recDesc.textContent = `Fresh takoyaki flipped live onsite (~${pieces} pcs) paired with Ube Matcha, Matcha Strawberry & Strawberry Ube Cloud Drinks${addonStr}.`;
      } else {
        recTitle.textContent = guests < 40
          ? `Intimate Pop-Up or ${packs} × 32-Pc Party Packs`
          : `Hachi Takoyaki Food Truck Onsite (${guests} guests)`;
        recDesc.textContent = guests < 40
          ? `For smaller groups under 40, ${packs} fresh 32-piece Party Packs are super budget-friendly—or book our trailer for live griddle theater${addonStr}.`
          : `Our trailer rolls right up to your Edmonton venue serving piping-hot assorted takoyaki made to order${addonStr}.`;
      }
    }

    slider.addEventListener('input', () => { guests = Number(slider.value); updateRecommendation(); });
    container.querySelectorAll('[data-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        style = btn.getAttribute('data-style');
        container.querySelectorAll('[data-style]').forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        updateRecommendation();
      });
    });
    container.querySelectorAll('[data-addon]').forEach((cb) => cb.addEventListener('change', updateRecommendation));

    container.querySelector('[data-role="apply-calc"]').addEventListener('click', () => {
      const summary = `Estimated Setup: ${recTitle.textContent}\nDetails: ${recDesc.textContent}`;
      notesEl.value = notesEl.value.trim() ? `${summary}\n\n${notesEl.value.trim()}` : summary;
      notesEl.focus();
      statusEl.textContent = '✓ Estimator summary added to your quote notes!';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      if (!name || !email || !email.includes('@')) {
        statusEl.textContent = 'Please enter your name and a valid email address.';
        statusEl.classList.add('is-err');
        return;
      }
      statusEl.classList.remove('is-err');
      statusEl.textContent = '';
      const strong = document.createElement('strong');
      strong.textContent = name;
      const phoneLink = document.createElement('a');
      phoneLink.href = DATA.brand.phoneHref;
      phoneLink.textContent = DATA.brand.phone;
      statusEl.append(
        '🎉 Thanks, ',
        strong,
        `! Your catering inquiry for ~${guests} guests is ready — Chef Lineth's Edmonton team replies within 24–48 hours (or call `,
        phoneLink,
        ').'
      );
    });

    updateRecommendation();

    return {
      setCustomBoxNote(ticketText) {
        const line = `Custom Atelier Box Request: ${ticketText}`;
        notesEl.value = notesEl.value.trim() ? `${notesEl.value.trim()}\n${line}` : line;
        statusEl.textContent = '✓ Added your custom Atelier takoyaki box to the quote!';
      }
    };
  };
})();
