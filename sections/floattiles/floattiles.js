/**
 * FloatTiles — Ported from Framer Floattile.js for vanilla HTML/CSS/JS
 * Rounded square tiles that drift gently ONLY in the empty space around the hero text.
 * Click a tile to pop out its chip label; click again or outside / press Escape to close.
 */
(function () {
  const PALETTE = ['#FDEBDD', '#D9E7FD', '#DFF6FD', '#E9E2FB', '#E3F6E5', '#FFF2C9'];

  function svgDataUri(svg) {
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  const CONFIG = {
    floatAmount: 14,
    floatSpeed: 0.9,
    sway: 4,
    radius: 22,
    chipGap: 12,
    textPadX: 44,
    textPadY: 36,
    items: [
      {
        label: 'Premiere Pro',
        link: '#karya',
        size: 92,
        rotation: -6,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" fill="#00005b" rx="60"/><path fill="#99f" d="M54 182.68V72.813c0-.746.32-1.173 1.067-1.173c1.813 0 3.52 0 5.973-.107c2.56-.106 5.227-.106 8.107-.213s5.973-.107 9.28-.213C81.733 71 84.933 71 88.133 71c8.747 0 16 1.067 21.974 3.307a38.1 38.1 0 0 1 14.293 8.746a34 34 0 0 1 7.787 12.16c1.6 4.48 2.453 9.067 2.453 13.867q0 13.76-6.4 22.72c-4.267 5.973-10.24 10.453-17.173 13.013c-7.254 2.667-15.254 3.627-24 3.627c-2.56 0-4.267 0-5.334-.107c-1.066-.106-2.56-.106-4.586-.106v34.24c.106.746-.427 1.386-1.174 1.493H55.28c-.853 0-1.28-.427-1.28-1.387zm23.253-90.347v35.84c1.494.107 2.88.214 4.16.214h5.654c4.16 0 8.32-.64 12.266-1.92c3.414-.96 6.4-2.987 8.747-5.654c2.24-2.666 3.307-6.293 3.307-10.986a17.56 17.56 0 0 0-2.454-9.494c-1.813-2.773-4.373-4.906-7.466-6.08c-3.947-1.6-8.214-2.24-12.587-2.133c-2.773 0-5.227 0-7.253.107c-2.134-.107-3.627 0-4.374.106M150 98.627h18.667c1.067 0 1.92.746 2.24 1.706c.32.854.533 1.707.64 2.667c.213 1.067.427 2.24.533 3.307c.107 1.173.214 2.453.214 3.84a39.7 39.7 0 0 1 11.413-9.174c4.907-2.773 10.56-4.16 16.213-4.16c.747-.106 1.387.427 1.494 1.174v21.226c0 .854-.534 1.174-1.707 1.174c-3.84-.107-7.787.213-11.52 1.066q-4.64.96-8.96 2.88c-2.027.96-3.947 2.24-5.44 3.947v54.4c0 1.067-.427 1.493-1.387 1.493h-21.013c-.853.107-1.6-.426-1.707-1.28v-59.52c0-2.56 0-5.226-.106-8c-.107-2.773-.107-5.546-.214-8.32c0-2.453-.213-4.8-.426-7.253c-.107-.533.213-1.067.746-1.173c0-.107.214-.107.32 0"/></svg>`
        )
      },
      {
        label: 'After Effects',
        link: '#karya',
        size: 100,
        rotation: 5,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600"><path fill="#00005B" d="M493.7 7.5C552.4 7.5 600 55.1 600 113.8v372.5c0 58.6-47.6 106.2-106.3 106.2H106.3A106 106 0 0 1 0 486.3V113.8C0 55 47.6 7.5 106.3 7.5Z"/><path fill="#99F" d="M241 357.5h-93l-18.9 58.9a5 5 0 0 1-4.8 3.6h-47q-4.2 0-2.9-4.4l80.5-231q1.2-3.3 2.4-7.8a86 86 0 0 0 1.7-17.4 2 2 0 0 1 1.6-1.6h65.1q3 0 3.3 2L320.3 416q1.2 4-2.4 4h-52.3a4 4 0 0 1-4-2.8Zm-78.4-49.6H226l-5.6-18.2-6.8-21.5-7.3-23a799 799 0 0 1-12-41.6h-.5a322 322 0 0 1-8.4 32.2l-11.5 37a996 996 0 0 1-11.4 35m306 26.8h-79.3q1.5 11.9 7.6 22.2c4.5 6.7 10.9 12 18.3 15q15.3 6.7 32 6.3 13-.1 26-2.8 11.5-1.6 22.3-5.8 2-1.6 2 2v38.2q0 1.5-.6 3-.6 1.2-1.8 1.8-12 5.3-25 7.5a177 177 0 0 1-35.4 3q-28.5 0-47.9-8.9a85 85 0 0 1-31.3-23.7 93 93 0 0 1-17.4-32.8 129 129 0 0 1 1-76.1q6.1-18.8 18.8-34.2a90 90 0 0 1 30.2-23.8 95 95 0 0 1 41.8-7.8 91 91 0 0 1 38.9 7.7 69 69 0 0 1 26.3 19.9 92 92 0 0 1 15 28.3 101 101 0 0 1 4.7 30.6 195 195 0 0 1-1.6 26.6 4 4 0 0 1-3.6 3.2q-2.4 0-8.2.6-6 .6-14.5.8-4.5.1-9.3-.4zm-79.3-36.7h52.7q9.6 0 14.3-.2 3-.3 5.8-2v-2.3q0-4.8-1.6-9.3a33 33 0 0 0-32.6-23 35 35 0 0 0-33.2 19 58 58 0 0 0-5.4 17.8"/></svg>`
        )
      },
      {
        label: 'vMix',
        link: '#perjalanan',
        size: 86,
        rotation: 7,
        image: svgDataUri(
          `
<svg xmlns="http://www.w3.org/2000/svg"
     viewBox="0 0 57.1 57.1">
  <rect width="16.8" height="16.8" fill="#2478BD"/>
  <rect y="20.2" width="16.8" height="16.8" fill="#2478BD"/>
  <rect x="20.2" y="20.2" width="16.8" height="16.8" fill="#2478BD"/>
  <rect x="40.3" y="20.2" width="16.8" height="16.8" fill="#2478BD"/>
  <rect x="20.2" y="40.3" width="16.8" height="16.8" fill="#2478BD"/>
  <rect x="40.3" y="40.3" width="16.8" height="16.8" fill="#2478BD"/>
  <rect x="20.2" width="16.8" height="16.8" fill="#2478BD"/>
  <rect x="40.3" width="16.8" height="16.8" fill="#41B649"/>
  <rect y="40.3" width="16.8" height="16.8" fill="#FAA419"/>
</svg>
`
        )
      },
      {
        label: 'Canva',
        link: '#karya',
        size: 94,
        rotation: -4,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600"><defs><radialGradient id="devicon-canva-4-a" cx="-.7" cy=".9" r="1" gradientTransform="rotate(-49.4)scale(464.04975)" gradientUnits="userSpaceOnUse"><stop stop-color="#6420FF"/><stop offset="1" stop-color="#6420FF" stop-opacity="0"/></radialGradient><radialGradient id="devicon-canva-5-b" cx=".3" cy="-.2" r="1" gradientTransform="rotate(54.7)scale(523.30125)" gradientUnits="userSpaceOnUse"><stop stop-color="#00C4CC"/><stop offset="1" stop-color="#00C4CC" stop-opacity="0"/></radialGradient><radialGradient id="devicon-canva-6-c" cx="-.6" cy="2.2" r="1" gradientTransform="matrix(323.05263 -325.26364 149.5929 148.57603 0 0)" gradientUnits="userSpaceOnUse"><stop stop-color="#6420FF"/><stop offset="1" stop-color="#6420FF" stop-opacity="0"/></radialGradient><radialGradient id="devicon-canva-7-d" cx=".4" cy="-.2" r="1" gradientTransform="matrix(188.21017 433.26315 -725.81532 315.29528 0 0)" gradientUnits="userSpaceOnUse"><stop stop-color="#00C4CC" stop-opacity=".7"/><stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#00C4CC" stop-opacity="0"/></radialGradient></defs><path fill="#7D2AE7" d="M300 600a300 300 0 1 1 0-600 300 300 0 0 1 0 600"/><path fill="url(#devicon-canva-4-a)" d="M300 600a300 300 0 1 1 0-600 300 300 0 0 1 0 600"/><path fill="url(#devicon-canva-5-b)" d="M300 600a300 300 0 1 1 0-600 300 300 0 0 1 0 600"/><path fill="url(#devicon-canva-6-c)" d="M300 600a300 300 0 1 1 0-600 300 300 0 0 1 0 600"/><path fill="url(#devicon-canva-7-d)" d="M300 600a300 300 0 1 1 0-600 300 300 0 0 1 0 600"/><path fill="#fff" d="M429.5 361.5c3.6 0 7 3.1 7 9.8 0 30.3-54.2 123.7-148.1 123.7-88.5 0-145.8-66.3-145.8-166.7 0-129.7 89.9-223.4 191-223.4 61.1 0 97.6 30.8 97.6 72.7 0 43.2-31.3 73.8-57.9 73.8-6.6 0-10-3.3-10-8.6 0-12 19.3-30 19.3-63.9 0-28.6-17.4-46.5-46-46.5-61.2 0-130.8 72.2-130.8 197.2 0 73.8 36.6 127.2 95.8 127.2 51.2 0 95.4-36.7 121-88.6q3.3-6.8 7-6.7"/></svg>`
        )
      },
      {
        label: 'OBS Studio',
        link: '#perjalanan',
        size: 84,
        rotation: -7,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 600 600"><path fill="#302e31" d="M586.1 300A286.1 286.1 0 1 1 14 300a286.1 286.1 0 0 1 572.2 0"/><path fill="#fff" d="M600 300q0 124.3-87.9 212.1Q424.3 600 300 600T87.9 512.1 0 300 87.9 87.9Q175.7 0 300 0t212.1 87.9T600 300m-27.7 0q0-112.8-79.8-192.5T300 27.7t-192.5 79.8T27.7 300t79.8 192.5T300 572.3t192.5-79.8T572.3 300"/><path fill="#c4c2c4" d="M154.5 149.7a146 146 0 0 1 76.3-99.9c-6.7 6.9-14.9 12.1-21.1 19.5a122 122 0 0 0-30 104c8.9 55.8 61.4 101.4 118.3 100.6 44.1 2 87.1-23.4 108.7-61.7A151 151 0 0 1 524.2 276c13.5 20 24 43.4 24.8 67.8-8.6-32.4-30-61.1-59.4-77.3A121.6 121.6 0 0 0 313 338a127 127 0 0 0 9.4 94.3 146 146 0 0 1-98.3 68.9 152 152 0 0 1-92.7-11.6 130 130 0 0 0 79.7-.3A122.8 122.8 0 0 0 272 302.5a123 123 0 0 0-75-49.2c-9.5-1.7-19.1-2.5-28.7-3.4A151 151 0 0 1 155 150Z"/></svg>`
        )
      },
      {
        label: 'Gemini AI',
        link: '#keahlian',
        size: 88,
        rotation: 4,
        image: svgDataUri(
          `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs><linearGradient id="gmn" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1cb0f6"/><stop offset="50%" stop-color="#6979f8"/><stop offset="100%" stop-color="#d96570"/></linearGradient></defs><rect width="256" height="256" fill="#0d111a" rx="60"/><path fill="url(#gmn)" d="M128 36c4.2 49.4 42.6 87.8 92 92-49.4 4.2-87.8 42.6-92 92-4.2-49.4-42.6-87.8-92-92 49.4-4.2 87.8-42.6 92-92z"/></svg>`
        )
      }
    ]
  };

  /**
   * Measure the tight bounding box of the actual visible text/rule elements inside .hero-inner
   * relative to the float-tiles container, so tiles never overlap any text.
   */
  function getTightTextRect(container, heroInner) {
    const cr = container.getBoundingClientRect();
    if (!heroInner) return null;

    let minL = Infinity;
    let maxR = -Infinity;
    let minT = Infinity;
    let maxB = -Infinity;

    const children = heroInner.children;
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      let rect;
      if (child.textContent && child.textContent.trim().length > 0) {
        const range = document.createRange();
        range.selectNodeContents(child);
        rect = range.getBoundingClientRect();
      } else {
        rect = child.getBoundingClientRect();
      }
      if (rect && (rect.width > 0 || rect.height > 0)) {
        minL = Math.min(minL, rect.left - cr.left);
        maxR = Math.max(maxR, rect.right - cr.left);
        minT = Math.min(minT, rect.top - cr.top);
        maxB = Math.max(maxB, rect.bottom - cr.top);
      }
    }

    if (!isFinite(minL)) return null;
    return { left: minL, right: maxR, top: minT, bottom: maxB };
  }

  function initFloatTiles() {
    const container = document.getElementById('heroFloatTiles');
    if (!container) return;

    const hero = container.closest('.hero');
    const titleEl = hero ? hero.querySelector('.hero-inner') : null;
    const headerEl = document.querySelector('header');
    const reducedMotion =
      typeof window !== 'undefined' &&
      !!window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = !reducedMotion;

    const list = CONFIG.items;
    const n = list.length;
    let openIndex = null;
    let positions = [];
    const itemEls = [];
    const tileEls = [];
    const chipEls = [];
    const calm = new Array(n).fill(1);
    let time = 0;

    list.forEach((t, i) => {
      const size = Math.max(16, t.size || 88);
      const color = t.color || PALETTE[i % PALETTE.length];
      const chipId = `ft-chip-${i}`;

      const item = document.createElement('div');
      item.className = 'ft-item';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ft-tile';
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', chipId);
      btn.setAttribute('aria-label', t.label || 'Tile');
      btn.style.left = `${-size / 2}px`;
      btn.style.top = `${-size / 2}px`;
      btn.style.width = `${size}px`;
      btn.style.height = `${size}px`;
      btn.style.borderRadius = `${Math.min(CONFIG.radius, size / 2)}px`;
      if (!t.image) btn.style.background = color;

      if (t.image) {
        const img = document.createElement('img');
        img.src = t.image;
        img.alt = t.label || '';
        img.draggable = false;
        img.loading = 'eager';
        btn.appendChild(img);
      } else if (t.icon) {
        btn.textContent = t.icon;
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(openIndex === i ? null : i);
      });

      item.appendChild(btn);

      let chip = null;
      if (t.label) {
        chip = document.createElement(t.link ? 'a' : 'div');
        chip.id = chipId;
        chip.className = 'ft-chip';
        chip.setAttribute('aria-hidden', 'true');
        if (t.link) {
          chip.href = t.link;
          chip.tabIndex = -1;
        }
        const dot = document.createElement('span');
        dot.className = 'ft-chip-dot';
        dot.setAttribute('aria-hidden', 'true');
        chip.appendChild(dot);
        chip.appendChild(document.createTextNode(t.label));
        item.appendChild(chip);
      }

      container.appendChild(item);
      itemEls.push(item);
      tileEls.push(btn);
      chipEls.push(chip);
    });

    function computePositions() {
      const cw = Math.round(container.clientWidth) || 1000;
      const ch = Math.round(container.clientHeight) || 600;
      const k = parseFloat(getComputedStyle(container).getPropertyValue('--ft-k')) || 1;
      const cr = container.getBoundingClientRect();

      const headerRect = headerEl ? headerEl.getBoundingClientRect() : null;
      const headerBottom = headerRect ? Math.max(0, headerRect.bottom - cr.top) : 72;

      const textRect = getTightTextRect(container, titleEl);
      const padX = CONFIG.textPadX * k + CONFIG.floatAmount;
      const padY = CONFIG.textPadY * k + CONFIG.floatAmount;

      const forbid = textRect
        ? {
          L: textRect.left - padX,
          R: textRect.right + padX,
          T: textRect.top - padY,
          B: textRect.bottom + padY
        }
        : null;

      // Normalized anchor targets in the empty left & right flanks (plus top/bottom fallback)
      // Alternating left/right so the composition is balanced around the centered text.
      const flankAnchors = [
        { rx: 0.14, ry: 0.28 }, // left-top
        { rx: 0.84, ry: 0.30 }, // right-top
        { rx: 0.22, ry: 0.54 }, // left-mid
        { rx: 0.78, ry: 0.56 }, // right-mid
        { rx: 0.13, ry: 0.80 }, // left-bottom
        { rx: 0.86, ry: 0.81 }  // right-bottom
      ];

      const placed = [];

      positions = list.map((t, i) => {
        const size = Math.max(16, t.size || 88) * k;
        const tilt = ((Math.abs(t.rotation || 0) + CONFIG.sway) * Math.PI) / 180;
        const half = (size / 2) * (Math.abs(Math.cos(tilt)) + Math.abs(Math.sin(tilt)));
        const reach = half + CONFIG.floatAmount;

        const minX = reach + 16;
        const maxX = cw - reach - 16;
        const minY = headerBottom + reach + 14;
        const maxY = ch - reach - 20;

        const anchor = flankAnchors[i % flankAnchors.length];
        let px = Math.max(minX, Math.min(maxX, anchor.rx * cw));
        let py = Math.max(minY, Math.min(maxY, anchor.ry * ch));

        const hitsText = (x, y) => {
          if (!forbid) return false;
          return (
            x + reach > forbid.L &&
            x - reach < forbid.R &&
            y + reach > forbid.T &&
            y - reach < forbid.B
          );
        };

        const hitsOthers = (x, y) => {
          for (let j = 0; j < placed.length; j++) {
            const o = placed[j];
            const minDist = reach + o.reach + 18;
            if (Math.hypot(x - o.x, y - o.y) < minDist) return true;
          }
          return false;
        };

        if (forbid && hitsText(px, py)) {
          // Candidate positions strictly outside the forbidden text rectangle
          const candidates = [
            { x: forbid.L - reach - 4, y: py },
            { x: forbid.R + reach + 4, y: py },
            { x: px, y: forbid.T - reach - 4 },
            { x: px, y: forbid.B + reach + 4 }
          ].filter(
            (c) =>
              c.x >= minX &&
              c.x <= maxX &&
              c.y >= minY &&
              c.y <= maxY &&
              !hitsText(c.x, c.y)
          );

          if (candidates.length > 0) {
            candidates.sort((a, b) => {
              const overlapA = hitsOthers(a.x, a.y) ? 1e6 : 0;
              const overlapB = hitsOthers(b.x, b.y) ? 1e6 : 0;
              return (
                overlapA +
                Math.hypot(a.x - px, a.y - py) -
                (overlapB + Math.hypot(b.x - px, b.y - py))
              );
            });
            px = candidates[0].x;
            py = candidates[0].y;
          } else {
            // Narrow mobile/tablet fallback: place in top/bottom empty bands
            const topBandY = Math.max(minY, forbid.T - reach - 4);
            const botBandY = Math.min(maxY, forbid.B + reach + 4);
            const useTop = i % 2 === 0 && topBandY >= minY && !hitsText(px, topBandY);
            if (useTop) {
              py = topBandY;
            } else if (botBandY <= maxY && !hitsText(px, botBandY)) {
              py = botBandY;
            }
          }
        }

        // Nudge vertically if overlapping another tile while staying clear of text
        if (hitsOthers(px, py)) {
          const step = 28;
          for (let dir = 1; dir <= 10; dir++) {
            const up = py - dir * step;
            const down = py + dir * step;
            if (up >= minY && !hitsText(px, up) && !hitsOthers(px, up)) {
              py = up;
              break;
            }
            if (down <= maxY && !hitsText(px, down) && !hitsOthers(px, down)) {
              py = down;
              break;
            }
          }
        }

        const stillBlocked = hitsText(px, py);
        placed.push({ x: px, y: py, reach, hidden: stillBlocked });

        return {
          x: (px / cw) * 100,
          y: (py / ch) * 100,
          hidden: stillBlocked
        };
      });

      itemEls.forEach((el, i) => {
        el.style.left = `${positions[i].x}%`;
        el.style.top = `${positions[i].y}%`;
        el.style.display = positions[i].hidden ? 'none' : '';
      });

      if (openIndex !== null) {
        if (positions[openIndex].hidden) setOpen(null);
        else updateChipPlacement(openIndex, true);
      }
    }

    function sideFor(i) {
      return positions[i] && positions[i].y < 50 ? 'bottom' : 'top';
    }

    function updateChipPlacement(i, isOpen) {
      const chip = chipEls[i];
      const tile = tileEls[i];
      if (!chip || !tile) return;

      const size = Math.max(16, list[i].size || 88);
      const dist = size / 2 + CONFIG.chipGap;
      const side = sideFor(i);

      let sx = 0;
      if (isOpen) {
        const k = parseFloat(getComputedStyle(container).getPropertyValue('--ft-k')) || 1;
        const tr = tile.getBoundingClientRect();
        const br = container.getBoundingClientRect();
        const cx = tr.left + tr.width / 2;
        const half = (chip.offsetWidth * k) / 2;
        const pad = 12;
        if (cx - half < br.left + pad) sx = (br.left + pad - (cx - half)) / k;
        else if (cx + half > br.right - pad) sx = (br.right - pad - (cx + half)) / k;
      }

      const scale = isOpen ? 1 : 0.6;
      if (side === 'top') {
        chip.style.transformOrigin = '50% 100%';
        chip.style.transform = `translate(calc(-50% + ${sx}px), calc(-100% - ${dist}px)) scale(${scale})`;
      } else {
        chip.style.transformOrigin = '50% 0%';
        chip.style.transform = `translate(calc(-50% + ${sx}px), ${dist}px) scale(${scale})`;
      }
    }

    function setOpen(next) {
      const prev = openIndex;
      openIndex = next;

      if (prev !== null && prev !== next) {
        itemEls[prev].classList.remove('is-open');
        tileEls[prev].setAttribute('aria-expanded', 'false');
        if (chipEls[prev]) {
          chipEls[prev].setAttribute('aria-hidden', 'true');
          if (list[prev].link) chipEls[prev].tabIndex = -1;
          updateChipPlacement(prev, false);
        }
      }

      if (next !== null) {
        itemEls[next].classList.add('is-open');
        tileEls[next].setAttribute('aria-expanded', 'true');
        if (chipEls[next]) {
          chipEls[next].setAttribute('aria-hidden', 'false');
          if (list[next].link) chipEls[next].tabIndex = 0;
          updateChipPlacement(next, true);
        }
      }
    }

    list.forEach((_, i) => updateChipPlacement(i, false));

    function applyTransforms(t, still) {
      for (let i = 0; i < n; i++) {
        const el = itemEls[i];
        if (!el || (positions[i] && positions[i].hidden)) continue;
        const c = calm[i];
        const amp = still ? 0 : CONFIG.floatAmount * c;
        const sw = still ? 0 : CONFIG.sway * c;
        const sp = CONFIG.floatSpeed * (0.8 + ((i * 37) % 5) / 10);
        const ph = i * 2.399963;
        const dx = amp * Math.sin(t * sp * 0.7 + ph);
        const dy = amp * Math.cos(t * sp * 0.9 + ph * 1.7);
        const rot = (list[i].rotation || 0) + sw * Math.sin(t * sp * 0.8 + ph * 2.3);
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg) scale(var(--ft-k, 1))`;
      }
    }

    computePositions();
    applyTransforms(0, !animate);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(computePositions);
    }

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(computePositions);
      ro.observe(container);
      if (titleEl) ro.observe(titleEl);
    } else {
      window.addEventListener('resize', computePositions);
    }

    if (animate) {
      let raf = 0;
      let last = performance.now();
      let running = false;

      const tick = (now) => {
        if (!running) return;
        const dt = Math.min(64, now - last) / 1000;
        last = now;
        time += dt;

        for (let i = 0; i < n; i++) {
          const target = openIndex === i ? 0 : 1;
          calm[i] = calm[i] + (target - calm[i]) * (1 - Math.exp(-6 * dt));
        }

        applyTransforms(time, false);
        raf = requestAnimationFrame(tick);
      };

      const start = () => {
        if (running) return;
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      };

      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      if (typeof IntersectionObserver !== 'undefined') {
        const io = new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            if (entry.isIntersecting) start();
            else stop();
          },
          { rootMargin: '100px' }
        );
        io.observe(container);
      } else {
        start();
      }
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && openIndex !== null) setOpen(null);
    });

    document.addEventListener('pointerdown', (e) => {
      if (openIndex === null) return;
      const el = itemEls[openIndex];
      if (el && !el.contains(e.target)) setOpen(null);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFloatTiles);
  } else {
    initFloatTiles();
  }
})();
