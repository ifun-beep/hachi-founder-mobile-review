/* ==========================================================================
   Hachi Takoyaki Atelier V3 — Reusable Embeddable Engine Module
   Usage:
     const atelier = window.mountHachiAtelier(document.getElementById('slot'), {
       defaultScene: 'night' | 'day',
       surfaceTheme: 'light' | 'dark' | 'bento',
       quoteBtnLabel: '📋 Use Box in Quote',
       onSendToQuote: (summary) => { ... }
     });
   ========================================================================== */
(function () {
  'use strict';

  const FILLINGS = {
    original:   { short: '🐙', name: 'Original Octopus', diet: 'Seafood · Classic', umami: 90, rich: 66, heat: 12, fresh: 72, coreLabel: 'Tender Diced Octopus', badgeBg: '#D64C6C' },
    chizuyaki:  { short: '🧀', name: 'Chizuyaki',        diet: 'No Seafood · Cheesy', umami: 72, rich: 95, heat: 8,  fresh: 60, coreLabel: 'Molten Stretchy Cheese', badgeBg: '#E6A119' },
    kaniyaki:   { short: '🦀', name: 'Kaniyaki',         diet: 'Seafood · Sweet Crab', umami: 82, rich: 74, heat: 10, fresh: 70, coreLabel: 'Sweet Japanese Crab', badgeBg: '#E25949' },
    veggieyaki: { short: '🍄', name: 'Veggieyaki',       diet: 'Vegetarian Friendly', umami: 78, rich: 62, heat: 10, fresh: 92, coreLabel: 'Mushroom & Sweet Corn', badgeBg: '#588B4E' },
    loaded:     { short: '✨', name: 'Loaded All-In',    diet: 'All-In House Special', umami: 98, rich: 94, heat: 18, fresh: 84, coreLabel: 'Octopus, Crab, Cheese & Corn', badgeBg: '#8652B8' }
  };

  const SAUCES = {
    classic: { name: 'Classic + Mayo', glaze: '#4B1E10', ribbon: '#FFF7DF', shadow: '#D8C59B', highlight: '#FFFFFF', bottleBody: '#FFF6DC', cap: '#E14666', umami: 12, rich: 10, heat: 0,  fresh: 0 },
    mild:    { name: 'Mild Glaze',     glaze: '#7A3818', ribbon: '#FBECC4', shadow: '#C9AE74', highlight: '#FFFFFF', bottleBody: '#F8E3B4', cap: '#C9662B', umami: 8,  rich: 8,  heat: 18, fresh: 0 },
    spicy:   { name: 'Spicy Mayo',     glaze: '#7B1E13', ribbon: '#F2602E', shadow: '#A82F10', highlight: '#FFB494', bottleBody: '#F2602E', cap: '#9E1C10', umami: 10, rich: 10, heat: 72, fresh: 4 },
    wasabi:  { name: 'Creamy Wasabi',  glaze: '#4B1E10', ribbon: '#93C76B', shadow: '#5D8E3C', highlight: '#E1F7CE', bottleBody: '#93C76B', cap: '#3B6D26', umami: 8,  rich: 14, heat: 50, fresh: 22 },
    garlic:  { name: 'Garlic Mayo',    glaze: '#5E2B18', ribbon: '#FBE4A8', shadow: '#CBB06E', highlight: '#FFFDF4', bottleBody: '#FBE4A8', cap: '#B38028', umami: 16, rich: 22, heat: 8,  fresh: 2 },
    cheese:  { name: 'Melted Cheese',  glaze: '#5E2B18', ribbon: '#F9C22B', shadow: '#C48A0E', highlight: '#FFF3B8', bottleBody: '#F9C22B', cap: '#D97214', umami: 10, rich: 28, heat: 5,  fresh: 0 }
  };

  const DRINKS = {
    ube: {
      name: 'Strawberry Ube Cloud',
      desc: 'Velvety purple ube foam balances savory takoyaki glaze & smoky bonito.',
      baseTop: '#F9C2CE', baseBot: '#F28FA5', foamTop: '#9A69C7', foamBot: '#7B4BA8', straw: '#FCE8EC', garnish: 'strawberry'
    },
    matcha: {
      name: 'Strawberry Matcha Cloud',
      desc: 'Cooling strawberry milk + ceremonial matcha cloud foam tames spicy heat.',
      baseTop: '#F9C2CE', baseBot: '#F28FA5', foamTop: '#76A659', foamBot: '#4E7D38', straw: '#E2F2D8', garnish: 'strawberry'
    },
    peach: {
      name: 'Iced Peach Refresher',
      desc: 'Bright, juicy iced peach cuts cleanly through melty cheese & rich mayo.',
      baseTop: '#FFE3B3', baseBot: '#F79A5E', foamTop: '#FFF2D6', foamBot: '#FFD199', straw: '#FFF5E4', garnish: 'peach'
    },
    honeydew: {
      name: 'Honeydew Refresher',
      desc: 'Crisp, garden-fresh chilled honeydew complements sweet corn & mushroom.',
      baseTop: '#E2F7C8', baseBot: '#9BD674', foamTop: '#F4FDE8', foamBot: '#C7ECAB', straw: '#F2FCE8', garnish: 'melon'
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
            <canvas class="hatelier-canvas" data-role="canvas" aria-label="Live procedural 2.5D takoyaki boat and paired drink"></canvas>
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

          <div class="hatelier-presets" aria-label="Chef signature presets">
            <span class="hatelier-presets-lbl">Chef Combos:</span>
            <button class="hatelier-pill" type="button" data-preset="osaka">🐙 Osaka Street Classic</button>
            <button class="hatelier-pill" type="button" data-preset="cheese">🧀 Garlic Cheese Bomb</button>
            <button class="hatelier-pill" type="button" data-preset="volcano">🌶 Spicy Wasabi Volcano</button>
            <button class="hatelier-pill" type="button" data-preset="garden">🌱 100% Veggie Garden</button>
            <button class="hatelier-pill" type="button" data-preset="sampler">✨ Half &amp; Half Sampler</button>
          </div>

          <div class="hatelier-telemetry">
            <div class="hatelier-radar">
              <svg width="112" height="112" viewBox="0 0 130 130" aria-label="Flavor balance radar">
                <polygon points="65,15 115,65 65,115 15,65" fill="none" stroke="currentColor" stroke-opacity="0.16" stroke-width="1"/>
                <polygon points="65,32 98,65 65,98 32,65" fill="none" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>
                <line x1="65" y1="15" x2="65" y2="115" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
                <line x1="15" y1="65" x2="115" y2="65" stroke="currentColor" stroke-opacity="0.14" stroke-width="1"/>
                <polygon data-role="radar-poly" points="65,25 102,65 65,85 28,65" fill="rgba(225,70,102,0.34)" stroke="#E14666" stroke-width="2.2" stroke-linejoin="round"/>
                <text x="65" y="10" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">UMAMI</text>
                <text x="123" y="68" text-anchor="end" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">RICH</text>
                <text x="65" y="126" text-anchor="middle" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">HEAT</text>
                <text x="7" y="68" text-anchor="start" fill="currentColor" opacity="0.7" font-size="8.5" font-weight="700">FRESH</text>
              </svg>
              <div class="hatelier-radar-legend">
                <div class="hatelier-rstat"><span>Umami</span><strong data-role="stat-umami">88</strong></div>
                <div class="hatelier-rstat"><span>Richness</span><strong data-role="stat-rich">74</strong></div>
                <div class="hatelier-rstat"><span>Heat</span><strong data-role="stat-heat">15</strong></div>
                <div class="hatelier-rstat"><span>Fresh</span><strong data-role="stat-fresh">80</strong></div>
              </div>
            </div>

            <div class="hatelier-pairing">
              <div>
                <span class="hatelier-peye">Live Paired Cloud Drink</span>
                <div class="hatelier-ptitle" data-role="pair-name">Strawberry Ube Cloud</div>
                <p class="hatelier-pdesc" data-role="pair-desc">Velvety purple ube foam balances savory takoyaki glaze &amp; smoky bonito.</p>
              </div>
              <button class="hatelier-drink-btn" data-role="show-drink" type="button" aria-pressed="true">🥤 Cup On Table</button>
            </div>
          </div>
        </div>

        <aside class="hatelier-inspector" aria-label="Takoyaki customization controls">
          <div>
            <h3>Craft Your Custom Box</h3>
            <p class="hatelier-intro">Squeeze pressure-reactive ribbons in <strong>Squeeze Bottle</strong> mode, paint balls in <strong>Mix Fillings</strong>, or lift any ball with chopsticks in <strong>Pick &amp; Bite</strong>.</p>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">1. Box Size</span><span class="hatelier-secnote">3D Perspective Boat</span></div>
            <div class="hatelier-chips">
              <button class="hatelier-chip" type="button" data-size="4" aria-pressed="false">4 pcs</button>
              <button class="hatelier-chip" type="button" data-size="6" aria-pressed="false">6 pcs</button>
              <button class="hatelier-chip" type="button" data-size="8" aria-pressed="true">8 pcs Boat</button>
              <button class="hatelier-chip" type="button" data-size="12" aria-pressed="false">12 pcs Feast</button>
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
            <div class="hatelier-sechead"><span class="hatelier-sectitle">3. Squeeze Bottle Sauce</span><span class="hatelier-secnote" data-role="sauce-note">3D Dome-Drape Nozzle</span></div>
            <div class="hatelier-chips">
              <button class="hatelier-chip" type="button" data-sauce="classic" aria-pressed="true"><span class="hatelier-swatch" style="background:#5A2616;"></span>Classic + Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="mild" aria-pressed="false"><span class="hatelier-swatch" style="background:#9C4B21;"></span>Mild Glaze</button>
              <button class="hatelier-chip" type="button" data-sauce="spicy" aria-pressed="false"><span class="hatelier-swatch" style="background:#E64B28;"></span>Spicy Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="wasabi" aria-pressed="false"><span class="hatelier-swatch" style="background:#8DC468;"></span>Creamy Wasabi</button>
              <button class="hatelier-chip" type="button" data-sauce="garlic" aria-pressed="false"><span class="hatelier-swatch" style="background:#F7E0A3;"></span>Garlic Mayo</button>
              <button class="hatelier-chip" type="button" data-sauce="cheese" aria-pressed="false"><span class="hatelier-swatch" style="background:#F7BF2C;"></span>Melted Cheese</button>
            </div>
          </div>

          <div>
            <div class="hatelier-sechead"><span class="hatelier-sectitle">4. Physics Toppings</span><span class="hatelier-secnote">Tap to Drop &amp; Layer!</span></div>
            <div class="hatelier-drops">
              <button class="hatelier-drop" type="button" data-drop="bonito"><span>✨ Dancing Bonito</span><span class="hatelier-dcount" data-cnt="bonito">0</span></button>
              <button class="hatelier-drop" type="button" data-drop="onion"><span>🧅 Green Onions</span><span class="hatelier-dcount" data-cnt="onion">0</span></button>
              <button class="hatelier-drop" type="button" data-drop="seaweed"><span>🌿 Aonori Seaweed</span><span class="hatelier-dcount" data-cnt="seaweed">0</span></button>
              <button class="hatelier-drop" type="button" data-drop="ginger"><span>🌸 Pickled Ginger</span><span class="hatelier-dcount" data-cnt="ginger">0</span></button>
              <button class="hatelier-drop" type="button" data-drop="chili"><span>🌶 Chili Threads</span><span class="hatelier-dcount" data-cnt="chili">0</span></button>
              <button class="hatelier-drop" type="button" data-drop="sesame"><span>🤍 Toasted Sesame</span><span class="hatelier-dcount" data-cnt="sesame">0</span></button>
            </div>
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
      filling: 'original',
      mixedFillings: false,
      sauce: 'classic',
      scene: opts.defaultScene,
      showDrink: true,
      currentDrinkKey: 'ube',
      mode: 'inspect',
      autoProgress: 0,
      inspectedIndex: -1,
      inspectSpring: { y: 0, vy: 0 },
      pointer: { x: 0.5, y: 0.5, vx: 0, vy: 0, px: 0, py: 0, inside: false, down: false },
      handStrokes: [],
      activeStroke: null,
      splats: [],
      particles: [],
      bonitos: [],
      steam: [],
      counts: { bonito: 0, onion: 0, seaweed: 0, ginger: 0, chili: 0, sesame: 0 }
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
      const centerRatio = state.showDrink && W > 560 ? 0.43 : 0.5;
      const cx = W * centerRatio;
      const cy = H * 0.56;
      const scale = Math.min((W * (state.showDrink && W > 560 ? 0.86 : 1)) / 760, H / 520);
      const layouts = {
        4:  { cols: 2, rows: 2, r: 57 * scale, gapX: 122 * scale, gapY: 84 * scale },
        6:  { cols: 3, rows: 2, r: 51 * scale, gapX: 108 * scale, gapY: 78 * scale },
        8:  { cols: 4, rows: 2, r: 45 * scale, gapX: 94 * scale,  gapY: 72 * scale },
        12: { cols: 4, rows: 3, r: 38 * scale, gapX: 84 * scale,  gapY: 58 * scale }
      };
      const cfg = layouts[state.size];
      balls = [];
      let id = 0;
      for (let row = 0; row < cfg.rows; row++) {
        for (let col = 0; col < cfg.cols; col++) {
          const persp = 1 + (row - (cfg.rows - 1) / 2) * 0.04;
          const x = cx + (col - (cfg.cols - 1) / 2) * cfg.gapX * persp;
          const y = cy + (row - (cfg.rows - 1) / 2) * cfg.gapY - 8 * scale;
          const rand = seededRand(200 + id * 41);
          const freckles = [];
          for (let k = 0; k < 15; k++) {
            const ang = rand() * Math.PI * 2;
            const dist = Math.sqrt(rand()) * cfg.r * 0.8;
            freckles.push({ dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist, rad: (1.4 + rand() * 3.1) * scale, alpha: 0.14 + rand() * 0.22 });
          }
          balls.push({ id, x, y, r: cfg.r * persp, row, col, filling: prevFillings[id] || state.filling, dropY: 0, dropVy: 0, squash: 1, freckles });
          id++;
        }
      }
    }

    function spawnTopping(type, burstCount) {
      if (!balls.length) return;
      const count = burstCount || (type === 'bonito' ? 12 : type === 'seaweed' || type === 'sesame' ? 28 : 14);
      state.counts[type] = (state.counts[type] || 0) + 1;
      for (let i = 0; i < count; i++) {
        const b = balls[Math.floor(Math.random() * balls.length)];
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.sqrt(Math.random()) * b.r * 0.72;
        const tx = b.x + Math.cos(ang) * dist;
        const ty = b.y + Math.sin(ang) * dist * 0.7 - b.r * 0.16;
        if (type === 'bonito') {
          state.bonitos.push({
            ballId: b.id, ox: tx - b.x, oy: ty - b.y,
            x: tx + (Math.random() - 0.5) * 44, y: ty - 110 - Math.random() * 85,
            vy: 1.3 + Math.random() * 1.7, settled: false,
            len: 15 + Math.random() * 12, wid: 6.5 + Math.random() * 5,
            phase: Math.random() * Math.PI * 2,
            speed: 0.0018 + Math.random() * 0.0012, // gentler, smoother Version 3+ dance
            rot: (Math.random() - 0.5) * Math.PI * 2,
            flip: Math.random() > 0.5 ? 1 : -1,
            bandPos: 0.25 + Math.random() * 0.45,
            crinkle: 0.65 + Math.random() * 0.75,
            windX: 0
          });
        } else {
          state.particles.push({
            type, ballId: b.id, ox: tx - b.x, oy: ty - b.y,
            x: tx + (Math.random() - 0.5) * 34, y: ty - 95 - Math.random() * 75,
            vy: 1.8 + Math.random() * 2.5, settled: false, rot: Math.random() * Math.PI * 2,
            size: type === 'seaweed' ? 2.2 + Math.random() * 1.6 : type === 'sesame' ? 2.6 + Math.random() * 1.2 : type === 'onion' ? 5.2 + Math.random() * 2.4 : type === 'ginger' ? 7.2 + Math.random() * 3 : 12 + Math.random() * 6
          });
        }
      }
      foley('drop');
      updateUI();
    }

    function seedDefaultToppings() {
      state.particles = []; state.bonitos = [];
      state.counts = { bonito: 0, onion: 0, seaweed: 0, ginger: 0, chili: 0, sesame: 0 };
      spawnTopping('seaweed', 26); spawnTopping('onion', 12); spawnTopping('ginger', 8); spawnTopping('bonito', 18);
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
      balls.forEach((b, idx) => { b.dropY = -280 - idx * 55; b.dropVy = 0; b.squash = 1; });
      const saved = { ...state.counts };
      state.particles = []; state.bonitos = [];
      state.counts = { bonito: 0, onion: 0, seaweed: 0, ginger: 0, chili: 0, sesame: 0 };
      setSizzleLevel(0.035);
      setTimeout(() => { state.autoProgress = 0.01; foley('squeeze'); }, 680);
      setTimeout(() => {
        Object.entries(saved).forEach(([k, cnt]) => { for (let c = 0; c < cnt; c++) spawnTopping(k); });
        setSizzleLevel(0.012);
      }, 1150);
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
      return { bx1: minX - 38, bx2: maxX + 38, by1: minY - 16, by2: maxY + 26 };
    }

    function drawPaperBoat(px, py, layer) {
      if (!balls.length) return;
      const { bx1, bx2, by1, by2 } = getBoatBounds();
      const cx = (bx1 + bx2) * 0.5;
      if (layer === 'back') {
        ctx.save();
        ctx.fillStyle = state.scene === 'night' ? 'rgba(0, 0, 0, 0.46)' : 'rgba(68, 36, 16, 0.18)';
        ctx.beginPath(); ctx.ellipse(cx - px * 14, by2 + 13 - py * 7, (bx2 - bx1) * 0.48, 25, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        const backGrad = ctx.createLinearGradient(0, by1, 0, by2);
        backGrad.addColorStop(0, '#C29060'); backGrad.addColorStop(1, '#92643D');
        ctx.fillStyle = backGrad;
        ctx.beginPath();
        ctx.moveTo(bx1 - 16, by1 + 26); ctx.lineTo(bx1 + 22, by1 - 8); ctx.lineTo(bx2 - 22, by1 - 8);
        ctx.lineTo(bx2 + 16, by1 + 26); ctx.lineTo(bx2 - 12, by2); ctx.lineTo(bx1 + 12, by2); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = 'rgba(47, 25, 20, 0.52)'; ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = 'rgba(47, 25, 20, 0.18)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(bx1 + 22, by1 - 8); ctx.lineTo(bx1 + 36, by2 - 10); ctx.moveTo(bx2 - 22, by1 - 8); ctx.lineTo(bx2 - 36, by2 - 10); ctx.stroke();
      } else {
        const frontGrad = ctx.createLinearGradient(0, by2 - 46, 0, by2 + 24);
        frontGrad.addColorStop(0, '#ECC79B'); frontGrad.addColorStop(1, '#CC9B68');
        ctx.fillStyle = frontGrad;
        ctx.beginPath();
        ctx.moveTo(bx1 - 16, by1 + 26); ctx.lineTo(bx1 + 24, by2 - 14); ctx.lineTo(bx2 - 24, by2 - 14);
        ctx.lineTo(bx2 + 16, by1 + 26); ctx.lineTo(bx2 - 8, by2 + 22); ctx.lineTo(bx1 + 8, by2 + 22); ctx.closePath();
        ctx.fill(); ctx.strokeStyle = 'rgba(47, 25, 20, 0.45)'; ctx.lineWidth = 2; ctx.stroke();
        const my = by2 + 5;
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
      if (!state.showDrink || W <= 560) return;
      const drink = DRINKS[state.currentDrinkKey] || DRINKS.ube;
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
      ctx.fillStyle = state.scene === 'night' ? 'rgba(24,14,12,0.75)' : 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.roundRect(cx - 56, yBot + 17, 112, 20, 10); ctx.fill();
      ctx.fillStyle = state.scene === 'night' ? '#F7B0BF' : '#C22F50';
      ctx.font = '700 10px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Paired Drink', cx, yBot + 30.5);
      ctx.restore();
    }

    function drawTakoyakiBall(b, px, py, liftY, isCutaway, time) {
      const x = b.x, y = b.y + b.dropY - liftY, r = b.r;
      const sauce = SAUCES[state.sauce];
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
      ctx.strokeStyle = 'rgba(42, 18, 10, 0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();

      if ((state.mode === 'fill' || state.mixedFillings) && !isCutaway) {
        ctx.fillStyle = 'rgba(24, 14, 12, 0.82)';
        ctx.beginPath(); ctx.arc(x + r * 0.56, y + r * 0.56, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = ballFill.badgeBg; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(ballFill.short, x + r * 0.56, y + r * 0.57); ctx.textBaseline = 'alphabetic';
      }

      if (isCutaway) {
        if ((ballFillKey === 'chizuyaki' || ballFillKey === 'loaded' || state.sauce === 'cheese') && liftY > 10) {
          const sg = ctx.createLinearGradient(0, y + r * 0.4, 0, b.y + 8);
          sg.addColorStop(0, '#FFE37A'); sg.addColorStop(1, '#F5B82E');
          ctx.fillStyle = sg;
          const sway = Math.sin(time * 0.005) * 3;
          ctx.beginPath(); ctx.moveTo(x - 9, y + r * 0.45);
          ctx.bezierCurveTo(x - 3 + sway, y + liftY * 0.55, x - 4, b.y - 6, x - 6, b.y + 8);
          ctx.lineTo(x + 6, b.y + 8);
          ctx.bezierCurveTo(x + 4, b.y - 6, x + 3 + sway, y + liftY * 0.55, x + 9, y + r * 0.45); ctx.closePath(); ctx.fill();
        }
        const inGrad = ctx.createRadialGradient(x, y + 3, 3, x, y + 3, r * 0.72);
        inGrad.addColorStop(0, '#FFF8E2'); inGrad.addColorStop(0.75, '#F6D896'); inGrad.addColorStop(1, '#D89A3F');
        ctx.fillStyle = inGrad; ctx.beginPath(); ctx.arc(x, y + 2, r * 0.72, 0, Math.PI * 2); ctx.fill();

        if (ballFillKey === 'original' || ballFillKey === 'loaded') {
          ctx.fillStyle = '#D64C6C'; ctx.beginPath(); ctx.arc(x - (ballFillKey === 'loaded' ? 9 : 0), y + 2, r * 0.33, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFF2F4';
          ctx.beginPath(); ctx.arc(x - (ballFillKey === 'loaded' ? 12 : 4), y - 2, 3.8, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x - (ballFillKey === 'loaded' ? 5 : -4), y + 6, 3, 0, Math.PI * 2); ctx.fill();
        }
        if (ballFillKey === 'chizuyaki' || ballFillKey === 'loaded') {
          ctx.fillStyle = '#F8C536'; ctx.beginPath(); ctx.arc(x + (ballFillKey === 'loaded' ? 10 : 0), y + 4, r * 0.34, 0, Math.PI * 2); ctx.fill();
        }
        if (ballFillKey === 'kaniyaki') {
          ctx.fillStyle = '#FFF5F3'; ctx.strokeStyle = '#E14E42'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(x - 16, y - 9, 32, 20, 7); ctx.fill(); ctx.stroke();
        }
        if (ballFillKey === 'veggieyaki') {
          ctx.fillStyle = '#987255'; ctx.beginPath(); ctx.arc(x, y + 2, 14, Math.PI, 0); ctx.fill();
          ctx.fillStyle = '#E8D5C0'; ctx.fillRect(x - 4.5, y + 2, 9, 9);
          ctx.fillStyle = '#F5C73A';
          ctx.beginPath(); ctx.arc(x - 12, y + 10, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x + 12, y + 9, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = '#DEB075'; ctx.lineWidth = 5.8; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x - r * 0.92, y + 5); ctx.lineTo(x + r * 2.4, y - r * 1.65); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + r * 0.85, y + 13); ctx.lineTo(x + r * 2.6, y - r * 1.05); ctx.stroke();

        const tagW = 204, tagH = 29;
        const tagY = Math.max(46, y - r - 40);
        ctx.fillStyle = 'rgba(24, 14, 12, 0.92)';
        ctx.beginPath(); ctx.roundRect(x - tagW / 2, tagY, tagW, tagH, 14.5); ctx.fill();
        ctx.strokeStyle = '#F58CA2'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#FCF4EC'; ctx.font = '700 11.5px -apple-system, BlinkMacSystemFont, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ballFill.coreLabel, x, tagY + 19);
      }
      ctx.restore();
    }

    function projectOntoDomes(px, py) {
      let lift = 0;
      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        if (b.id === state.inspectedIndex && state.inspectSpring.y > 8) continue;
        const dx = px - b.x, dy = py - (b.y + b.dropY), d2 = dx * dx + dy * dy;
        if (d2 < b.r * b.r) lift = Math.max(lift, (Math.sqrt(b.r * b.r - d2) / b.r) * 11);
      }
      return { x: px, y: py - lift };
    }

    function drawAutoDrizzle() {
      if (!balls.length || state.autoProgress <= 0) return;
      const sauce = SAUCES[state.sauce];
      const rows = {};
      balls.forEach((b) => { (rows[b.row] = rows[b.row] || []).push(b); });
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      Object.values(rows).forEach((rowBalls) => {
        if (!rowBalls.length) return;
        const first = rowBalls[0], last = rowBalls[rowBalls.length - 1];
        const startX = first.x - first.r * 0.82, endX = last.x + last.r * 0.82, baseRowY = first.y - first.r * 0.14;
        const samples = 56, pts = [], waves = rowBalls.length * 2.5;
        for (let i = 0; i <= samples; i++) {
          const t = i / samples;
          pts.push(projectOntoDomes(startX + (endX - startX) * t, baseRowY + Math.sin(t * Math.PI * waves) * (first.r * 0.34)));
        }
        const count = Math.max(2, Math.floor(pts.length * state.autoProgress));
        const traceSmooth = (yOff) => {
          ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y + yOff);
          for (let i = 1; i < count - 1; i++) {
            ctx.quadraticCurveTo(pts[i].x, pts[i].y + yOff, (pts[i].x + pts[i + 1].x) * 0.5, (pts[i].y + pts[i + 1].y) * 0.5 + yOff);
          }
          ctx.lineTo(pts[count - 1].x, pts[count - 1].y + yOff);
        };
        ctx.strokeStyle = 'rgba(24, 10, 4, 0.28)'; ctx.lineWidth = 8.5; traceSmooth(2.4); ctx.stroke();
        ctx.strokeStyle = sauce.ribbon; ctx.lineWidth = 6.2; traceSmooth(0); ctx.stroke();
        ctx.strokeStyle = sauce.highlight; ctx.globalAlpha = 0.58; ctx.lineWidth = 1.9; traceSmooth(-1.4); ctx.stroke(); ctx.globalAlpha = 1;
      });
      ctx.restore();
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
      const s = SAUCES[state.sauce], x = state.pointer.px, y = state.pointer.py;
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
        if (p.type === 'seaweed') { ctx.fillStyle = '#336B3B'; ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.75); }
        else if (p.type === 'sesame') { ctx.fillStyle = '#FFF2D6'; ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2); ctx.fill(); }
        else if (p.type === 'onion') { ctx.fillStyle = '#53A647'; ctx.strokeStyle = '#2B5B25'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        else if (p.type === 'ginger') { ctx.fillStyle = '#E14666'; ctx.beginPath(); ctx.roundRect(-p.size / 2, -2, p.size, 3.8, 2); ctx.fill(); }
        else if (p.type === 'chili') { ctx.strokeStyle = '#DF2E20'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-p.size / 2, 0); ctx.quadraticCurveTo(0, -5, p.size / 2, 1); ctx.stroke(); }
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

        // Smooth C-infinity breathing lift (zero abrupt bounces)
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
      W = Math.max(320, rect.width); H = Math.max(260, rect.height);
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
        if (Math.hypot(pt.x - b.x, pt.y - (b.y + b.dropY)) <= b.r * 1.08) return b;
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
          if (Math.random() > 0.88) state.splats.push({ x: pt.x + (Math.random() - 0.5) * 18, y: pt.y + (Math.random() - 0.5) * 18, r: 1.4 + Math.random() * 2.2, color: SAUCES[state.sauce].ribbon });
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
        state.splats.push({ x: pt.x + 6, y: pt.y + 4, r: 2.2, color: SAUCES[state.sauce].ribbon });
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

    function getTicketSummary() {
      return $('[data-role="ticket-line"]').textContent;
    }

    function updateUI() {
      const s = SAUCES[state.sauce];
      const tally = {};
      balls.forEach((b) => { tally[b.filling] = (tally[b.filling] || 0) + 1; });
      const uniqueKeys = Object.keys(tally);
      state.mixedFillings = uniqueKeys.length > 1;
      const fillingSummary = state.mixedFillings
        ? uniqueKeys.map((k) => `${tally[k]}× ${FILLINGS[k].name}`).join(' + ')
        : FILLINGS[state.filling].name;

      $('[data-role="hud-box"]').textContent = `${state.size}-Piece Boat`;
      $('[data-role="hud-filling"]').textContent = state.mixedFillings ? 'Custom Mixed Box' : FILLINGS[state.filling].name;

      Object.keys(state.counts).forEach((k) => { const el = $(`[data-cnt="${k}"]`); if (el) el.textContent = state.counts[k]; });

      let avgU = 0, avgR = 0, avgH = 0, avgF = 0;
      balls.forEach((b) => { const bf = FILLINGS[b.filling]; avgU += bf.umami; avgR += bf.rich; avgH += bf.heat; avgF += bf.fresh; });
      const n = Math.max(1, balls.length);
      const umami = Math.min(100, Math.round(avgU / n + s.umami + (state.counts.bonito ? 8 : 0) + (state.counts.seaweed ? 4 : 0)));
      const rich  = Math.min(100, Math.round(avgR / n + s.rich + (state.handStrokes.length ? 6 : 0)));
      const heat  = Math.min(100, Math.round(avgH / n + s.heat + (state.counts.chili ? 22 : 0)));
      const fresh = Math.min(100, Math.round(avgF / n + s.fresh + (state.counts.onion ? 10 : 0) + (state.counts.ginger ? 8 : 0)));

      $('[data-role="stat-umami"]').textContent = umami;
      $('[data-role="stat-rich"]').textContent = rich;
      $('[data-role="stat-heat"]').textContent = heat;
      $('[data-role="stat-fresh"]').textContent = fresh;
      const rMax = 48;
      $('[data-role="radar-poly"]').setAttribute('points',
        `65,${(65 - (umami / 100) * rMax).toFixed(1)} ${(65 + (rich / 100) * rMax).toFixed(1)},65 65,${(65 + (heat / 100) * rMax).toFixed(1)} ${(65 - (fresh / 100) * rMax).toFixed(1)},65`
      );

      let dKey = 'ube';
      if (heat >= 55) dKey = 'matcha';
      else if (rich >= 90) dKey = 'peach';
      else if (uniqueKeys.length === 1 && uniqueKeys[0] === 'veggieyaki') dKey = 'honeydew';
      state.currentDrinkKey = dKey;
      $('[data-role="pair-name"]').textContent = DRINKS[dKey].name;
      $('[data-role="pair-desc"]').textContent = DRINKS[dKey].desc;

      const allVeg = balls.every((b) => b.filling === 'veggieyaki') && state.counts.bonito === 0;
      const noSeafood = balls.every((b) => b.filling === 'chizuyaki' || b.filling === 'veggieyaki') && state.counts.bonito === 0;
      $('[data-role="ticket-diet"]').textContent = allVeg ? '🌱 100% Vegetarian' : noSeafood ? '🧀 Seafood-Free' : state.mixedFillings ? '✨ Custom Assorted' : FILLINGS[state.filling].diet;

      const activeTops = Object.entries(state.counts).filter(([, c]) => c > 0).map(([k]) => ({
        bonito: 'Bonito', onion: 'Green Onion', seaweed: 'Seaweed', ginger: 'Ginger', chili: 'Chili Threads', sesame: 'Sesame'
      }[k]));
      const drizzleNote = state.handStrokes.length ? `${s.name} + Hand-Squeezed Art` : s.name;
      $('[data-role="ticket-line"]').textContent = `${state.size}-pc (${fillingSummary}) · ${drizzleNote} · ${activeTops.length ? activeTops.join(', ') : 'No toppings'} · Paired w/ ${DRINKS[dKey].name}`;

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
      if (key === 'osaka') { state.size = 8; state.filling = 'original'; state.sauce = 'classic'; computeBalls(false); seedDefaultToppings(); }
      else if (key === 'cheese') { state.size = 8; state.filling = 'chizuyaki'; state.sauce = 'garlic'; computeBalls(false); state.particles = []; state.bonitos = []; state.counts = { bonito: 0, onion: 0, seaweed: 0, ginger: 0, chili: 0, sesame: 0 }; spawnTopping('onion', 16); spawnTopping('seaweed', 24); spawnTopping('sesame', 24); state.particles.forEach((p) => { p.settled = true; }); }
      else if (key === 'volcano') { state.size = 8; state.filling = 'loaded'; state.sauce = 'spicy'; computeBalls(false); seedDefaultToppings(); spawnTopping('chili', 18); state.particles.forEach((p) => { p.settled = true; }); }
      else if (key === 'garden') { state.size = 6; state.filling = 'veggieyaki'; state.sauce = 'wasabi'; computeBalls(false); state.particles = []; state.bonitos = []; state.counts = { bonito: 0, onion: 0, seaweed: 0, ginger: 0, chili: 0, sesame: 0 }; spawnTopping('onion', 16); spawnTopping('seaweed', 26); spawnTopping('ginger', 12); spawnTopping('sesame', 22); state.particles.forEach((p) => { p.settled = true; }); }
      else if (key === 'sampler') { state.size = 8; state.sauce = 'classic'; computeBalls(false); const cycle = ['original', 'chizuyaki', 'kaniyaki', 'veggieyaki']; balls.forEach((b, i) => { b.filling = cycle[i % 4]; }); state.mixedFillings = true; seedDefaultToppings(); }
      $$('[data-size]').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.getAttribute('data-size')) === state.size)));
      $$('[data-filling]').forEach((x) => x.setAttribute('aria-pressed', String(x.getAttribute('data-filling') === state.filling)));
      $$('[data-sauce]').forEach((x) => x.setAttribute('aria-pressed', String(x.getAttribute('data-sauce') === state.sauce)));
      state.autoProgress = 0.01; foley('squeeze'); updateUI(); showToast('Loaded Chef Signature Combo!');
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
      ectx.fillStyle = '#F58CA2'; ectx.font = '800 18px -apple-system, sans-serif'; ectx.fillText('HACHI TAKOYAKI · EDMONTON, ALBERTA', 54, 58);
      ectx.fillStyle = '#FCF4EC'; ectx.font = '800 40px ui-rounded, -apple-system, sans-serif'; ectx.fillText('My Custom Hachi Order Card', 54, 108);
      ectx.save(); ectx.beginPath(); ectx.roundRect(48, 184, 824, 540, 28); ectx.clip();
      ectx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 48, 184, 824, 540); ectx.restore();
      ectx.fillStyle = '#2F1914'; ectx.font = '800 27px ui-rounded, -apple-system, sans-serif';
      ectx.fillText(`${state.size}-Piece ${state.mixedFillings ? 'Custom Mixed Box' : FILLINGS[state.filling].name}`, 54, 780);
      ectx.fillStyle = '#6A4C44'; ectx.font = '600 20px -apple-system, sans-serif';
      ectx.fillText(getTicketSummary().slice(0, 74), 54, 820);
      ectx.fillStyle = '#FCE8EC'; ectx.beginPath(); ectx.roundRect(54, 854, 812, 86, 20); ectx.fill();
      ectx.fillStyle = '#E14666'; ectx.font = '800 15px -apple-system, sans-serif'; ectx.fillText('PAIRED HACHI DRINK', 80, 888);
      ectx.fillStyle = '#2F1914'; ectx.font = '800 24px ui-rounded, -apple-system, sans-serif';
      ectx.fillText(DRINKS[state.currentDrinkKey].name + '  ·  hachitakoyaki.ca', 80, 922);
      ectx.fillStyle = '#876C65'; ectx.font = '600 18px -apple-system, sans-serif';
      ectx.fillText('Show this card at the Hachi Takoyaki truck window · @hachitakoyaki_yeg', 54, 1005);
      const a = document.createElement('a'); a.download = `hachi-takoyaki-${state.size}pcs-order.png`; a.href = exp.toDataURL('image/png'); a.click();
      foley('clack'); showToast('Saved your Hachi Order Card PNG!');
    }

    $$('[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.getAttribute('data-mode'))));
    $$('[data-preset]').forEach((b) => b.addEventListener('click', () => applyPreset(b.getAttribute('data-preset'))));
    $$('[data-size]').forEach((b) => b.addEventListener('click', () => {
      state.size = Number(b.getAttribute('data-size'));
      $$('[data-size]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      state.inspectedIndex = -1; state.handStrokes = []; state.splats = [];
      computeBalls(false); seedDefaultToppings(); state.autoProgress = 0.01; foley('clack'); updateUI();
    }));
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
    $$('[data-drop]').forEach((b) => b.addEventListener('click', () => spawnTopping(b.getAttribute('data-drop'))));

    $('[data-role="scene"]').addEventListener('click', (e) => {
      state.scene = state.scene === 'night' ? 'day' : 'night';
      const isDay = state.scene === 'day';
      root.classList.toggle('is-day', isDay);
      e.currentTarget.setAttribute('aria-pressed', String(isDay));
      e.currentTarget.textContent = isDay ? '☀️ Scene: YEG Market' : '🏮 Scene: Osaka Night';
      foley('clack');
    });
    $('[data-role="show-drink"]').addEventListener('click', (e) => {
      state.showDrink = !state.showDrink;
      e.currentTarget.setAttribute('aria-pressed', String(state.showDrink));
      e.currentTarget.textContent = state.showDrink ? '🥤 Cup On Table' : '🥤 Show Drink Cup';
      computeBalls(true); foley('clack');
    });
    $('[data-role="cook"]').addEventListener('click', () => { triggerCookSequence(); showToast('Fresh batch sizzling off the griddle!'); });
    $('[data-role="clear-toppings"]').addEventListener('click', () => { state.particles = []; state.bonitos = []; state.counts = { bonito: 0, onion: 0, seaweed: 0, ginger: 0, chili: 0, sesame: 0 }; foley('clack'); updateUI(); });
    $('[data-role="undo-stroke"]').addEventListener('click', () => { state.handStrokes.pop(); foley('clack'); updateUI(); });
    $('[data-role="clear-strokes"]').addEventListener('click', () => { state.handStrokes = []; state.splats = []; foley('clack'); updateUI(); });
    $('[data-role="replay-auto"]').addEventListener('click', () => { state.autoProgress = 0.01; foley('squeeze'); });
    $('[data-role="audio"]').addEventListener('click', (e) => {
      audioEnabled = !audioEnabled;
      e.currentTarget.setAttribute('aria-pressed', String(audioEnabled));
      e.currentTarget.textContent = audioEnabled ? '🔊 Foley FX: On' : '🔇 Foley FX: Off';
      if (audioEnabled) { ensureAudio(); setSizzleLevel(0.012); foley('clack'); } else setSizzleLevel(0);
    });
    $('[data-role="surprise"]').addEventListener('click', () => {
      const presets = ['osaka', 'cheese', 'volcano', 'garden', 'sampler'];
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
    seedDefaultToppings();
    state.autoProgress = 0.01;
    updateUI();
    rafId = requestAnimationFrame(renderFrame);

    return { loadFilling, applyPreset, getTicketSummary, resize: () => resizeCanvas(true), destroy: () => { if (rafId) cancelAnimationFrame(rafId); if (ro) ro.disconnect(); } };
  };
})();
