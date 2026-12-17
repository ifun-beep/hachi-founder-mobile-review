/* ==========================================================================
   Hachi Takoyaki Atelier V3 — Reusable Embeddable Engine Module
   Founder Revision Edition:
   - 5 Exact Sauces: Classic Kewpie Mayo, Mild Mayo, Spicy Mayo, Garlic Mayo, Sesame Mayo
   - 3 Physics Toppings: Bonito Flakes (3x), Aonori Seaweed (3x), + Cheese Sauce on top (1x)
   - Box Sizes: 4 / 6 / 8 / 32 pcs + Box Quantity Stepper + Extra Dipping Sauces
   - Half & Half / Special Note input
   - Opt-in Cloud Drink / Refresher pairing (defaults to No Drink)
   ========================================================================== */
(function () {
  'use strict';

  const FILLINGS = {
    original:   { short: '🐙', name: 'Original Octopus', diet: 'Seafood · Classic', umami: 86, rich: 85, heat: 12, fresh: 88, coreLabel: 'Octopus & Pickled Ginger', badgeBg: '#D64C6C' },
    chizuyaki:  { short: '🧀', name: 'Chizuyaki',        diet: 'No Seafood · Cheesy', umami: 78, rich: 92, heat: 8,  fresh: 82, coreLabel: 'Molten Cheese & Ginger', badgeBg: '#E6A119' },
    kaniyaki:   { short: '🦀', name: 'Kaniyaki',         diet: 'Seafood · Sweet Crab', umami: 84, rich: 84, heat: 10, fresh: 88, coreLabel: 'Sweet Crab & Pickled Ginger', badgeBg: '#E25949' },
    veggieyaki: { short: '🍄', name: 'Veggieyaki',       diet: 'Vegetarian Friendly', umami: 80, rich: 76, heat: 10, fresh: 94, coreLabel: 'Mushroom, Corn & Ginger', badgeBg: '#588B4E' },
    loaded:     { short: '✨', name: 'Loaded All-In',    diet: 'All-In House Special', umami: 92, rich: 93, heat: 16, fresh: 90, coreLabel: 'Octopus, Crab, Cheese & Corn', badgeBg: '#8652B8' }
  };

  const SAUCES = {
    classic: { name: 'Classic Kewpie Mayo', swatch: '#FFF4D2', glaze: '#4B1E10', ribbon: '#FFF7DF', shadow: '#D8C59B', highlight: '#FFFFFF', bottleBody: '#FFF6DC', cap: '#E14666', umami: 10, rich: 12, heat: 0,  fresh: 8 },
    mild:    { name: 'Mild Mayo',           swatch: '#F2A472', glaze: '#662D16', ribbon: '#F7C292', shadow: '#C48A5A', highlight: '#FFF4E6', bottleBody: '#F7C292', cap: '#C9662B', umami: 9,  rich: 12, heat: 26, fresh: 8 },
    spicy:   { name: 'Spicy Mayo',          swatch: '#E64B28', glaze: '#7B1E13', ribbon: '#F2602E', shadow: '#A82F10', highlight: '#FFB494', bottleBody: '#F2602E', cap: '#9E1C10', umami: 10, rich: 12, heat: 78, fresh: 8 },
    garlic:  { name: 'Garlic Mayo',         swatch: '#E9C265', glaze: '#5E2B18', ribbon: '#F7DC88', shadow: '#C4A44D', highlight: '#FFFDF4', bottleBody: '#F7DC88', cap: '#B38028', umami: 14, rich: 16, heat: 8,  fresh: 7 },
    sesame:  { name: 'Sesame Mayo',         swatch: '#B88652', glaze: '#5A2B18', ribbon: '#D9AE7E', shadow: '#9B7042', highlight: '#FCEBD5', bottleBody: '#D9AE7E', cap: '#7E542B', umami: 13, rich: 15, heat: 5,  fresh: 8 }
  };

  const CHEESE_RIBBON = {
    ribbon: '#F9C42B',
    shadow: '#B97E0D',
    highlight: '#FFF5BA'
  };

  const EXTRA_DIPS = [
    { id: 'classic', name: 'Classic Kewpie Mayo', swatch: '#FFF4D2' },
    { id: 'mild',    name: 'Mild Mayo',           swatch: '#F2A472' },
    { id: 'spicy',   name: 'Spicy Mayo',          swatch: '#E64B28' },
    { id: 'garlic',  name: 'Garlic Mayo',         swatch: '#E9C265' },
    { id: 'sesame',  name: 'Sesame Mayo',         swatch: '#B88652' },
    { id: 'cheese',  name: 'Cheese Sauce',        swatch: '#F9C42B' }
  ];

  const DRINKS = {
    none: {
      label: 'No Drink',
      name: 'No Drink Added',
      desc: 'Opt-in only — pick a Cloud Drink or Refresher below if you want to add one.'
    },
    ubeMatcha: {
      label: 'Ube Matcha',
      name: 'Ube Matcha Cloud',
      desc: 'Velvety purple ube whipped cloud layered over smooth ceremonial matcha milk.',
      baseTop: '#D1E8B0', baseBot: '#7BA852', foamTop: '#B272DF', foamBot: '#8345B8', straw: '#F2E4FA', garnish: 'none'
    },
    matchaStrawberry: {
      label: 'Matcha Strawberry',
      name: 'Matcha Strawberry Cloud',
      desc: 'Cooling strawberry milk topped with earthy ceremonial green matcha cloud foam.',
      baseTop: '#F9BCCB', baseBot: '#DE6E89', foamTop: '#9CD24B', foamBot: '#619C2B', straw: '#E4F5D6', garnish: 'strawberry'
    },
    strawberryUbe: {
      label: 'Strawberry Ube',
      name: 'Strawberry Ube Cloud',
      desc: 'Creamy strawberry milk crowned with sweet, velvety whipped ube cream.',
      baseTop: '#F9B8C7', baseBot: '#E26A84', foamTop: '#F5D6EE', foamBot: '#DCA8DA', straw: '#FCE8F2', garnish: 'strawberry'
    },
    honeydew: {
      label: 'Honeydew Refresher',
      name: 'Honeydew Refresher',
      desc: 'Crisp, lightly sweet chilled honeydew melon refresher over ice.',
      baseTop: '#DCF8B8', baseBot: '#56C445', foamTop: '#EFFCE0', foamBot: '#B4EC88', straw: '#EEFAE4', garnish: 'melon'
    },
    peach: {
      label: 'Peach Refresher',
      name: 'Peach Refresher',
      desc: 'Bright, juicy iced peach refresher bursting with sunny fruit flavor.',
      baseTop: '#FFE3AC', baseBot: '#F28636', foamTop: '#FFF4DA', foamBot: '#FFCC82', straw: '#FFF5E4', garnish: 'peach'
    }
  };

  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  window.mountHachiAtelier = function mountHachiAtelier(container, options) {
    if (!container) return null;
    const opts = Object.assign({
      defaultScene: 'night',
      surfaceTheme: 'light', // 'light' | 'dark' | 'bento'
      quoteBtnLabel: '📋 Use in Event Quote',
      onSendToQuote: null
    }, options || {});

    const root = document.createElement('div');
    root.className = 'hatelier'
      + (opts.surfaceTheme === 'dark' ? ' hatelier--dark' : '')
      + (opts.surfaceTheme === 'bento' ? ' hatelier--bento' : '')
      + (opts.defaultScene === 'day' ? ' is-day' : '');

    const dipItemsHTML = EXTRA_DIPS.map((d) => `
      <div class="hatelier-dip" data-dip-row="${d.id}">
        <span class="hatelier-dip-name"><span class="hatelier-swatch" style="background:${d.swatch};"></span>${d.name}</span>
        <div class="hatelier-stepper hatelier-stepper--sm">
          <button type="button" data-dip-dec="${d.id}" aria-label="Remove extra ${d.name}">−</button>
          <span data-dip-qty="${d.id}">0</span>
          <button type="button" data-dip-inc="${d.id}" aria-label="Add extra ${d.name}">+</button>
        </div>
      </div>
    `).join('');

    const drinkPillsHTML = Object.entries(DRINKS).map(([key, d]) => `
      <button class="hatelier-dpill" type="button" data-drink="${key}" aria-pressed="${key === 'none'}">${d.label}</button>
    `).join('');

    root.innerHTML = `
      <div class="hatelier-toolbar">
        <div class="hatelier-brand">
          <span class="hatelier-badge">🐙 Interactive Takoyaki Atelier</span>
        </div>
        <div class="hatelier-tools">
          <button class="hatelier-btn" data-role="scene" type="button" aria-pressed="${opts.defaultScene === 'day'}">${opts.defaultScene === 'day' ? '☀️ Scene: YEG Market' : '🏮 Scene: Osaka Night'}</button>
          <button class="hatelier-btn" data-role="audio" type="button" aria-pressed="false">🔇 Foley FX: Off</button>
          <button class="hatelier-btn" data-role="cook" type="button">🔥 Cook Fresh Batch</button>
          <button class="hatelier-btn hatelier-btn--accent" data-role="download-top" type="button">⬇ Save Order Card</button>
        </div>
      </div>

      <div class="hatelier-shell">
        <div class="hatelier-stage">
          <div class="hatelier-modebar">
            <div class="hatelier-seg" role="group" aria-label="Interaction mode">
              <button class="hatelier-mbtn" type="button" data-mode="inspect" aria-pressed="true">🥢 Pick &amp; Bite</button>
              <button class="hatelier-mbtn" type="button" data-mode="drizzle" aria-pressed="false">🧴 Squeeze Bottle</button>
              <button class="hatelier-mbtn" type="button" data-mode="fill" aria-pressed="false">🎨 Mix Fillings</button>
              <button class="hatelier-mbtn" type="button" data-mode="auto" aria-pressed="false">✨ Auto-Chef</button>
            </div>
            <span class="hatelier-hint" data-role="hint"><strong>Pick &amp; Bite:</strong> Click any ball to lift with chopsticks &amp; stretch molten cheese!</span>
          </div>

          <div class="hatelier-viewport mode-inspect" data-role="viewport">
            <canvas class="hatelier-canvas" data-role="canvas" aria-label="Live procedural 2.5D takoyaki boat and optional drink"></canvas>
            <div class="hatelier-hud-tl">
              <span class="hatelier-hud-chip" data-role="hud-box">8-Piece Boat</span>
              <span class="hatelier-hud-chip hatelier-hud-chip--pink" data-role="hud-filling">Original Octopus</span>
            </div>
            <div class="hatelier-hud-bl">
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="hatelier-mini" data-role="undo-stroke" type="button" style="display:none;">↶ Undo Squeeze</button>
                <button class="hatelier-mini" data-role="clear-strokes" type="button" style="display:none;">✕ Clear Hand Sauce</button>
                <button class="hatelier-mini hatelier-mini--gold" data-role="replay-auto" type="button">▶ Replay Chef Drizzle</button>
              </div>
              <button class="hatelier-mini" data-role="clear-toppings" type="button">🧹 Clear Toppings</button>
            </div>
          </div>

          <div class="hatelier-presets" aria-label="Chef sauce combos">
            <span class="hatelier-presets-lbl">Chef Combos:</span>
            <button class="hatelier-pill" type="button" data-preset="classic">🐙 Classic Kewpie</button>
            <button class="hatelier-pill" type="button" data-preset="mild">🦀 Mild Mayo</button>
            <button class="hatelier-pill" type="button" data-preset="spicy">🌶 Spicy Mayo</button>
            <button class="hatelier-pill" type="button" data-preset="garlic">🧀 Garlic Mayo</button>
            <button class="hatelier-pill" type="button" data-preset="sesame">🍄 Sesame Mayo</button>
          </div>

          <div class="hatelier-telemetry">
            <div class="hatelier-radar">
              <svg width="112" height="112" viewBox="0 0 130 130" aria-label="Flavor balance radar">
                <polygon points="65,15 115,65 65,115 15,65" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-width="1"/>
                <polygon points="65,32 98,65 65,98 32,65" fill="none" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>
                <line x1="65" y1="15" x2="65" y2="115" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
                <line x1="15" y1="65" x2="115" y2="65" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
                <polygon data-role="radar-poly" points="65,17 112.5,65 65,71 17,65" fill="rgba(225,70,102,0.34)" stroke="#E14666" stroke-width="2.2" stroke-linejoin="round"/>
                <text x="65" y="10" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">UMAMI</text>
                <text x="123" y="68" text-anchor="end" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">RICH</text>
                <text x="65" y="126" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">HEAT</text>
                <text x="7" y="68" text-anchor="start" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">FRESH</text>
              </svg>
              <div class="hatelier-radar-legend">
                <div class="hatelier-rstat"><span>Umami</span><strong data-role="stat-umami">100</strong></div>
                <div class="hatelier-rstat"><span>Richness</span><strong data-role="stat-rich">99</strong></div>
                <div class="hatelier-rstat"><span>Heat</span><strong data-role="stat-heat">12</strong></div>
                <div class="hatelier-rstat"><span>Fresh</span><strong data-role="stat-fresh">100</strong></div>
              </div>
            </div>

            <div class="hatelier-pairing">
              <div class="hatelier-pairing-top">
                <span class="hatelier-peye">Add a Cloud Drink or Refresher (Optional)</span>
                <div class="hatelier-ptitle" data-role="pair-name">No Drink Added</div>
                <p class="hatelier-pdesc" data-role="pair-desc">Opt-in only — pick a Cloud Drink or Refresher below if you want to add one.</p>
              </div>
              <div class="hatelier-drink-pills" role="group" aria-label="Optional paired drink">
                ${drinkPillsHTML}
              </div>
            </div>
          </div>
        </div>

        <aside class="hatelier-inspector" aria-label="Takoyaki customization controls">
          <div>
            <h3>Craft Your Custom Box</h3>
            <p class="hatelier-intro">Pickled ginger is folded inside every fresh batch. Customize size, sauce, toppings, extra dips &amp; half-and-half notes below.</p>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">1. Box Size &amp; Quantity</span><span class="hatelier-secnote">4 · 6 · 8 · 32 pcs</span></div>
            <div class="hatelier-size-qty">
              <div class="hatelier-chips">
                <button class="hatelier-chip" type="button" data-size="4" aria-pressed="false">4 pcs</button>
                <button class="hatelier-chip" type="button" data-size="6" aria-pressed="false">6 pcs</button>
                <button class="hatelier-chip" type="button" data-size="8" aria-pressed="true">8 pcs Boat</button>
                <button class="hatelier-chip" type="button" data-size="32" aria-pressed="false">32 pcs Party</button>
              </div>
              <div class="hatelier-qty-bar">
                <span class="hatelier-qty-lbl">How many boxes?</span>
                <div class="hatelier-stepper">
                  <button type="button" data-role="qty-dec" aria-label="Decrease box quantity">−</button>
                  <strong data-role="qty-val">1</strong>
                  <button type="button" data-role="qty-inc" aria-label="Increase box quantity">+</button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">2. Filling Inside</span><span class="hatelier-secnote" data-role="filling-note">Applies to Whole Box</span></div>
            <div class="hatelier-chips">
              <button class="hatelier-chip" type="button" data-filling="original" aria-pressed="true">🐙 Original Octopus</button>
              <button class="hatelier-chip" type="button" data-filling="chizuyaki" aria-pressed="false">🧀 Chizuyaki</button>
              <button class="hatelier-chip" type="button" data-filling="kaniyaki" aria-pressed="false">🦀 Kaniyaki</button>
              <button class="hatelier-chip" type="button" data-filling="veggieyaki" aria-pressed="false">🍄 Veggieyaki</button>
              <button class="hatelier-chip" type="button" data-filling="loaded" aria-pressed="false">✨ Loaded All-In</button>
            </div>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">3. Signature Sauce (5 Choices)</span><span class="hatelier-secnote" data-role="sauce-note">3D Dome-Drape Nozzle</span></div>
            <div class="hatelier-chips">
              <button class="hatelier-chip" type="button" data-sauce="classic" aria-pressed="true"><span class="hatelier-swatch" style="background:#FFF4D2;"></span>Classic Kewpie Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="mild" aria-pressed="false"><span class="hatelier-swatch" style="background:#F2A472;"></span>Mild Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="spicy" aria-pressed="false"><span class="hatelier-swatch" style="background:#E64B28;"></span>Spicy Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="garlic" aria-pressed="false"><span class="hatelier-swatch" style="background:#E9C265;"></span>Garlic Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="sesame" aria-pressed="false"><span class="hatelier-swatch" style="background:#B88652;"></span>Sesame Mayo</button>
            </div>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">4. Physics Toppings</span><span class="hatelier-secnote">Tap to Layer!</span></div>
            <div class="hatelier-drops hatelier-drops--3">
              <button class="hatelier-drop" type="button" data-drop="bonito" aria-pressed="true"><span>✨ Bonito Flakes</span><span class="hatelier-dcount" data-cnt="bonito">1/3</span></button>
              <button class="hatelier-drop" type="button" data-drop="seaweed" aria-pressed="true"><span>🌿 Aonori Seaweed</span><span class="hatelier-dcount" data-cnt="seaweed">1/3</span></button>
              <button class="hatelier-drop hatelier-drop--full" type="button" data-drop="cheese" aria-pressed="false"><span>🧀 + Cheese Sauce on top</span><span class="hatelier-dcount" data-cnt="cheese">0/1</span></button>
            </div>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">5. Extra Dipping Sauces</span><span class="hatelier-secnote">Add side cups</span></div>
            <div class="hatelier-dips-grid">
              ${dipItemsHTML}
            </div>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">6. Half &amp; Half / Special Note</span><span class="hatelier-secnote">Optional</span></div>
            <input class="hatelier-note-input" type="text" data-role="special-note" maxlength="140" placeholder="Want half &amp; half? Note which flavors you'd like">
          </div>

          <div class="hatelier-receipt">
            <div class="hatelier-rtop">
              <span class="hatelier-rlbl">Custom Kitchen Ticket</span>
              <span class="hatelier-rdiet" data-role="ticket-diet">Seafood · Classic</span>
            </div>
            <div class="hatelier-rline" data-role="ticket-line"></div>
            <div class="hatelier-rcta">
              <button class="hatelier-export" data-role="download" type="button">⬇ Save Order Card</button>
              <button class="hatelier-subbtn" data-role="surprise" type="button">🎲 Surprise</button>
              ${opts.onSendToQuote ? `<button class="hatelier-subbtn" data-role="send-quote" type="button">${opts.quoteBtnLabel}</button>` : `<button class="hatelier-subbtn" data-role="share" type="button">🔗 Copy Ticket</button>`}
            </div>
          </div>
        </aside>
      </div>
      <div class="hatelier-toast" data-role="toast" role="status" aria-live="polite"></div>
    `;

    container.innerHTML = '';
    container.appendChild(root);

    const $ = (sel) => root.querySelector(sel);
    const $$ = (sel) => Array.from(root.querySelectorAll(sel));

    const canvas = $('[data-role="canvas"]');
    const viewport = $('[data-role="viewport"]');
    const ctx = canvas.getContext('2d');

    let audioCtx = null, sizzleGain = null, audioEnabled = false;
    function ensureAudio() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const len = audioCtx.sampleRate * 2;
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() > 0.992 ? (Math.random() * 2 - 1) * 2.4 : (Math.random() * 2 - 1) * 0.25;
        }
        const noise = audioCtx.createBufferSource(); noise.buffer = buf; noise.loop = true;
        const hp = audioCtx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 3400; hp.Q.value = 0.8;
        sizzleGain = audioCtx.createGain(); sizzleGain.gain.value = 0;
        noise.connect(hp); hp.connect(sizzleGain); sizzleGain.connect(audioCtx.destination);
        noise.start();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
    }
    function setSizzleLevel(v) {
      if (!audioEnabled || !sizzleGain || !audioCtx) return;
      sizzleGain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.08);
    }
    function foley(kind) {
      if (!audioEnabled) return;
      try {
        ensureAudio();
        const now = audioCtx.currentTime;
        if (kind === 'drop') {
          const bufSize = Math.floor(audioCtx.sampleRate * 0.085);
          const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < bufSize; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
          const src = audioCtx.createBufferSource(); src.buffer = buf;
          const flt = audioCtx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 2800;
          const g = audioCtx.createGain(); g.gain.value = 0.085;
          src.connect(flt); flt.connect(g); g.connect(audioCtx.destination); src.start(now);
        } else if (kind === 'squeeze') {
          const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
          osc.type = 'triangle'; osc.frequency.setValueAtTime(180, now); osc.frequency.exponentialRampToValueAtTime(360, now + 0.14);
          g.gain.setValueAtTime(0.055, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
          osc.connect(g); g.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.18);
        } else if (kind === 'thump') {
          const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
          osc.type = 'sine'; osc.frequency.setValueAtTime(165, now); osc.frequency.exponentialRampToValueAtTime(62, now + 0.09);
          g.gain.setValueAtTime(0.1, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          osc.connect(g); g.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.11);
        } else if (kind === 'clack') {
          const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
          osc.type = 'sine'; osc.frequency.setValueAtTime(680, now); osc.frequency.exponentialRampToValueAtTime(250, now + 0.055);
          g.gain.setValueAtTime(0.085, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
          osc.connect(g); g.connect(audioCtx.destination); osc.start(now); osc.stop(now + 0.07);
        }
      } catch (_) {}
    }

    const state = {
      size: 8,
      boxQty: 1,
      filling: 'original',
      mixedFillings: false,
      sauce: 'classic',
      scene: opts.defaultScene,
      selectedDrink: 'none',
      showDrink: false,
      specialNote: '',
      mode: 'inspect',
      autoProgress: 0,
      cheeseTopProgress: 0,
      inspectedIndex: -1,
      inspectSpring: { y: 0, vy: 0 },
      pointer: { x: 0.5, y: 0.5, vx: 0, vy: 0, px: 0, py: 0, inside: false, down: false },
      handStrokes: [],
      activeStroke: null,
      splats: [],
      particles: [],
      bonitos: [],
      steam: [],
      counts: { bonito: 0, seaweed: 0, cheese: 0 },
      extraDips: { classic: 0, mild: 0, spicy: 0, garlic: 0, sesame: 0, cheese: 0 }
    };

    let W = 820, H = 540, DPR = Math.min(window.devicePixelRatio || 1, 2);
    let balls = [];

    function showToast(msg) {
      const el = $('[data-role="toast"]');
      el.textContent = msg;
      el.classList.add('is-shown');
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.remove('is-shown'), 2300);
    }

    function computeBalls(preserveFillings) {
      const prevFillings = preserveFillings ? balls.map((b) => b.filling) : [];
      const hasCup = state.showDrink && state.selectedDrink !== 'none' && W > 560;
      const centerRatio = hasCup ? 0.42 : 0.5;
      const cx = W * centerRatio;
      const cy = H * 0.55;
      const scale = Math.min((W * (hasCup ? 0.84 : 0.96)) / 760, H / 520);
      const layouts = {
        4:  { cols: 2, rows: 2, r: 57 * scale, gapX: 122 * scale, gapY: 84 * scale },
        6:  { cols: 3, rows: 2, r: 51 * scale, gapX: 108 * scale, gapY: 78 * scale },
        8:  { cols: 4, rows: 2, r: 45 * scale, gapX: 94 * scale,  gapY: 72 * scale },
        32: { cols: 8, rows: 4, r: 23.5 * scale, gapX: 52 * scale, gapY: 45 * scale }
      };
      const cfg = layouts[state.size] || layouts[8];
      balls = [];
      let id = 0;
      for (let row = 0; row < cfg.rows; row++) {
        for (let col = 0; col < cfg.cols; col++) {
          const persp = 1 + (row - (cfg.rows - 1) / 2) * 0.032;
          const x = cx + (col - (cfg.cols - 1) / 2) * cfg.gapX * persp;
          const y = cy + (row - (cfg.rows - 1) / 2) * cfg.gapY - 6 * scale;
          const rand = seededRand(200 + id * 41);
          const freckles = [];
          const freckleCount = state.size === 32 ? 8 : 15;
          for (let k = 0; k < freckleCount; k++) {
            const ang = rand() * Math.PI * 2;
            const dist = Math.sqrt(rand()) * cfg.r * 0.8;
            freckles.push({ dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist, rad: (1.2 + rand() * 2.5) * scale, alpha: 0.14 + rand() * 0.22 });
          }
          balls.push({ id, x, y, r: cfg.r * persp, row, col, filling: prevFillings[id] || state.filling, dropY: 0, dropVy: 0, squash: 1, freckles });
          id++;
        }
      }
    }

    function addToppingLayer(type, burstCount) {
      if (!balls.length) return;
      if (type === 'cheese') {
        if (state.counts.cheese >= 1) {
          state.counts.cheese = 0;
          state.cheeseTopProgress = 0;
          foley('clack');
          updateUI();
          showToast('Removed Cheese Sauce drizzle');
          return;
        }
        state.counts.cheese = 1;
        state.cheeseTopProgress = 0.02;
        foley('squeeze');
        updateUI();
        showToast('Added golden Cheese Sauce drizzle on top!');
        return;
      }

      if (type === 'bonito') {
        if (state.counts.bonito >= 3) {
          state.counts.bonito = 0;
          state.bonitos = [];
          foley('clack');
          updateUI();
          showToast('Cleared Bonito Flakes (tap to layer 1–3×)');
          return;
        }
        state.counts.bonito += 1;
        const count = burstCount || (state.size === 32 ? 22 : 14);
        const flakeScale = state.size === 32 ? 0.72 : 1;
        for (let i = 0; i < count; i++) {
          const b = balls[Math.floor(Math.random() * balls.length)];
          const ang = Math.random() * Math.PI * 2;
          const dist = Math.sqrt(Math.random()) * b.r * 0.72;
          const tx = b.x + Math.cos(ang) * dist;
          const ty = b.y + Math.sin(ang) * dist * 0.7 - b.r * 0.16;
          state.bonitos.push({
            ballId: b.id, ox: tx - b.x, oy: ty - b.y,
            x: tx + (Math.random() - 0.5) * 44, y: ty - 110 - Math.random() * 85,
            vy: 1.3 + Math.random() * 1.7, settled: false,
            len: (14 + Math.random() * 11) * flakeScale, wid: (6 + Math.random() * 4.5) * flakeScale,
            phase: Math.random() * Math.PI * 2,
            speed: 0.0018 + Math.random() * 0.0012,
            rot: (Math.random() - 0.5) * Math.PI * 2,
            flip: Math.random() > 0.5 ? 1 : -1,
            bandPos: 0.25 + Math.random() * 0.45,
            crinkle: 0.65 + Math.random() * 0.75,
            windX: 0
          });
        }
        foley('drop');
        updateUI();
        return;
      }

      if (type === 'seaweed') {
        if (state.counts.seaweed >= 3) {
          state.counts.seaweed = 0;
          state.particles = state.particles.filter((p) => p.type !== 'seaweed');
          foley('clack');
          updateUI();
          showToast('Cleared Aonori Seaweed (tap to layer 1–3×)');
          return;
        }
        state.counts.seaweed += 1;
        const count = burstCount || (state.size === 32 ? 54 : 30);
        const speckScale = state.size === 32 ? 0.8 : 1;
        for (let i = 0; i < count; i++) {
          const b = balls[Math.floor(Math.random() * balls.length)];
          const ang = Math.random() * Math.PI * 2;
          const dist = Math.sqrt(Math.random()) * b.r * 0.74;
          const tx = b.x + Math.cos(ang) * dist;
          const ty = b.y + Math.sin(ang) * dist * 0.7 - b.r * 0.14;
          state.particles.push({
            type: 'seaweed', ballId: b.id, ox: tx - b.x, oy: ty - b.y,
            x: tx + (Math.random() - 0.5) * 34, y: ty - 95 - Math.random() * 75,
            vy: 1.8 + Math.random() * 2.5, settled: false, rot: Math.random() * Math.PI * 2,
            size: (2.2 + Math.random() * 1.6) * speckScale
          });
        }
        foley('drop');
        updateUI();
      }
    }

    function seedDefaultToppings(optsSeed) {
      const cfg = Object.assign({ bonito: 1, seaweed: 1, cheese: 0 }, optsSeed || {});
      state.particles = [];
      state.bonitos = [];
      state.counts = { bonito: 0, seaweed: 0, cheese: 0 };
      state.cheeseTopProgress = 0;
      for (let i = 0; i < cfg.seaweed; i++) addToppingLayer('seaweed');
      for (let i = 0; i < cfg.bonito; i++) addToppingLayer('bonito');
      if (cfg.cheese > 0) {
        state.counts.cheese = 1;
        state.cheeseTopProgress = 1;
      }
      state.particles.forEach((p) => { p.settled = true; });
      state.bonitos.forEach((p) => { p.settled = true; });
    }

    function initSteam() {
      state.steam = [];
      for (let i = 0; i < 18; i++) {
        state.steam.push({ x: W * (0.2 + Math.random() * 0.48), y: H * (0.35 + Math.random() * 0.25), r: 18 + Math.random() * 28, vy: 0.35 + Math.random() * 0.48, phase: Math.random() * Math.PI * 2 });
      }
    }

    function triggerCookSequence() {
      state.inspectedIndex = -1; state.handStrokes = []; state.splats = []; state.autoProgress = 0;
      balls.forEach((b, idx) => { b.dropY = -260 - Math.min(idx, 12) * 38; b.dropVy = 0; b.squash = 1; });
      const saved = { ...state.counts };
      state.particles = []; state.bonitos = [];
      state.counts = { bonito: 0, seaweed: 0, cheese: 0 };
      state.cheeseTopProgress = 0;
      setSizzleLevel(0.035);
      setTimeout(() => { state.autoProgress = 0.01; foley('squeeze'); }, 650);
      setTimeout(() => {
        for (let c = 0; c < saved.seaweed; c++) addToppingLayer('seaweed');
        for (let c = 0; c < saved.bonito; c++) addToppingLayer('bonito');
        if (saved.cheese > 0) addToppingLayer('cheese');
        setSizzleLevel(0.012);
      }, 1100);
    }

    function drawEnvironment(px, py, time) {
      if (state.scene === 'night') {
        const bg = ctx.createRadialGradient(W * (0.45 + px * 0.08), H * (0.38 + py * 0.08), W * 0.05, W * 0.5, H * 0.52, W * 0.72);
        bg.addColorStop(0, '#482C23'); bg.addColorStop(0.56, '#271612'); bg.addColorStop(1, '#150C0A');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        const orbs = [
          { x: W * 0.14, y: H * 0.16, r: 44, c: 'rgba(255, 168, 96, 0.09)' },
          { x: W * 0.32, y: H * 0.11, r: 32, c: 'rgba(245, 110, 136, 0.08)' },
          { x: W * 0.72, y: H * 0.14, r: 52, c: 'rgba(255, 184, 108, 0.08)' },
          { x: W * 0.88, y: H * 0.2,  r: 36, c: 'rgba(245, 110, 136, 0.07)' }
        ];
        orbs.forEach((o, i) => {
          const ox = o.x - px * (10 + i * 3) + Math.sin(time * 0.001 + i) * 4, oy = o.y - py * 6;
          const g = ctx.createRadialGradient(ox, oy, 2, ox, oy, o.r);
          g.addColorStop(0, o.c); g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ox, oy, o.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = 'rgba(255, 224, 190, 0.032)'; ctx.lineWidth = 1.5;
        for (let y = 38; y < H; y += 36) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.33, y + Math.sin(y) * 5, W * 0.66, y - Math.cos(y) * 5, W, y); ctx.stroke();
        }
      } else {
        const bg = ctx.createRadialGradient(W * (0.45 + px * 0.08), H * (0.32 + py * 0.08), W * 0.05, W * 0.5, H * 0.55, W * 0.75);
        bg.addColorStop(0, '#FFFDF9'); bg.addColorStop(0.62, '#F5E4CF'); bg.addColorStop(1, '#E5CCB0');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(138, 86, 44, 0.065)'; ctx.lineWidth = 1.6;
        for (let y = 38; y < H; y += 34) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(W * 0.35, y + Math.sin(y) * 5, W * 0.68, y - Math.cos(y) * 5, W, y); ctx.stroke();
        }
      }
    }

    function getBoatBounds() {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      balls.forEach((b) => { minX = Math.min(minX, b.x - b.r); maxX = Math.max(maxX, b.x + b.r); minY = Math.min(minY, b.y - b.r); maxY = Math.max(maxY, b.y + b.r); });
      const padX = state.size === 32 ? Math.max(18, W * 0.035) : Math.max(22, W * 0.045);
      const padTop = state.size === 32 ? 12 : 16;
      const padBot = state.size === 32 ? 18 : 26;
      return { bx1: minX - padX, bx2: maxX + padX, by1: minY - padTop, by2: maxY + padBot };
    }

    function drawPaperBoat(px, py, layer) {
      if (!balls.length) return;
      const { bx1, bx2, by1, by2 } = getBoatBounds();
      const cx = (bx1 + bx2) * 0.5;
      const flare = state.size === 32 ? 10 : 16;
      if (layer === 'back') {
        ctx.save();
        ctx.fillStyle = state.scene === 'night' ? 'rgba(0, 0, 0, 0.46)' : 'rgba(68, 36, 16, 0.18)';
        ctx.beginPath(); ctx.ellipse(cx - px * 14, by2 + 13 - py * 7, (bx2 - bx1) * 0.48, 24, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        const backGrad = ctx.createLinearGradient(0, by1, 0, by2);
        backGrad.addColorStop(0, '#C29060'); backGrad.addColorStop(1, '#92643D');
        ctx.fillStyle = backGrad;
        ctx.beginPath();
        ctx.moveTo(bx1 - flare, by1 + 24); ctx.lineTo(bx1 + 20, by1 - 8); ctx.lineTo(bx2 - 20, by1 - 8);
        ctx.lineTo(bx2 + flare, by1 + 24); ctx.lineTo(bx2 - 12, by2); ctx.lineTo(bx1 + 12, by2); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = 'rgba(47, 25, 20, 0.52)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = 'rgba(47, 25, 20, 0.18)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(bx1 + 20, by1 - 8); ctx.lineTo(bx1 + 34, by2 - 10); ctx.moveTo(bx2 - 20, by1 - 8); ctx.lineTo(bx2 - 34, by2 - 10); ctx.stroke();
      } else {
        const frontGrad = ctx.createLinearGradient(0, by2 - 42, 0, by2 + 22);
        frontGrad.addColorStop(0, '#ECC79B'); frontGrad.addColorStop(1, '#CC9B68');
        ctx.fillStyle = frontGrad;
        ctx.beginPath();
        ctx.moveTo(bx1 - flare, by1 + 24); ctx.lineTo(bx1 + 22, by2 - 14); ctx.lineTo(bx2 - 22, by2 - 14);
        ctx.lineTo(bx2 + flare, by1 + 24); ctx.lineTo(bx2 - 8, by2 + 20); ctx.lineTo(bx1 + 8, by2 + 20); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = 'rgba(47, 25, 20, 0.45)'; ctx.lineWidth = 2; ctx.stroke();
        const my = by2 + 4;
        ctx.fillStyle = '#3B2019';
        ctx.beginPath(); ctx.arc(cx - 17, my - 2, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 17, my - 2, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(225, 70, 102, 0.45)';
        ctx.beginPath(); ctx.ellipse(cx - 25, my + 2, 4.4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 25, my + 2, 4.4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3B2019'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(cx, my - 1, 5.8, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
      }
    }

    function drawDrinkCompanion(px, py, time) {
      if (!state.showDrink || state.selectedDrink === 'none' || W <= 560) return;
      const drink = DRINKS[state.selectedDrink];
      if (!drink || !drink.baseTop) return;
      const cx = W * 0.855, cy = H * 0.56, topW = 46, botW = 35, cupH = 128;
      const yTop = cy - cupH * 0.52, yBot = cy + cupH * 0.48, yFoam = yTop + cupH * 0.34;
      ctx.save();
      ctx.fillStyle = state.scene === 'night' ? 'rgba(0,0,0,0.4)' : 'rgba(68,36,16,0.16)';
      ctx.beginPath(); ctx.ellipse(cx - px * 8, yBot + 9, botW + 14, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#F5E4CE'; ctx.strokeStyle = 'rgba(47,25,20,0.35)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, yBot + 5, botW + 10, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.save(); ctx.translate(cx + 12, yTop - 6); ctx.rotate(0.2);
      ctx.fillStyle = drink.straw; ctx.strokeStyle = 'rgba(47,25,20,0.5)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(-5.5, -42, 11, 56, 3); ctx.fill(); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.beginPath(); ctx.moveTo(cx - topW, yTop); ctx.lineTo(cx + topW, yTop); ctx.lineTo(cx + botW, yBot);
      ctx.quadraticCurveTo(cx, yBot + 8, cx - botW, yBot); ctx.closePath(); ctx.clip();
      const baseG = ctx.createLinearGradient(0, yFoam, 0, yBot);
      baseG.addColorStop(0, drink.baseTop); baseG.addColorStop(1, drink.baseBot);
      ctx.fillStyle = baseG; ctx.fillRect(cx - topW - 4, yFoam - 6, (topW + 4) * 2, cupH);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)'; ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)'; ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const ix = cx - 18 + i * 17, iy = yFoam + 22 + Math.sin(time * 0.002 + i * 1.7) * 3;
        ctx.save(); ctx.translate(ix, iy); ctx.rotate(0.25 + i * 0.4);
        ctx.beginPath(); ctx.roundRect(-8, -8, 16, 15, 3.5); ctx.fill(); ctx.stroke(); ctx.restore();
      }
      const foamG = ctx.createLinearGradient(0, yTop - 10, 0, yFoam + 12);
      foamG.addColorStop(0, drink.foamTop); foamG.addColorStop(1, drink.foamBot);
      ctx.fillStyle = foamG;
      ctx.beginPath(); ctx.moveTo(cx - topW - 4, yTop - 10); ctx.lineTo(cx + topW + 4, yTop - 10); ctx.lineTo(cx + topW + 4, yFoam);
      const w1 = Math.sin(time * 0.0025) * 3.5;
      ctx.bezierCurveTo(cx + 18, yFoam + 9 + w1, cx + 4, yFoam - 5 - w1, cx - 12, yFoam + 7 + w1);
      ctx.quadraticCurveTo(cx - 30, yFoam + 11, cx - topW - 4, yFoam + 2); ctx.closePath(); ctx.fill();

      const gloss = ctx.createLinearGradient(cx - topW, 0, cx - topW + 20, 0);
      gloss.addColorStop(0, 'rgba(255,255,255,0.38)'); gloss.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gloss; ctx.fillRect(cx - topW + 4, yTop, 16, cupH);
      ctx.restore();

      ctx.strokeStyle = state.scene === 'night' ? 'rgba(255, 255, 255, 0.55)' : 'rgba(92, 54, 34, 0.34)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(cx - topW, yTop); ctx.lineTo(cx + topW, yTop); ctx.lineTo(cx + botW, yBot);
      ctx.quadraticCurveTo(cx, yBot + 8, cx - botW, yBot); ctx.closePath(); ctx.stroke();

      ctx.fillStyle = state.scene === 'night' ? 'rgba(255,255,255,0.78)' : '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(cx, yTop, topW + 2, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      if (state.scene === 'day') { ctx.strokeStyle = 'rgba(92, 54, 34, 0.28)'; ctx.lineWidth = 1.2; ctx.stroke(); }
      if (drink.garnish === 'strawberry') {
        ctx.fillStyle = '#E13852'; ctx.beginPath(); ctx.arc(cx - 10, yTop - 2, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4C8B45'; ctx.beginPath(); ctx.ellipse(cx - 10, yTop - 9, 5, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      [[-16, 48], [14, 64], [-6, 86], [19, 36]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx, yTop + dy, 1.6, 0, Math.PI * 2); ctx.fill(); });
      ctx.fillStyle = state.scene === 'night' ? 'rgba(24,14,12,0.75)' : 'rgba(255,255,255,0.88)';
      ctx.beginPath(); ctx.roundRect(cx - 60, yBot + 17, 120, 20, 10); ctx.fill();
      ctx.fillStyle = state.scene === 'night' ? '#F7B0BF' : '#C22F50';
      ctx.font = '700 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(drink.label, cx, yBot + 30.5);
      ctx.restore();
    }

    function drawTakoyakiBall(b, px, py, liftY, isCutaway, time) {
      const x = b.x, y = b.y + b.dropY - liftY, r = b.r;
      const sauce = SAUCES[state.sauce] || SAUCES.classic;
      const ballFillKey = b.filling || state.filling;
      const ballFill = FILLINGS[ballFillKey];

      ctx.save();
      const shadowScale = Math.max(0.35, 1 - Math.abs(b.dropY - liftY) / 260);
      ctx.fillStyle = isCutaway ? 'rgba(0,0,0,0.22)' : 'rgba(25, 12, 8, 0.42)';
      ctx.beginPath(); ctx.ellipse(x + 3 - px * 5, b.y + r * 0.72, r * 0.88 * shadowScale, r * 0.34 * shadowScale, 0, 0, Math.PI * 2); ctx.fill();

      ctx.translate(x, y); ctx.scale(2 - b.squash, b.squash); ctx.translate(-x, -y);
      const lightX = x - r * 0.3 + px * r * 0.26, lightY = y - r * 0.34 + py * r * 0.22;
      const grad = ctx.createRadialGradient(lightX, lightY, r * 0.12, x, y, r);
      grad.addColorStop(0, '#FCE094'); grad.addColorStop(0.36, '#EA9F3D'); grad.addColorStop(0.78, '#BD651C'); grad.addColorStop(1, '#7A390D');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();

      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 0.8, 0, Math.PI * 2); ctx.clip();
      b.freckles.forEach((f) => { ctx.fillStyle = `rgba(110, 46, 12, ${f.alpha})`; ctx.beginPath(); ctx.arc(x + f.dx, y + f.dy, f.rad, 0, Math.PI * 2); ctx.fill(); });
      if (!isCutaway) {
        ctx.fillStyle = sauce.glaze; ctx.globalAlpha = 0.89;
        ctx.beginPath(); ctx.moveTo(x - r * 0.92, y - r * 0.1);
        ctx.quadraticCurveTo(x, y - r * 1.15, x + r * 0.92, y - r * 0.1);
        ctx.quadraticCurveTo(x + r * 0.45, y + r * 0.26, x, y + r * 0.06);
        ctx.quadraticCurveTo(x - r * 0.45, y + r * 0.26, x - r * 0.92, y - r * 0.1); ctx.closePath(); ctx.fill();
        ctx.globalAlpha = 0.44; ctx.fillStyle = '#FFF9EE';
        ctx.beginPath(); ctx.ellipse(x - r * 0.28 + px * 6, y - r * 0.46 + py * 4, r * 0.26, r * 0.11, -0.35, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(42, 18, 10, 0.55)'; ctx.lineWidth = state.size === 32 ? 1.2 : 1.6;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();

      if ((state.mode === 'fill' || state.mixedFillings) && !isCutaway && state.size !== 32) {
        ctx.fillStyle = 'rgba(24, 14, 12, 0.82)';
        ctx.beginPath(); ctx.arc(x + r * 0.56, y + r * 0.56, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = ballFill.badgeBg; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(ballFill.short, x + r * 0.56, y + r * 0.57); ctx.textBaseline = 'alphabetic';
      }

      if (isCutaway) {
        if ((ballFillKey === 'chizuyaki' || ballFillKey === 'loaded' || state.counts.cheese > 0) && liftY > 10) {
          const sg = ctx.createLinearGradient(0, y + r * 0.4, 0, b.y + 8);
          sg.addColorStop(0, '#FFE37A'); sg.addColorStop(1, '#F5B82E');
          ctx.fillStyle = sg;
          const sway = Math.sin(time * 0.005) * 3;
          ctx.beginPath(); ctx.moveTo(x - 9, y + r * 0.45);
          ctx.bezierCurveTo(x - 3 + sway, y + liftY * 0.55, x - 4, b.y - 6, x - 6, b.y + 8);
          ctx.lineTo(x + 6, b.y + 8);
          ctx.bezierCurveTo(x + 4, b.y - 6, x + 3 + sway, y + liftY * 0.55, x + 9, y + r * 0.45); ctx.closePath(); ctx.fill();
        }
        const cutR = Math.max(r, 34);
        const inGrad = ctx.createRadialGradient(x, y + 3, 3, x, y + 3, cutR * 0.72);
        inGrad.addColorStop(0, '#FFF8E2'); inGrad.addColorStop(0.75, '#F6D896'); inGrad.addColorStop(1, '#D89A3F');
        ctx.fillStyle = inGrad; ctx.beginPath(); ctx.arc(x, y + 2, cutR * 0.72, 0, Math.PI * 2); ctx.fill();

        if (ballFillKey === 'original' || ballFillKey === 'loaded') {
          ctx.fillStyle = '#D64C6C'; ctx.beginPath(); ctx.arc(x - (ballFillKey === 'loaded' ? 8 : 0), y + 2, cutR * 0.32, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFF2F4';
          ctx.beginPath(); ctx.arc(x - (ballFillKey === 'loaded' ? 11 : 4), y - 2, 3.4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x - (ballFillKey === 'loaded' ? 4 : -4), y + 6, 2.7, 0, Math.PI * 2); ctx.fill();
        }
        if (ballFillKey === 'chizuyaki' || ballFillKey === 'loaded') {
          ctx.fillStyle = '#F8C536'; ctx.beginPath(); ctx.arc(x + (ballFillKey === 'loaded' ? 9 : 0), y + 4, cutR * 0.33, 0, Math.PI * 2); ctx.fill();
        }
        if (ballFillKey === 'kaniyaki') {
          ctx.fillStyle = '#FFF5F3'; ctx.strokeStyle = '#E14E42'; ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.roundRect(x - 14, y - 8, 28, 18, 6); ctx.fill(); ctx.stroke();
        }
        if (ballFillKey === 'veggieyaki') {
          ctx.fillStyle = '#987255'; ctx.beginPath(); ctx.arc(x, y + 2, 12, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#E8D5C0'; ctx.fillRect(x - 4, y + 2, 8, 8);
          ctx.fillStyle = '#F5C73A';
          ctx.beginPath(); ctx.arc(x - 10, y + 9, 4, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + 10, y + 8, 4, 0, Math.PI * 2); ctx.fill();
        }
        /* Subtle red pickled ginger (beni-shoga) flecks inside every cutaway */
        ctx.fillStyle = '#E14666';
        ctx.beginPath(); ctx.roundRect(x - 14, y - 10, 7, 2.8, 1.4); ctx.fill();
        ctx.beginPath(); ctx.roundRect(x + 7, y - 8, 6.5, 2.6, 1.3); ctx.fill();

        ctx.strokeStyle = '#DEB075'; ctx.lineWidth = 5.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x - cutR * 0.92, y + 5); ctx.lineTo(x + cutR * 2.3, y - cutR * 1.55); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + cutR * 0.85, y + 13); ctx.lineTo(x + cutR * 2.5, y - cutR * 0.95); ctx.stroke();

        const tagW = 210, tagH = 29;
        const tagX = Math.max(tagW / 2 + 10, Math.min(W - tagW / 2 - 10, x));
        const tagY = Math.max(46, y - cutR - 38);
        ctx.fillStyle = 'rgba(24, 14, 12, 0.92)';
        ctx.beginPath(); ctx.roundRect(tagX - tagW / 2, tagY, tagW, tagH, 14.5); ctx.fill();
        ctx.strokeStyle = '#F58CA2'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#FCF4EC'; ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ballFill.coreLabel, tagX, tagY + 19);
      }
      ctx.restore();
    }

    function projectOntoDomes(px, py) {
      let lift = 0;
      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        if (b.id === state.inspectedIndex && state.inspectSpring.y > 8) continue;
        const dx = px - b.x, dy = py - (b.y + b.dropY), d2 = dx * dx + dy * dy;
        if (d2 < b.r * b.r) lift = Math.max(lift, (Math.sqrt(b.r * b.r - d2) / b.r) * (state.size === 32 ? 7 : 11));
      }
      return { x: px, y: py - lift };
    }

    function drawRowRibbon(ribbonStyle, progress, phaseShift, widthMult) {
      if (!balls.length || progress <= 0) return;
      const rows = {};
      balls.forEach((b) => { (rows[b.row] = rows[b.row] || []).push(b); });
      const baseW = state.size === 32 ? 4.2 : 6.2;
      const rw = baseW * widthMult;
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      Object.values(rows).forEach((rowBalls) => {
        if (!rowBalls.length) return;
        const first = rowBalls[0], last = rowBalls[rowBalls.length - 1];
        const startX = first.x - first.r * 0.82, endX = last.x + last.r * 0.82, baseRowY = first.y - first.r * (0.14 - phaseShift * 0.08);
        const samples = state.size === 32 ? 72 : 56, pts = [], waves = rowBalls.length * 2.5;
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          pts.push(projectOntoDomes(startX + (endX - startX) * t, baseRowY + Math.sin(t * Math.PI * waves + phaseShift) * (first.r * 0.34)));
        }
        const count = Math.max(2, Math.floor(pts.length * progress));
        const traceSmooth = (yOff) => {
          ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y + yOff);
          for (let i = 1; i < count - 1; i++) {
            ctx.quadraticCurveTo(pts[i].x, pts[i].y + yOff, (pts[i].x + pts[i + 1].x) * 0.5, (pts[i].y + pts[i + 1].y) * 0.5 + yOff);
          }
          ctx.lineTo(pts[count - 1].x, pts[count - 1].y + yOff);
        };
        ctx.strokeStyle = 'rgba(24, 10, 4, 0.28)'; ctx.lineWidth = rw + 2.2; traceSmooth(2.2); ctx.stroke();
        ctx.strokeStyle = ribbonStyle.ribbon; ctx.lineWidth = rw; traceSmooth(0); ctx.stroke();
        ctx.strokeStyle = ribbonStyle.highlight; ctx.globalAlpha = 0.58; ctx.lineWidth = Math.max(1.2, rw * 0.3); traceSmooth(-1.2); ctx.stroke(); ctx.globalAlpha = 1;
      });
      ctx.restore();
    }

    function drawAutoDrizzle() {
      const sauce = SAUCES[state.sauce] || SAUCES.classic;
      drawRowRibbon(sauce, state.autoProgress, 0, 1);
      if (state.counts.cheese > 0 && state.cheeseTopProgress > 0) {
        drawRowRibbon(CHEESE_RIBBON, state.cheeseTopProgress, 1.35, 0.88);
      }
    }

    function drawHandStrokesAndSplats() {
      state.splats.forEach((sp) => { ctx.fillStyle = sp.color; ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctx.fill(); });
      const list = state.activeStroke ? [...state.handStrokes, state.activeStroke] : state.handStrokes;
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      list.forEach((st) => {
        if (st.points.length < 2) return;
        const s = SAUCES[st.sauceKey] || SAUCES.classic;
        for (let i = 1; i < st.points.length; i++) {
          const p0 = projectOntoDomes(st.points[i - 1].x, st.points[i - 1].y), p1 = projectOntoDomes(st.points[i].x, st.points[i].y);
          const w = st.points[i].w || 6.2;
          ctx.strokeStyle = 'rgba(20, 8, 4, 0.26)'; ctx.lineWidth = w + 2.2; ctx.beginPath(); ctx.moveTo(p0.x, p0.y + 2); ctx.lineTo(p1.x, p1.y + 2); ctx.stroke();
          ctx.strokeStyle = s.ribbon; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          ctx.strokeStyle = s.highlight; ctx.globalAlpha = 0.5; ctx.lineWidth = Math.max(1.2, w * 0.28); ctx.beginPath(); ctx.moveTo(p0.x, p0.y - 1.2); ctx.lineTo(p1.x, p1.y - 1.2); ctx.stroke(); ctx.globalAlpha = 1;
        }
      });
      ctx.restore();
    }

    function drawSqueezeBottleTool() {
      if (state.mode !== 'drizzle' || !state.pointer.inside) return;
      const s = SAUCES[state.sauce] || SAUCES.classic, x = state.pointer.px, y = state.pointer.py;
      const tilt = -0.45 + Math.max(-0.25, Math.min(0.25, state.pointer.vx * 0.015));
      const squeezeScale = state.pointer.down ? 0.88 : 1.0;
      ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
      ctx.fillStyle = s.cap; ctx.strokeStyle = '#2A1510'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-7, -18); ctx.lineTo(7, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-13, -26, 26, 9, 4); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.scale(squeezeScale, 1 + (1 - squeezeScale) * 0.35);
      ctx.fillStyle = s.bottleBody; ctx.beginPath(); ctx.roundRect(-18, -86, 36, 61, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.fillRect(-17, -64, 34, 16);
      ctx.fillStyle = '#2F1914'; ctx.font = '800 8px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('HACHI', 0, -53);
      ctx.restore(); ctx.restore();
    }

    function updateAndDrawToppings(time) {
      state.particles.forEach((p) => {
        const b = balls[p.ballId] || balls[0]; if (!b) return;
        const targetX = b.x + p.ox, targetY = b.y + b.dropY + p.oy;
        if (!p.settled) { p.vy += 0.45; p.y += p.vy; p.x += (targetX - p.x) * 0.09; p.rot += 0.08; if (p.y >= targetY) { p.y = targetY; p.x = targetX; p.settled = true; } }
        else { p.x = targetX; p.y = targetY; }
        if (b.id === state.inspectedIndex && state.inspectSpring.y > 8) return;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        if (p.type === 'seaweed') { ctx.fillStyle = '#2F6B36'; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.75); }
        ctx.restore();
      });

      state.bonitos.forEach((f) => {
        const b = balls[f.ballId] || balls[0]; if (!b) return;
        const targetX = b.x + f.ox, targetY = b.y + b.dropY + f.oy;
        if (!f.settled) { f.vy += 0.16; f.y += Math.min(f.vy, 3.4); f.x += (targetX - f.x) * 0.06 + Math.sin(time * 0.004 + f.phase) * 0.6; if (f.y >= targetY) { f.y = targetY; f.x = targetX; f.settled = true; } }
        else { f.x = targetX; f.y = targetY; }
        if (b.id === state.inspectedIndex && state.inspectSpring.y > 8) return;
        if (state.pointer.inside) {
          const dx = f.x - state.pointer.px, dy = f.y - state.pointer.py;
          if (dx * dx + dy * dy < 7600) f.windX += state.pointer.vx * 0.032;
        }
        f.windX *= 0.94;

        const ph = time * f.speed + f.phase;
        const wave = Math.sin(ph);
        const wave2 = Math.cos(ph * 0.68 + f.phase * 1.4);
        const smoothLift = (0.5 - 0.5 * Math.cos(ph)) * 3.1;
        const flex = wave * 3.8 + f.windX * 0.3;
        const L = f.len, Wf = f.wid;

        ctx.save();
        ctx.translate(f.x + f.windX, f.y - smoothLift);
        ctx.rotate(f.rot + wave * 0.13 + f.windX * 0.025);
        ctx.scale(1, f.flip);

        const traceFlake = (yOff) => {
          const leftY = -flex * 0.85 + yOff, rightY = -flex * 0.55 + wave2 * 2.0 + yOff;
          ctx.beginPath(); ctx.moveTo(-L, leftY);
          ctx.bezierCurveTo(-L * 0.55, -Wf * 1.15 * f.crinkle + yOff, -L * 0.12, -Wf * 0.35 + yOff, L * 0.25, -Wf * 0.95 + yOff);
          ctx.bezierCurveTo(L * 0.62, -Wf * 1.2 + yOff, L * 0.88, rightY - Wf * 0.35, L, rightY);
          ctx.bezierCurveTo(L * 0.72, rightY + Wf * 0.65, L * 0.28, Wf * 0.15 + yOff, -L * 0.08, Wf * 0.75 + yOff);
          ctx.bezierCurveTo(-L * 0.45, Wf * 0.95 + yOff, -L * 0.78, leftY + Wf * 0.55, -L, leftY);
          ctx.closePath();
        };
        ctx.fillStyle = 'rgba(28, 12, 6, 0.24)'; traceFlake(3.2 + smoothLift * 0.35); ctx.fill();
        const grad = ctx.createLinearGradient(0, -Wf, 0, Wf);
        grad.addColorStop(0, 'rgba(255, 240, 224, 0.88)'); grad.addColorStop(f.bandPos, 'rgba(241, 198, 165, 0.9)');
        grad.addColorStop(Math.min(0.95, f.bandPos + 0.22), 'rgba(176, 98, 66, 0.8)'); grad.addColorStop(1, 'rgba(245, 212, 184, 0.84)');
        traceFlake(0); ctx.fillStyle = grad; ctx.fill();

        ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(136, 66, 38, 0.34)'; ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(-L, -Wf * 0.25); ctx.quadraticCurveTo(0, -Wf * 0.55 - flex * 0.15, L, -Wf * 0.15);
        ctx.moveTo(-L * 0.9, Wf * 0.22); ctx.quadraticCurveTo(0, -Wf * 0.05 - flex * 0.12, L * 0.95, Wf * 0.28); ctx.stroke(); ctx.restore();
        traceFlake(0); ctx.strokeStyle = 'rgba(156, 90, 56, 0.52)'; ctx.lineWidth = 0.75; ctx.stroke();
        ctx.restore();
      });
    }

    function updateAndDrawSteam(time) {
      ctx.save();
      const steamTint = state.scene === 'night' ? '255, 245, 232' : '255, 255, 255';
      const mult = state.scene === 'night' ? 0.088 : 0.14;
      state.steam.forEach((s) => {
        s.y -= s.vy;
        s.x += Math.sin(time * 0.0014 + s.phase) * 0.4 + (state.pointer.inside ? state.pointer.vx * 0.014 : 0);
        if (s.y < H * 0.05) { s.y = H * (0.44 + Math.random() * 0.14); s.x = W * (0.18 + Math.random() * 0.48); }
        const life = Math.max(0, Math.min(1, (s.y - H * 0.05) / (H * 0.42)));
        const g = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, s.r);
        g.addColorStop(0, `rgba(${steamTint}, ${Math.sin(life * Math.PI) * mult})`);
        g.addColorStop(1, `rgba(${steamTint}, 0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    }

    let rafId = null;
    function renderFrame(time) {
      const t = time || 0;
      const px = (state.pointer.x - 0.5) * 2, py = (state.pointer.y - 0.5) * 2;
      balls.forEach((b) => {
        if (b.dropY < 0 || Math.abs(b.dropVy) > 0.05) {
          b.dropVy += 0.95; b.dropY += b.dropVy;
          if (b.dropY >= 0) { b.dropY = 0; if (Math.abs(b.dropVy) > 2.2) { b.squash = 0.84; foley('thump'); } b.dropVy *= -0.28; if (Math.abs(b.dropVy) < 0.6) b.dropVy = 0; }
        }
        b.squash += (1 - b.squash) * 0.18;
      });
      if (state.autoProgress > 0 && state.autoProgress < 1) state.autoProgress = Math.min(1, state.autoProgress + 0.032);
      if (state.counts.cheese > 0 && state.cheeseTopProgress > 0 && state.cheeseTopProgress < 1) {
        state.cheeseTopProgress = Math.min(1, state.cheeseTopProgress + 0.036);
      }
      const targetLift = state.inspectedIndex >= 0 ? 64 : 0;
      state.inspectSpring.vy = (state.inspectSpring.vy + (targetLift - state.inspectSpring.y) * 0.16) * 0.72;
      state.inspectSpring.y += state.inspectSpring.vy;

      drawEnvironment(px, py, t);
      drawDrinkCompanion(px, py, t);
      drawPaperBoat(px, py, 'back');
      balls.forEach((b) => { if (b.id !== state.inspectedIndex) drawTakoyakiBall(b, px, py, 0, false, t); });
      drawAutoDrizzle();
      drawHandStrokesAndSplats();
      updateAndDrawToppings(t);
      drawPaperBoat(px, py, 'front');
      if (state.inspectedIndex >= 0 && balls[state.inspectedIndex]) {
        drawTakoyakiBall(balls[state.inspectedIndex], px, py, Math.max(0, state.inspectSpring.y), true, t);
      }
      updateAndDrawSteam(t);
      drawSqueezeBottleTool();
      state.pointer.vx *= 0.84; state.pointer.vy *= 0.84;
      rafId = requestAnimationFrame(renderFrame);
    }

    function resizeCanvas(preserve) {
      const rect = viewport.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 40) return;
      W = Math.max(300, rect.width); H = Math.max(250, rect.height);
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      computeBalls(preserve !== false);
    }

    function getCanvasPt(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function hitTestBall(pt) {
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        if (Math.hypot(pt.x - b.x, pt.y - (b.y + b.dropY)) <= b.r * 1.12) return b;
      }
      return null;
    }

    canvas.addEventListener('pointermove', (e) => {
      const pt = getCanvasPt(e);
      state.pointer.vx = pt.x - state.pointer.px; state.pointer.vy = pt.y - state.pointer.py;
      state.pointer.px = pt.x; state.pointer.py = pt.y;
      state.pointer.x = Math.max(0, Math.min(1, pt.x / W)); state.pointer.y = Math.max(0, Math.min(1, pt.y / H));
      state.pointer.inside = true;
      if (state.mode === 'drizzle' && state.pointer.down && state.activeStroke) {
        const pts = state.activeStroke.points, prev = pts[pts.length - 1];
        const dist = prev ? Math.hypot(pt.x - prev.x, pt.y - prev.y) : 99;
        if (dist > 3.5) {
          const targetW = Math.max(3.6, Math.min(9.8, 9.2 - dist * 0.16));
          pts.push({ x: pt.x, y: pt.y, w: prev ? prev.w * 0.55 + targetW * 0.45 : 6.5 });
          if (Math.random() > 0.88) state.splats.push({ x: pt.x + (Math.random() - 0.5) * 18, y: pt.y + (Math.random() - 0.5) * 18, r: 1.4 + Math.random() * 2.2, color: (SAUCES[state.sauce] || SAUCES.classic).ribbon });
        }
      }
    });

    canvas.addEventListener('pointerleave', () => {
      state.pointer.inside = false;
      if (state.activeStroke) {
        if (state.activeStroke.points.length > 1) state.handStrokes.push(state.activeStroke);
        state.activeStroke = null; state.pointer.down = false; updateUI();
      }
    });

    canvas.addEventListener('pointerdown', (e) => {
      const pt = getCanvasPt(e);
      state.pointer.px = pt.x; state.pointer.py = pt.y; state.pointer.inside = true; state.pointer.down = true;
      if (state.mode === 'drizzle') {
        state.activeStroke = { sauceKey: state.sauce, points: [{ x: pt.x, y: pt.y, w: 7.2 }] };
        state.splats.push({ x: pt.x + 6, y: pt.y + 4, r: 2.2, color: (SAUCES[state.sauce] || SAUCES.classic).ribbon });
        foley('squeeze');
      } else if (state.mode === 'fill') {
        const hit = hitTestBall(pt);
        if (hit) { hit.filling = state.filling; hit.squash = 0.86; state.mixedFillings = balls.some((b) => b.filling !== balls[0].filling); foley('thump'); updateUI(); }
      } else if (state.mode === 'inspect') {
        const hit = hitTestBall(pt), hitId = hit ? hit.id : -1;
        state.inspectedIndex = state.inspectedIndex === hitId ? -1 : hitId;
        state.inspectSpring.vy = 4; foley('clack');
      }
    });

    window.addEventListener('pointerup', () => {
      state.pointer.down = false;
      if (state.activeStroke) {
        if (state.activeStroke.points.length > 1) state.handStrokes.push(state.activeStroke);
        state.activeStroke = null; updateUI();
      }
    });

    function getOrderParts() {
      const s = SAUCES[state.sauce] || SAUCES.classic;
      const tally = {};
      balls.forEach((b) => { tally[b.filling] = (tally[b.filling] || 0) + 1; });
      const uniqueKeys = Object.keys(tally);
      const isMixed = uniqueKeys.length > 1;
      const fillingSummary = isMixed
        ? uniqueKeys.map((k) => `${tally[k]}× ${FILLINGS[k].name}`).join(' + ')
        : FILLINGS[state.filling].name;

      const tops = [];
      if (state.counts.bonito > 0) tops.push(`Bonito Flakes (${state.counts.bonito}×)`);
      if (state.counts.seaweed > 0) tops.push(`Aonori Seaweed (${state.counts.seaweed}×)`);
      if (state.counts.cheese > 0) tops.push('+ Cheese Sauce on top');

      const dips = EXTRA_DIPS
        .filter((d) => (state.extraDips[d.id] || 0) > 0)
        .map((d) => `${state.extraDips[d.id]}× ${d.name}`);

      const drinkObj = state.selectedDrink !== 'none' ? DRINKS[state.selectedDrink] : null;
      const note = state.specialNote.trim();

      return {
        boxLabel: `${state.boxQty} × ${state.size}-pc ${state.size === 32 ? 'Party Pack' : 'Box'} (${fillingSummary})`,
        sauceLabel: state.handStrokes.length ? `${s.name} + Hand-Squeezed` : s.name,
        toppingsLabel: tops.length ? tops.join(', ') : 'No toppings',
        dipsLabel: dips.length ? dips.join(', ') : '',
        drinkLabel: drinkObj ? drinkObj.name : '',
        note
      };
    }

    function getTicketSummary() {
      const p = getOrderParts();
      const parts = [p.boxLabel, p.sauceLabel, p.toppingsLabel];
      if (p.dipsLabel) parts.push(`Extra Dips: ${p.dipsLabel}`);
      if (p.note) parts.push(`Note: ${p.note}`);
      if (p.drinkLabel) parts.push(`Drink: ${p.drinkLabel}`);
      return parts.join(' · ');
    }

    function getOrderDetailsText() {
      const p = getOrderParts();
      const lines = [
        `• Box: ${p.boxLabel}`,
        `• Sauce: ${p.sauceLabel}`,
        `• Toppings: ${p.toppingsLabel}`
      ];
      if (p.dipsLabel) lines.push(`• Extra Dips: ${p.dipsLabel}`);
      if (p.note) lines.push(`• Half & Half / Note: ${p.note}`);
      if (p.drinkLabel) lines.push(`• Drink: ${p.drinkLabel}`);
      return lines.join('\n');
    }

    function updateUI() {
      const s = SAUCES[state.sauce] || SAUCES.classic;
      const tally = {};
      balls.forEach((b) => { tally[b.filling] = (tally[b.filling] || 0) + 1; });
      const uniqueKeys = Object.keys(tally);
      state.mixedFillings = uniqueKeys.length > 1;

      const qtyPrefix = state.boxQty > 1 ? `${state.boxQty} × ` : '';
      $('[data-role="hud-box"]').textContent = `${qtyPrefix}${state.size}-Piece ${state.size === 32 ? 'Party Pack' : 'Boat'}`;
      $('[data-role="hud-filling"]').textContent = state.mixedFillings ? 'Custom Mixed Box' : FILLINGS[state.filling].name;
      $('[data-role="qty-val"]').textContent = String(state.boxQty);

      /* Topping counters (3x bonito, 3x seaweed, 1x cheese) */
      const maxMap = { bonito: 3, seaweed: 3, cheese: 1 };
      Object.keys(maxMap).forEach((k) => {
        const cnt = state.counts[k] || 0;
        const el = $(`[data-cnt="${k}"]`);
        if (el) el.textContent = `${cnt}/${maxMap[k]}`;
        const btn = $(`[data-drop="${k}"]`);
        if (btn) btn.setAttribute('aria-pressed', String(cnt > 0));
      });

      /* Extra dip quantities */
      EXTRA_DIPS.forEach((d) => {
        const qty = state.extraDips[d.id] || 0;
        const qEl = $(`[data-dip-qty="${d.id}"]`);
        if (qEl) qEl.textContent = String(qty);
        const row = $(`[data-dip-row="${d.id}"]`);
        if (row) row.classList.toggle('is-active', qty > 0);
      });

      /* Tuned Flavor Profile Radar */
      let avgU = 0, avgR = 0, avgH = 0, avgF = 0;
      balls.forEach((b) => { const bf = FILLINGS[b.filling]; avgU += bf.umami; avgR += bf.rich; avgH += bf.heat; avgF += bf.fresh; });
      const n = Math.max(1, balls.length);
      const umami = Math.min(100, Math.round(avgU / n + s.umami + state.counts.bonito * 4 + state.counts.seaweed * 2 + (state.counts.cheese ? 2 : 0)));
      const rich  = Math.min(100, Math.round(avgR / n + s.rich + (state.counts.bonito ? 2 : 0) + (state.counts.cheese ? 6 : 0) + (state.handStrokes.length ? 2 : 0)));
      const heat  = Math.min(100, Math.round(avgH / n + s.heat));
      const fresh = Math.min(100, Math.round(avgF / n + s.fresh + Math.min(2, state.counts.seaweed) * 4));

      $('[data-role="stat-umami"]').textContent = umami;
      $('[data-role="stat-rich"]').textContent = rich;
      $('[data-role="stat-heat"]').textContent = heat;
      $('[data-role="stat-fresh"]').textContent = fresh;
      const rMax = 48;
      $('[data-role="radar-poly"]').setAttribute('points',
        `65,${(65 - (umami / 100) * rMax).toFixed(1)} ${(65 + (rich / 100) * rMax).toFixed(1)},65 65,${(65 + (heat / 100) * rMax).toFixed(1)} ${(65 - (fresh / 100) * rMax).toFixed(1)},65`
      );

      /* Opt-in Drink Pairing Panel (never auto-selects a drink) */
      const activeDrink = DRINKS[state.selectedDrink] || DRINKS.none;
      $('[data-role="pair-name"]').textContent = activeDrink.name;
      $('[data-role="pair-desc"]').textContent = activeDrink.desc;
      $$('[data-drink]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-drink') === state.selectedDrink));
      });

      const allVeg = balls.every((b) => b.filling === 'veggieyaki') && state.counts.bonito === 0;
      const noSeafood = balls.every((b) => b.filling === 'chizuyaki' || b.filling === 'veggieyaki') && state.counts.bonito === 0;
      $('[data-role="ticket-diet"]').textContent = allVeg ? '🌱 100% Vegetarian' : noSeafood ? '🧀 Seafood-Free' : state.mixedFillings ? '✨ Custom Assorted' : FILLINGS[state.filling].diet;

      $('[data-role="ticket-line"]').textContent = getTicketSummary();

      const showUndo = state.handStrokes.length > 0;
      $('[data-role="undo-stroke"]').style.display = showUndo ? 'inline-flex' : 'none';
      $('[data-role="clear-strokes"]').style.display = showUndo ? 'inline-flex' : 'none';
    }

    function setMode(m) {
      state.mode = m;
      $$('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)));
      viewport.classList.toggle('mode-drizzle', m === 'drizzle');
      viewport.classList.toggle('mode-inspect', m === 'inspect');
      viewport.classList.toggle('mode-fill', m === 'fill');
      if (m !== 'inspect') state.inspectedIndex = -1;
      else if (state.inspectedIndex < 0 && balls.length) { state.inspectedIndex = Math.floor(balls.length / 2); state.inspectSpring.vy = 4; }
      const hint = $('[data-role="hint"]'), sNote = $('[data-role="sauce-note"]'), fNote = $('[data-role="filling-note"]');
      if (m === 'auto') { hint.innerHTML = '<strong>Auto-Chef:</strong> Move cursor to tilt lighting &amp; gently waft bonito shavings!'; sNote.textContent = '3D Dome-Drape Nozzle'; fNote.textContent = 'Applies to Whole Box'; }
      else if (m === 'drizzle') { hint.innerHTML = '<strong>Squeeze Bottle Active:</strong> Drag slowly for thick pooling or whip fast for thin ribbons!'; sNote.textContent = 'Active Squeeze Bottle Color'; fNote.textContent = 'Applies to Whole Box'; }
      else if (m === 'fill') { hint.innerHTML = '<strong>Mix Fillings Active:</strong> Pick a filling on the right, then tap individual balls!'; sNote.textContent = '3D Dome-Drape Nozzle'; fNote.textContent = 'Paint Brush Active!'; }
      else { hint.innerHTML = '<strong>Pick &amp; Bite:</strong> Click any ball to lift with chopsticks &amp; stretch molten cheese!'; sNote.textContent = '3D Dome-Drape Nozzle'; fNote.textContent = 'Applies to Whole Box'; }
      foley('clack'); updateUI();
    }

    function applyPreset(key) {
      state.handStrokes = []; state.splats = []; state.inspectedIndex = -1;
      if (key === 'classic') {
        state.size = 8; state.filling = 'original'; state.sauce = 'classic';
        computeBalls(false); seedDefaultToppings({ bonito: 1, seaweed: 1, cheese: 0 });
      } else if (key === 'mild') {
        state.size = 8; state.filling = 'kaniyaki'; state.sauce = 'mild';
        computeBalls(false); seedDefaultToppings({ bonito: 1, seaweed: 1, cheese: 0 });
      } else if (key === 'spicy') {
        state.size = 8; state.filling = 'loaded'; state.sauce = 'spicy';
        computeBalls(false); seedDefaultToppings({ bonito: 1, seaweed: 1, cheese: 0 });
      } else if (key === 'garlic') {
        state.size = 8; state.filling = 'chizuyaki'; state.sauce = 'garlic';
        computeBalls(false); seedDefaultToppings({ bonito: 0, seaweed: 1, cheese: 1 });
      } else if (key === 'sesame') {
        state.size = 6; state.filling = 'veggieyaki'; state.sauce = 'sesame';
        computeBalls(false); seedDefaultToppings({ bonito: 0, seaweed: 2, cheese: 0 });
      }
      $$('[data-size]').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.getAttribute('data-size')) === state.size)));
      $$('[data-filling]').forEach((x) => x.setAttribute('aria-pressed', String(x.getAttribute('data-filling') === state.filling)));
      $$('[data-sauce]').forEach((x) => x.setAttribute('aria-pressed', String(x.getAttribute('data-sauce') === state.sauce)));
      state.autoProgress = 0.01;
      if (state.counts.cheese > 0) state.cheeseTopProgress = 0.01;
      foley('squeeze'); updateUI();
      showToast(`Loaded ${(SAUCES[state.sauce] || SAUCES.classic).name} combo!`);
    }

    function loadFilling(fillingKey) {
      if (!FILLINGS[fillingKey]) return;
      state.filling = fillingKey;
      $$('[data-filling]').forEach((x) => x.setAttribute('aria-pressed', String(x.getAttribute('data-filling') === fillingKey)));
      balls.forEach((ball) => { ball.filling = fillingKey; });
      state.mixedFillings = false;
      state.autoProgress = 0.01;
      updateUI();
      showToast(`Loaded ${FILLINGS[fillingKey].name} into the Atelier!`);
    }

    function exportOrderCard() {
      const exp = document.createElement('canvas'); exp.width = 920; exp.height = 1060;
      const ectx = exp.getContext('2d');
      ectx.fillStyle = '#FFF9F2'; ectx.fillRect(0, 0, 920, 1060);
      ectx.fillStyle = '#2E1B16'; ectx.fillRect(0, 0, 920, 150);
      ectx.fillStyle = '#F58CA2'; ectx.font = '800 18px -apple-system, sans-serif'; ectx.fillText('HACHI TAKOYAKI · EDMONTON, ALBERTA · SINCE 2021', 54, 58);
      ectx.fillStyle = '#FCF4EC'; ectx.font = '800 40px ui-rounded, -apple-system, sans-serif'; ectx.fillText('My Custom Hachi Order Card', 54, 108);
      ectx.save(); ectx.beginPath(); ectx.roundRect(48, 184, 824, 540, 28); ectx.clip();
      ectx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 48, 184, 824, 540); ectx.restore();
      ectx.fillStyle = '#2F1914'; ectx.font = '800 26px ui-rounded, -apple-system, sans-serif';
      const p = getOrderParts();
      ectx.fillText(p.boxLabel.slice(0, 56), 54, 780);
      ectx.fillStyle = '#6A4C44'; ectx.font = '600 19px -apple-system, sans-serif';
      ectx.fillText(`${p.sauceLabel} · ${p.toppingsLabel}`.slice(0, 74), 54, 818);
      ectx.fillStyle = '#FCE8EC'; ectx.beginPath(); ectx.roundRect(54, 854, 812, 86, 20); ectx.fill();
      ectx.fillStyle = '#E14666'; ectx.font = '800 15px -apple-system, sans-serif';
      ectx.fillText(p.drinkLabel ? 'PAIRED HACHI DRINK' : 'EXTRA DIPS & NOTES', 80, 888);
      ectx.fillStyle = '#2F1914'; ectx.font = '800 22px ui-rounded, -apple-system, sans-serif';
      const footerLine = p.drinkLabel
        ? `${p.drinkLabel}  ·  hachitakoyaki.ca`
        : `${p.dipsLabel || p.note || 'No drink added'}  ·  hachitakoyaki.ca`;
      ectx.fillText(footerLine.slice(0, 62), 80, 922);
      ectx.fillStyle = '#876C65'; ectx.font = '600 18px -apple-system, sans-serif';
      ectx.fillText('Show this card at the Hachi Takoyaki window or DM @hachitakoyaki_yeg', 54, 1005);
      const a = document.createElement('a'); a.download = `hachi-takoyaki-${state.boxQty}x${state.size}pcs-order.png`; a.href = exp.toDataURL('image/png'); a.click();
      foley('clack'); showToast('Saved your Hachi Order Card PNG!');
    }

    $$('[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.getAttribute('data-mode'))));
    $$('[data-preset]').forEach((b) => b.addEventListener('click', () => applyPreset(b.getAttribute('data-preset'))));
    $$('[data-size]').forEach((b) => b.addEventListener('click', () => {
      state.size = Number(b.getAttribute('data-size'));
      $$('[data-size]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      state.inspectedIndex = -1; state.handStrokes = []; state.splats = [];
      const savedCounts = { ...state.counts };
      computeBalls(false);
      seedDefaultToppings(savedCounts);
      state.autoProgress = 0.01;
      if (state.counts.cheese > 0) state.cheeseTopProgress = 0.01;
      foley('clack'); updateUI();
    }));

    $('[data-role="qty-dec"]').addEventListener('click', () => {
      if (state.boxQty > 1) { state.boxQty -= 1; foley('clack'); updateUI(); }
    });
    $('[data-role="qty-inc"]').addEventListener('click', () => {
      if (state.boxQty < 20) { state.boxQty += 1; foley('clack'); updateUI(); }
    });

    $$('[data-filling]').forEach((b) => b.addEventListener('click', () => {
      state.filling = b.getAttribute('data-filling');
      $$('[data-filling]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (state.mode !== 'fill') { balls.forEach((ball) => { ball.filling = state.filling; }); state.mixedFillings = false; }
      foley('clack'); updateUI();
    }));
    $$('[data-sauce]').forEach((b) => b.addEventListener('click', () => {
      state.sauce = b.getAttribute('data-sauce');
      $$('[data-sauce]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (state.mode !== 'drizzle') state.autoProgress = 0.01;
      foley('squeeze'); updateUI();
    }));
    $$('[data-drop]').forEach((b) => b.addEventListener('click', () => addToppingLayer(b.getAttribute('data-drop'))));

    $$('[data-dip-inc]').forEach((b) => b.addEventListener('click', () => {
      const id = b.getAttribute('data-dip-inc');
      state.extraDips[id] = Math.min(10, (state.extraDips[id] || 0) + 1);
      foley('clack'); updateUI();
    }));
    $$('[data-dip-dec]').forEach((b) => b.addEventListener('click', () => {
      const id = b.getAttribute('data-dip-dec');
      state.extraDips[id] = Math.max(0, (state.extraDips[id] || 0) - 1);
      foley('clack'); updateUI();
    }));

    $$('[data-drink]').forEach((b) => b.addEventListener('click', () => {
      const key = b.getAttribute('data-drink');
      if (!DRINKS[key]) return;
      state.selectedDrink = key;
      state.showDrink = key !== 'none';
      computeBalls(true);
      foley('clack');
      updateUI();
    }));

    const noteInput = $('[data-role="special-note"]');
    if (noteInput) {
      noteInput.addEventListener('input', () => {
        state.specialNote = noteInput.value;
        updateUI();
      });
    }

    $('[data-role="scene"]').addEventListener('click', (e) => {
      state.scene = state.scene === 'night' ? 'day' : 'night';
      const isDay = state.scene === 'day';
      root.classList.toggle('is-day', isDay);
      e.currentTarget.setAttribute('aria-pressed', String(isDay));
      e.currentTarget.textContent = isDay ? '☀️ Scene: YEG Market' : '🏮 Scene: Osaka Night';
      foley('clack');
    });
    $('[data-role="cook"]').addEventListener('click', () => { triggerCookSequence(); showToast('Fresh batch sizzling off the griddle!'); });
    $('[data-role="clear-toppings"]').addEventListener('click', () => {
      state.particles = []; state.bonitos = [];
      state.counts = { bonito: 0, seaweed: 0, cheese: 0 };
      state.cheeseTopProgress = 0;
      foley('clack'); updateUI();
    });
    $('[data-role="undo-stroke"]').addEventListener('click', () => { state.handStrokes.pop(); foley('clack'); updateUI(); });
    $('[data-role="clear-strokes"]').addEventListener('click', () => { state.handStrokes = []; state.splats = []; foley('clack'); updateUI(); });
    $('[data-role="replay-auto"]').addEventListener('click', () => {
      state.autoProgress = 0.01;
      if (state.counts.cheese > 0) state.cheeseTopProgress = 0.01;
      foley('squeeze');
    });
    $('[data-role="audio"]').addEventListener('click', (e) => {
      audioEnabled = !audioEnabled;
      e.currentTarget.setAttribute('aria-pressed', String(audioEnabled));
      e.currentTarget.textContent = audioEnabled ? '🔊 Foley FX: On' : '🔇 Foley FX: Off';
      if (audioEnabled) { ensureAudio(); setSizzleLevel(0.012); foley('clack'); } else setSizzleLevel(0);
    });
    $('[data-role="surprise"]').addEventListener('click', () => {
      const presets = ['classic', 'mild', 'spicy', 'garlic', 'sesame'];
      applyPreset(presets[Math.floor(Math.random() * presets.length)]);
    });
    $('[data-role="download"]').addEventListener('click', exportOrderCard);
    $('[data-role="download-top"]').addEventListener('click', exportOrderCard);
    const sq = $('[data-role="send-quote"]');
    if (sq && typeof opts.onSendToQuote === 'function') {
      sq.addEventListener('click', () => {
        foley('clack');
        opts.onSendToQuote(getTicketSummary());
        showToast('Added your custom box to the Catering Quote!');
      });
    }
    const sh = $('[data-role="share"]');
    if (sh) {
      sh.addEventListener('click', () => {
        if (navigator.clipboard) navigator.clipboard.writeText(getTicketSummary()).catch(() => {});
        showToast('Copied custom box order to clipboard!');
      });
    }

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => resizeCanvas(true)) : null;
    if (ro) ro.observe(viewport);
    window.addEventListener('resize', () => resizeCanvas(true));

    resizeCanvas(false);
    initSteam();
    seedDefaultToppings({ bonito: 1, seaweed: 1, cheese: 0 });
    state.autoProgress = 0.01;
    updateUI();
    rafId = requestAnimationFrame(renderFrame);

    return {
      loadFilling,
      applyPreset,
      getTicketSummary,
      getOrderDetailsText,
      resize: () => resizeCanvas(true),
      destroy: () => { if (rafId) cancelAnimationFrame(rafId); if (ro) ro.disconnect(); }
    };
  };
})();
