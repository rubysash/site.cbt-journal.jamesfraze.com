// Backgrounds drawn in code. JournalScenes.draw(id, still) returns an SVG; still
// leaves the movement out. See docs/ref-spec.md, "Themes".
(function () {
  'use strict';

  const W = 1600;
  const H = 900;
  const MOTION = '<style>'
    + '.loop{animation:loop linear infinite}.glow{animation:glow ease-in-out infinite alternate}'
    + '.sway{animation:sway ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}'
    + '.spin{animation:spin linear infinite;transform-origin:var(--o)}'
    + '@keyframes loop{to{transform:translate(var(--x),var(--y))}}@keyframes glow{to{opacity:.15}}'
    + '@keyframes sway{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}'
    + '@keyframes spin{to{transform:rotate(360deg)}}</style>';

  // The same numbers every time, so a scene never changes between visits.
  function random(seed) {
    let a = seed;
    return (low, high) => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return Math.round((low + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (high - low)) * 10) / 10;
    };
  }
  const many = (count, make) => Array.from({ length: count }, (_, i) => make(i)).join('');
  const pick = (r, list) => list[Math.floor(r(0, list.length - 0.06))];
  const fill = (color) => `<rect width="${W}" height="${H}" fill="${color}"/>`;
  const circle = (x, y, r, color, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${more}/>`;
  const sky = (...colors) => `<defs><linearGradient id="sky" x2="0" y2="1">${colors.map((c, i) =>
    `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>${fill('url(#sky)')}`;
  const tile = (w, h, inner, more = '') => `<defs><pattern id="tile" width="${w}" height="${h}" patternUnits="userSpaceOnUse" ${more}>${inner}</pattern></defs>${fill('url(#tile)')}`;
  // A layer that slides by one full screen and starts over with no seam.
  const loop = (x, y, seconds, inner) => `<g class="loop" style="--x:${x}px;--y:${y}px;animation-duration:${seconds}s">${inner}<g transform="translate(${-x} ${-y})">${inner}</g></g>`;
  const glow = (seconds, inner) => `<g class="glow" style="animation-duration:${seconds}s">${inner}</g>`;
  function hill(y, height, waves, color, shift = 0) {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 40) d += `L${x} ${Math.round(y - height * Math.sin((x / W) * Math.PI * waves + shift))}`;
    return `<path d="${d}L${W} ${H}Z" fill="${color}"/>`;
  }
  const stars = (r, count, low = H) => many(count, () => circle(r(0, W), r(0, low), r(0.6, 2.4), '#fff'));
  const flower = (x, y, size, petals, middle) => `<g transform="translate(${x} ${y})">${many(5, (i) =>
    `<ellipse cy="${-size}" rx="${size * 0.6}" ry="${size}" fill="${petals}" transform="rotate(${i * 72})"/>`)}${circle(0, 0, size * 0.55, middle)}</g>`;

  // Spray-can letters, each drawn in a box 60 wide and 100 tall.
  const LETTERS = {
    A: 'M2 100L32 2L58 100M12 64L56 58', E: 'M56 6L8 10L4 96L58 92M6 52L46 46', H: 'M8 4L4 98M54 0L52 102M4 54L56 46',
    I: 'M30 4L26 98', K: 'M8 2L6 100M56 4L8 54L60 98', L: 'M10 2L4 94L58 90', M: 'M2 100L10 6L32 60L54 4L60 100',
    N: 'M4 100L10 4L50 98L56 0', O: 'M32 4C-6 8-6 96 30 98C68 96 64 0 32 4', P: 'M8 100L10 6C70-6 72 56 10 56',
    R: 'M6 100L10 6C68-6 68 50 12 52L60 100', S: 'M56 14C30-8 0 20 22 44C44 58 72 72 44 94C28 102 10 96 2 84',
    U: 'M6 2C0 120 62 122 56 0', V: 'M2 4L30 98L60 0', X: 'M4 2L58 100M58 0L2 98', Z: 'M4 8L58 4L4 94L60 90', 4: 'M44 100L46 2L2 66L62 60',
  };
  // coats: [color, line width] from back to front.
  const tag = (word, x, y, size, turn, coats) => `<g transform="translate(${x} ${y}) rotate(${turn}) skewX(-10) scale(${size})" fill="none" stroke-linecap="round" stroke-linejoin="round">${coats.map(([color, width]) =>
    `<g stroke="${color}" stroke-width="${width}">${[...word].map((c, i) => `<path transform="translate(${i * 74} ${i % 2 ? 7 : 0})" d="${LETTERS[c]}"/>`).join('')}</g>`).join('')}</g>`;

  // Kittens face the reader. c: fur, d: markings, l: belly and muzzle.
  const kittenHead = (c, d, l) => `<path d="M-38-14L-36-56L-8-36ZM38-14L36-56L8-36Z" fill="${c}"/><path d="M-32-24L-31-46L-15-35ZM32-24L31-46L15-35Z" fill="#f3a9ad"/><ellipse rx="43" ry="37" fill="${c}"/><path d="M0-36V-20M-12-34L-9-21M12-34L9-21M-42 2L-30 4M42 2L30 4" stroke="${d}" stroke-width="5" stroke-linecap="round"/><ellipse cy="14" rx="20" ry="14" fill="${l}"/><ellipse cx="-17" cy="-3" rx="7" ry="9" fill="#2b2523"/><ellipse cx="17" cy="-3" rx="7" ry="9" fill="#2b2523"/>${circle(-15, -6, 2.6, '#fff')}${circle(19, -6, 2.6, '#fff')}<path d="M-5 7H5L0 13Z" fill="#e5777f"/><path d="M0 13Q-6 21-11 16M0 13Q6 21 11 16M-24 12L-50 8M-24 17L-49 21M24 12L50 8M24 17L49 21" stroke="#5b4a44" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const tail = (d, c, secs) => `<path class="sway" style="animation-duration:${secs}s" d="${d}" stroke="${c}" stroke-width="15" stroke-linecap="round" fill="none"/>`;
  const at = (x, y, s, inner, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${inner}</g>`;
  const paw = (x, y, l) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="10" fill="${l}"/>`;
  const sitting = (c, d, l, reach) => tail('M30 92Q86 92 74 30', c, 1.6)
    + `<path d="M-40 98C-50 30-24 14 0 14S50 30 40 98Z" fill="${c}"/><ellipse cy="66" rx="20" ry="28" fill="${l}"/>${paw(-20, 96, l)}${reach ? '' : paw(20, 96, l)}`
    + (reach ? `<g class="sway" style="animation-duration:.7s"><path d="M24 50L62 4" stroke="${c}" stroke-width="20" stroke-linecap="round"/>${circle(64, 2, 11, l)}</g>` : '') + kittenHead(c, d, l);
  const pouncing = (c, d, l) => tail('M78 14Q122-10 106-66', c, 0.8)
    + `<path d="M-30 66C-30 24 30-26 74-6C104 10 98 66 88 76H56L50 50L4 70Z" fill="${c}"/><path d="M36 2l8 20M54-6l6 20M72-4l2 20" stroke="${d}" stroke-width="6" stroke-linecap="round"/>${paw(74, 76, l)}<path d="M-14 58L-66 70M2 64L-42 80" stroke="${c}" stroke-width="18" stroke-linecap="round"/>${paw(-70, 72, l)}${paw(-44, 82, l)}<g transform="translate(-26 28) rotate(-8)">${kittenHead(c, d, l)}</g>`;
  const rolling = (c, d, l) => tail('M66 40Q120 50 126 6', c, 1.2)
    + `<ellipse cx="24" cy="28" rx="66" ry="36" fill="${c}"/><ellipse cx="26" cy="18" rx="44" ry="20" fill="${l}"/>${[[-6, 0.6], [20, 0.8], [52, 0.7], [76, 0.9]].map(([x, t]) => `<g class="sway" style="animation-duration:${t}s"><path d="M${x} 14L${x - 4}-24" stroke="${c}" stroke-width="16" stroke-linecap="round"/>${circle(x - 4, -28, 10, l)}</g>`).join('')}<g transform="translate(-50 26) rotate(-62)">${kittenHead(c, d, l)}</g>`;
  const yarn = (x, y, s, c, d) => at(x, y, s, `${circle(0, 0, 34, c)}<path d="M-30-14Q0 6 30-14M-34 4Q0 26 33 6M-14-31Q6 0-10 32M10-32Q30 0 12 31" stroke="${d}" stroke-width="3.5" fill="none"/>`);
  const petal4 = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="-6" rx="7" ry="5"/><ellipse cx="6" rx="7" ry="5"/><ellipse cy="-6" rx="5" ry="7"/><ellipse cy="6" rx="5" ry="7"/>${circle(0, 0, 2.4, '#fff3c4')}</g>`;
  const puff = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">${circle(0, 0, 50, c)}${circle(55, -28, 62, c)}${circle(120, 0, 48, c)}<rect x="-50" width="218" height="50" rx="25"/></g>`;

  const SCENES = {
    cat: () => {
      const orange = ['#f0a35c', '#cf7a35', '#fff3e2'];
      const grey = ['#a3a9b3', '#737a86', '#f3f4f6'];
      const cream = ['#f6e3c6', '#dcbd92', '#fffaf1'];
      const black = ['#4a4550', '#312d36', '#f1edf3'];
      const wood = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#c99a6b"/>`;
      const rope = (x, y, h) => `<rect x="${x}" y="${y}" width="34" height="${h}" fill="#e2c79c"/>` + many(Math.floor(h / 12), (i) => `<path d="M${x} ${y + 8 + i * 12}l34-5" stroke="#c9a877" stroke-width="3"/>`);
      return fill('#f9dfcf') + many(20, (i) => `<rect x="${i * 80}" width="40" height="660" fill="#f7d6c3"/>`)
        + '<rect y="640" width="1600" height="260" fill="#d9a878"/><rect y="630" width="1600" height="20" fill="#fff6ee"/>'
        + many(5, (i) => `<path d="M0 ${690 + i * 48}H1600" stroke="#c89566" stroke-width="3"/>`)
        + '<ellipse cx="300" cy="815" rx="330" ry="66" fill="#8fc7bd"/><ellipse cx="300" cy="815" rx="280" ry="50" fill="#a9d8cf"/><ellipse cx="1340" cy="805" rx="340" ry="72" fill="#f28f8f"/><ellipse cx="1340" cy="805" rx="285" ry="54" fill="#f8b0a8"/>'
        // the window, with a kitten on the sill
        + '<rect x="1225" y="80" width="270" height="290" rx="10" fill="#fff6ee"/><rect x="1243" y="98" width="234" height="254" fill="#bfe6f7"/>' + puff(1290, 170, 0.5, '#fff')
        + '<path d="M1360 98V352M1243 220H1477" stroke="#fff6ee" stroke-width="10"/><rect x="1205" y="362" width="310" height="22" rx="8" fill="#fff6ee"/>' + at(1420, 262, 1, sitting(...grey))
        // the cat tree
        + rope(150, 330, 460) + rope(300, 520, 270) + wood(100, 316, 150, 24) + wood(120, 510, 260, 24) + wood(96, 780, 300, 28)
        + '<rect x="205" y="534" width="150" height="130" rx="14" fill="#7fb8ae"/><circle cx="280" cy="604" r="50" fill="#3f5f5a"/>' + at(280, 612, 0.82, kittenHead(...black)) + at(172, 218, 1, sitting(...cream))
        + '<g class="sway" style="animation-duration:1.4s;transform-origin:50% 0"><path d="M362 534V640" stroke="#8a6a4a" stroke-width="3"/><circle cx="362" cy="652" r="15" fill="#ffd24d"/></g>'
        // playing on the floor
        + at(230, 726, 1.05, sitting(...orange, true)) + yarn(355, 838, 0.8, '#ef6f8e', '#c94a6b')
        + at(1300, 560, 1.05, pouncing(...orange)) + '<path d="M1235 700Q1290 740 1240 790T1330 850" stroke="#6f9fe8" stroke-width="4" fill="none"/>' + yarn(1232, 690, 0.9, '#6f9fe8', '#4877c4')
        + at(1410, 770, 1.05, rolling(...grey));
    },
    library: () => {
      const r = random(20);
      const spines = ['#7b2f2a', '#2f5446', '#33466b', '#8a6530', '#54365c', '#6b4a33', '#a3823f', '#3d6a6b', '#8c4a35'];
      return fill('#1d130c') + many(5, (row) => {
        const floor = 170 + row * 180;
        let books = '';
        for (let x = 6; x < W;) {
          const [w, h] = [r(24, 54), r(108, 150)];
          if (r(0, 1) < 0.06) { x += r(20, 60); continue; }
          books += `<rect x="${x}" y="${floor - h}" width="${w}" height="${h}" rx="3" fill="${pick(r, spines)}"/><path d="M${x} ${floor - h + 16}h${w}M${x} ${floor - 18}h${w}" stroke="#d9b56a" stroke-width="3" opacity=".75"/>` + (w > 36 ? `<rect x="${x + w / 2 - 7}" y="${floor - h + 34}" width="14" height="34" rx="2" fill="#d9b56a" opacity=".6"/>` : '');
          x += w + 2;
        }
        return books + `<rect y="${floor}" width="1600" height="16" fill="#5a3a22"/><rect y="${floor}" width="1600" height="4" fill="#7b5231"/>`;
      }) + [0, 392, 1184, 1576].map((x) => `<rect x="${x}" width="24" height="900" fill="#4c301b"/><rect x="${x}" width="5" height="900" fill="#6d4729"/>`).join('');
    },
    'pastel-sky': () => {
      const r = random(21);
      const colors = ['#ffffff', '#ffe3f0', '#e9e1ff', '#dff0ff'];
      const row = (count, low, high) => many(count, (i) => puff(i * (W / count) + r(0, 60), r(50, 850), r(low, high), pick(r, colors)));
      return sky('#bcd8ff', '#ddd0ff', '#ffd3e6', '#ffe8d6') + `<g fill="none" stroke-width="16" opacity=".8">${['#ffc2cf', '#ffe0b8', '#fff5b8', '#c9f0cf', '#c4dcff', '#dccbff'].map((c, i) => `<circle cx="230" cy="470" r="${215 - i * 16}" stroke="${c}"/>`).join('')}</g>`
        + `<g opacity=".75">${loop(W, 0, 300, row(6, 0.6, 1))}</g><g opacity=".95">${loop(W, 0, 190, row(6, 0.9, 1.4))}</g>`;
    },
    mint: () => {
      const r = random(22);
      const leaf = (s, a, c) => `<g transform="rotate(${a}) scale(${s})"><path d="M0 0C14-6 20-14 30-14C38-26 50-24 58-30C74-34 86-20 100 0C86 20 74 34 58 30C50 24 38 26 30 14C20 14 14 6 0 0Z" fill="${c}"/><path d="M4 0H90M28 0l14-14M28 0l14 14M50 0l14-16M50 0l14 16" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none"/></g>`;
      const sprig = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0V-190" stroke="#5fae8b" stroke-width="6" stroke-linecap="round"/>${[0, 1, 2].map((i) => `<g transform="translate(0 ${-50 - i * 55})">${leaf(1 - i * 0.2, -25, pick(r, ['#7fd0a8', '#93dbb6', '#6bc398']))}${leaf(1 - i * 0.2, 205, pick(r, ['#7fd0a8', '#93dbb6', '#6bc398']))}</g>`).join('')}<g transform="translate(0 -185)">${leaf(0.6, -90, '#a5e5c3')}</g></g>`;
      return sky('#d6f6e6', '#f2fdf0') + many(40, () => circle(r(0, W), r(0, H), r(4, 16), '#fff', 'opacity=".7"')) + many(28, (i) => sprig((i % 7) * 250 + (Math.floor(i / 7) % 2 ? 125 : 10) + r(-25, 25), 190 + Math.floor(i / 7) * 240, r(0.75, 1.1), r(-50, 50)));
    },
    peach: () => {
      const leaf = '<path d="M4-62C30-100 70-96 84-84C70-58 34-52 4-62Z" fill="#9fce8e"/><path d="M0-52Q-2-72 6-82" stroke="#a5714d" stroke-width="7" stroke-linecap="round" fill="none"/>';
      const shape = 'M0-54C46-82 88-40 78 12C70 56 30 78 0 76C-30 78-70 56-78 12C-88-40-46-82 0-54Z';
      const whole = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="${shape}" fill="#ffb08a"/><path d="M0-54C-46-82-88-40-78 12C-72 46-50 64-28 72C-60 30-50-30 0-54Z" fill="#ff9478" opacity=".75"/><path d="M0-52Q26 0 4 60" stroke="#ef8168" stroke-width="4" fill="none"/>${leaf}</g>`;
      const half = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="${shape}" fill="#ff9c80"/><path d="${shape}" transform="scale(.88)" fill="#ffdca8"/><ellipse cy="6" rx="32" ry="38" fill="#ffb48f"/><ellipse cy="6" rx="22" ry="29" fill="#a9674a"/><path d="M-8-10q8 16 0 32M8-8q-6 14 2 28" stroke="#7f4a33" stroke-width="3" fill="none"/></g>`;
      return tile(420, 420, `<rect width="420" height="420" fill="#ffeedd"/>${whole(115, 125, 0.95, -10)}${half(320, 110, 0.7, 18)}${half(110, 325, 0.7, -20)}${whole(315, 325, 0.95, 12)}${circle(215, 215, 8, '#ffc9ad')}${circle(215, 30, 6, '#ffc9ad')}${circle(20, 215, 6, '#ffc9ad')}`);
    },
    lilac: () => {
      const r = random(23);
      const shades = ['#c3a1e6', '#b48bdd', '#d6bcf0', '#a67bd2', '#e3cff5'];
      const bloom = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0V80" stroke="#8fae7f" stroke-width="7"/><path d="M0 60C40 20 90 30 104 60C80 92 30 92 0 60ZM0 60C-40 20-90 30-104 60C-80 92-30 92 0 60Z" fill="#a9c99a"/>${many(46, (i) => { const up = i * 4.6; const wide = 62 * (1 - up / 230); return petal4(r(-wide, wide), 8 - up, r(1, 1.5), pick(r, shades)); })}</g>`;
      const fall = () => many(26, () => petal4(r(0, W), r(0, H), r(0.6, 1), pick(r, shades)));
      return sky('#eee2fb', '#fbeef8') + [[150, 330, 1.2, -14], [330, 270, 0.95, 16], [130, 800, 1.15, 12], [330, 760, 1.05, -10], [1270, 290, 1, -16], [1450, 340, 1.2, 12], [1260, 780, 1.1, 10], [1460, 800, 1.15, -12], [600, 260, 1, 8], [1000, 280, 1, -8], [620, 780, 1.1, -6], [990, 800, 1.1, 8]].map((b) => bloom(...b)).join('') + loop(0, H, 70, fall());
    },
    zen: () => fill('#e6dcc8') + many(24, (i) => `<path d="M0 ${i * 40 + 10}Q400 ${i * 40 - 30} 800 ${i * 40 + 10}T1600 ${i * 40 + 10}" fill="none" stroke="#cfc1a5" stroke-width="5"/>`)
      + [[230, 660, 90], [1390, 250, 110]].map(([x, y, s]) => many(5, (i) => circle(x, y, s + 130 - i * 26, i % 2 ? '#cfc1a5' : '#e6dcc8'))
        + `<ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * 0.75}" fill="#7d7b74"/><ellipse cx="${x - 14}" cy="${y - 16}" rx="${s * 0.7}" ry="${s * 0.42}" fill="#93918a"/>`).join(''),
    clouds: () => {
      const r = random(2);
      const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff">${circle(0, 0, 50, '#fff')}${circle(55, -28, 62, '#fff')}${circle(120, 0, 48, '#fff')}<rect x="-50" y="0" width="218" height="50" rx="25"/></g>`;
      return sky('#8ec5ee', '#d9effb') + loop(W, 0, 260, `<g opacity=".6">${many(6, (i) => cloud(i * 270, r(60, 800), r(0.5, 0.9)))}</g>`)
        + loop(W, 0, 160, `<g opacity=".9">${many(5, (i) => cloud(i * 320 + 60, r(60, 820), r(0.9, 1.5)))}</g>`);
    },
    meadow: () => {
      const r = random(3);
      const plants = (count, low, high) => many(count, () => {
        const [x, y, tall] = [r(0, W), r(low, high), r(50, 120)];
        return `<g class="sway" style="animation-duration:${r(3, 6)}s"><path d="M${x} ${y}v${-tall}" stroke="#4c8b45" stroke-width="4"/>${flower(x, y - tall, r(9, 17), pick(r, ['#fff', '#ffd24d', '#f49ac1', '#b18be8', '#ff8f6b']), '#f7b733')}</g>`;
      });
      return sky('#bfe6fa', '#f3fbe2') + circle(1340, 150, 70, '#ffe27a') + hill(640, 50, 2, '#b4dc90') + hill(720, 40, 3, '#93cb74', 1) + plants(26, 730, 820) + hill(840, 20, 4, '#76b65c', 2) + plants(22, 860, 930);
    },
    undersea: () => {
      const r = random(4);
      const fish = (x, y, color, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="42" ry="24" fill="${color}"/><path d="M-36 0l-34-24v48Z" fill="${color}"/>${circle(22, -6, 6, '#fff')}${circle(24, -6, 3, '#123')}</g>`;
      return sky('#3fb4cf', '#0c5f86', '#07364f') + loop(W, 0, 90, many(8, (i) => fish(i * 200 + 40, r(80, 700), pick(r, ['#ffb14a', '#ff7f6e', '#ffe07a', '#c9a4f2']), r(0.6, 1.3))))
        + many(26, () => { const x = r(0, W); const t = r(90, 260); return `<path class="sway" style="animation-duration:${r(4, 8)}s" d="M${x} 910q-30 ${-t / 3} 0 ${-t / 1.5}t0 ${-t / 2}" stroke="${pick(r, ['#2f9e79', '#46b88a', '#1f7f6d'])}" stroke-width="14" stroke-linecap="round" fill="none"/>`; })
        + loop(0, -H, 24, many(34, () => circle(r(0, W), r(0, H), r(3, 14), 'none', 'stroke="#d8f6ff" stroke-width="2" opacity=".6"')));
    },
    snow: () => {
      const r = random(5);
      const flakes = (count, low, high) => many(count, () => circle(r(0, W), r(0, H), r(low, high), '#fff'));
      const tree = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-150l42 62h-22l40 58h-26l40 60H-74l40-60h-26l40-58h-22Z" fill="${c}"/>`;
      return sky('#6f8fb3', '#c5d8e8') + hill(650, 60, 2, '#dfeaf3') + many(18, (i) => tree(i * 95 + r(0, 40), r(680, 720), r(0.7, 1.2), '#456a72')) + hill(740, 30, 3, '#f4f9fc', 1)
        + loop(0, H, 50, `<g opacity=".6">${flakes(70, 1.5, 3)}</g>`) + loop(0, H, 28, flakes(45, 3, 6));
    },
    hills: () => sky('#ffcf9e', '#ffe7c4', '#fff4dd') + circle(800, 470, 110, '#fff1b8') + hill(520, 70, 2, '#e8a88f') + hill(610, 60, 3, '#cf8480', 1) + hill(700, 50, 2.5, '#a3667a', 2) + hill(800, 40, 3, '#6d4a6b', 0.5),
    leaves: () => {
      const r = random(6);
      const leaf = (c) => `<path d="M0 0C70-60 90-190 0-290C-90-190-70-60 0 0Z" fill="${c}"/><path d="M0 0V-270M0-70l40-40M0-70l-40-40M0-130l44-42M0-130l-44-42M0-190l32-34M0-190l-32-34" stroke="#0d3a2a" stroke-opacity=".45" stroke-width="4" fill="none"/>`;
      return fill('#12402f') + many(70, () => `<g transform="translate(${r(-40, 1640)} ${r(0, 960)}) rotate(${r(-180, 180)}) scale(${r(0.6, 1.2)})">${leaf(pick(r, ['#1f6b4a', '#2f8558', '#185a45', '#4a9c62', '#26755a']))}</g>`);
    },
    starry: () => { const r = random(7); return sky('#0a1030', '#1d2358', '#3a2f6b') + stars(r, 150) + many(4, (i) => glow(2.5 + i, stars(r, 30))); },
    fireflies: () => {
      const r = random(8);
      return sky('#0b1f24', '#16382f') + many(26, (i) => { const x = i * 64 + r(0, 30); return `<rect x="${x}" y="0" width="${r(10, 34)}" height="900" fill="#0a1a1b" opacity="${r(0.4, 0.9)}"/>`; }) + hill(820, 20, 5, '#081512')
        + many(6, (i) => glow(2 + i * 0.7, many(9, () => { const [x, y] = [r(0, W), r(120, 860)]; return circle(x, y, 14, '#e8ff7a', 'opacity=".22"') + circle(x, y, 4, '#f4ffb0'); })));
    },
    moon: () => { const r = random(9); return sky('#10183a', '#33406f', '#7a7fa8') + stars(r, 110, 500) + circle(1240, 210, 130, '#f5eed2', 'opacity=".15"') + circle(1240, 210, 90, '#f5eed2') + circle(1215, 185, 16, '#ded5b4') + circle(1270, 235, 22, '#ded5b4') + hill(640, 70, 2, '#2b3560') + hill(730, 50, 3, '#1c2447', 1) + hill(820, 35, 2, '#10162f', 2); },
    sunshine: () => fill('#ffe58a') + `<g class="spin" style="--o:800px 450px;animation-duration:240s">${many(18, (i) => `<path d="M800 450L1900 355V545Z" transform="rotate(${i * 20} 800 450)" fill="#ffd55c"/>`)}</g>` + circle(800, 450, 190, '#ffc22e'),
    balloons: () => {
      const r = random(10);
      const balloon = () => { const [x, y] = [r(20, W - 20), r(0, H)]; return `<g transform="translate(${x} ${y})"><path d="M0 60q14 40 0 80t0 70" stroke="#8a94a8" stroke-width="2" fill="none"/><path d="M-9 66h18l-9-14Z" fill="#c95b72"/><ellipse rx="44" ry="56" fill="${pick(r, ['#ff7d8d', '#ffc14d', '#62c6a8', '#6fa8f5', '#b48af0'])}"/><ellipse cx="-15" cy="-20" rx="9" ry="15" fill="#fff" opacity=".5"/></g>`; };
      return sky('#c4e8ff', '#fff3e0') + loop(0, -H, 80, many(8, balloon)) + loop(0, -H, 55, many(8, balloon));
    },
    confetti: () => { const r = random(11); return fill('#fffaf0') + many(230, () => `<rect x="${r(0, W)}" y="${r(0, H)}" width="${r(8, 18)}" height="${r(6, 12)}" rx="2" fill="${pick(r, ['#ff6b81', '#ffb938', '#3fc1a5', '#5b9df5', '#a77bf0'])}" transform="rotate(${r(-40, 40)} 800 450)"/>`); },
    rainbow: () => sky('#bfe5ff', '#f4fbff') + ['#ff8a8a', '#ffbd7a', '#ffe98a', '#a5e0a0', '#92c6f7', '#c4a6f0'].map((c, i) => `<circle cx="800" cy="900" r="${760 - i * 48}" fill="none" stroke="${c}" stroke-width="49"/>`).join('') + [[60, 840], [1540, 840]].map(([x, y]) => [-110, -40, 40, 110].map((d, i) => circle(x + d, y - (i % 3 ? 40 : 0), 90, '#fff')).join('')).join(''),
    citrus: () => {
      const slice = (x, y, s, rind, flesh) => `<g transform="translate(${x} ${y}) scale(${s})">${circle(0, 0, 80, rind)}${circle(0, 0, 70, '#fffbe8')}${many(8, (i) => `<path d="M0-8L24-58Q0-70-24-58Z" fill="${flesh}" transform="rotate(${i * 45})"/>`)}</g>`;
      return tile(400, 400, `<rect width="400" height="400" fill="#fff6d1"/>${slice(105, 105, 1, '#ff9f2e', '#ffb95e')}${slice(305, 125, 0.75, '#8cc63f', '#b9e07a')}${slice(115, 305, 0.75, '#ff6f61', '#ff9a8f')}${slice(300, 300, 1, '#f9d423', '#ffe873')}`);
    },
    paws: () => { const paw = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})" fill="${c}"><ellipse cy="12" rx="24" ry="19"/><ellipse cx="-27" cy="-12" rx="9" ry="13"/><ellipse cx="-10" cy="-26" rx="9" ry="13"/><ellipse cx="10" cy="-26" rx="9" ry="13"/><ellipse cx="27" cy="-12" rx="9" ry="13"/></g>`; return tile(260, 260, `<rect width="260" height="260" fill="#fbeee0"/>${paw(70, 75, -20, '#e3b793')}${paw(195, 190, 22, '#d9a07e')}`); },
    hearts: () => { const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 30C-60-10-34-50 0-22C34-50 60-10 0 30Z" fill="${c}"/>`; return tile(220, 220, `<rect width="220" height="220" fill="#ffe9ef"/>${heart(55, 60, 1, '#ff9db5')}${heart(165, 165, 0.8, '#ffb9ca')}${heart(165, 50, 0.45, '#f77f9d')}${heart(55, 170, 0.5, '#ffc9a8')}`); },
    ducks: () => { const duck = (x, y, f) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M-62-6Q-40 14 0 8Q44 0 48-20Q58 46 0 46Q-54 46-62-6Z" fill="#ffd23f"/>${circle(34, -34, 27, '#ffd23f')}<path d="M56-38l28 8-28 10Z" fill="#ff8c42"/>${circle(42, -40, 4, '#333')}<path d="M-26 14q20 22 40 0" stroke="#e8b021" stroke-width="5" fill="none"/></g>`; return tile(380, 300, `<rect width="380" height="300" fill="#bfe8f5"/><path d="M0 130q48-16 95 0t95 0 95 0 95 0M0 280q48-16 95 0t95 0 95 0 95 0" stroke="#fff" stroke-width="5" fill="none"/>${duck(100, 90, 1)}${duck(285, 240, -1)}`); },
    deco: () => tile(160, 160, `<rect width="160" height="160" fill="#14213d"/>${[[80, 160], [0, 80], [160, 80], [80, 0]].map(([x, y]) => many(4, (i) => circle(x, y, 78 - i * 19, '#14213d', 'stroke="#b8934a" stroke-width="2.5"'))).join('')}`),
    fretboard: () => fill('#4a2c1c') + many(30, (i) => `<rect y="${i * 30}" width="1600" height="2" fill="#38200f" opacity=".5"/>`) + many(8, (i) => `<rect x="${i * 215 + 40}" width="12" height="900" fill="#c9c3b4"/>`) + [1, 3, 5].map((i) => circle(i * 215 + 153, 450, 26, '#efe6d2')).join('') + many(6, (i) => `<rect y="${i * 160 + 46}" width="1600" height="${9 - i}" fill="#d9c08c"/>`),
    vinyl: () => fill('#d96c3f') + `<path d="M0 0h1600v300L0 900Z" fill="#e58a4e"/>` + [[180, 720, 330], [1450, 210, 380]].map(([x, y, s], n) => circle(x, y, s, '#1b1a1d') + many(9, (i) => circle(x, y, s - 14 - i * 20, 'none', 'stroke="#38363b" stroke-width="2"')) + `<g class="spin" style="--o:${x}px ${y}px;animation-duration:12s">${circle(x, y, s * 0.34, n ? '#f2c14e' : '#4aa3a2')}<rect x="${x - 50}" y="${y - 70}" width="100" height="10" rx="5" fill="#1b1a1d"/><rect x="${x - 32}" y="${y - 50}" width="64" height="7" rx="3" fill="#1b1a1d"/></g>` + circle(x, y, 10, '#eee')).join(''),
    // The names are made up. Never add a real gang's tag.
    graffiti: () => {
      const r = random(14);
      const drips = (x, y, w, color, n) => many(n, () => { const [dx, t] = [x + r(0, w), r(30, 110)]; return `<path d="M${dx} ${y}v${t}" stroke="${color}" stroke-width="${r(3, 6)}" stroke-linecap="round"/>`; });
      const mist = (x, y, color) => many(4, (i) => circle(x, y, 170 - i * 36, color, 'opacity=".1"')) + many(40, () => circle(x + r(-190, 190), y + r(-150, 150), r(1, 4), color, 'opacity=".6"'));
      const crown = (x, y, s, color) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 50L-8 0L18 28L36-10L54 28L80 0L72 50Z" fill="none" stroke="${color}" stroke-width="7" stroke-linejoin="round"/>`;
      const star = (x, y, s, color) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 60L24-14L48 60L-14 14H62Z" fill="none" stroke="${color}" stroke-width="6" stroke-linejoin="round"/>`;
      const piece = (word, x, y, size, turn, main, back) => tag(word, x, y, size, turn, [['#f4f1ea', 52], ['#17161a', 44], [back, 32], [main, 24], ['#ffffff', 3]]);
      const quick = (word, x, y, size, turn, color) => tag(word, x, y, size, turn, [[color, 8]]);
      return fill('#a3a19b')
        + many(260, () => circle(r(0, W), r(0, H), r(1, 5), pick(r, ['#8d8b85', '#b7b5af', '#7d7b76']), 'opacity=".55"'))
        + many(14, () => `<ellipse cx="${r(0, W)}" cy="${r(0, H)}" rx="${r(80, 260)}" ry="${r(30, 110)}" fill="${pick(r, ['#8f8d87', '#b3b1aa'])}" opacity=".25"/>`)
        + `<path d="M0 300H1600M0 600H1600M533 0V900M1066 0V900" stroke="#76746f" stroke-width="5"/>`
        + many(4, (i) => many(6, (j) => circle(i * 533 - 40, 60 + j * 156, 8, '#76746f')))
        + `<path d="M430 0l-22 70 34 60-26 80 18 60M1210 900l20-90-30-50 26-70" stroke="#6b6964" stroke-width="3" fill="none"/>`
        + mist(190, 200, '#ff2e88') + mist(1410, 230, '#19b5fe') + mist(200, 690, '#ffd000') + mist(1400, 700, '#8f3dff')
        + drips(60, 235, 280, '#ff2e88', 7) + piece('NOVA', 50, 130, 1.05, -6, '#ff2e88', '#ffb1d3')
        + drips(1270, 270, 270, '#19b5fe', 7) + piece('ZEKO', 1265, 160, 1.05, 5, '#19b5fe', '#b9ecff')
        + drips(60, 720, 270, '#ff8a00', 6) + piece('RISE', 55, 640, 1.05, 4, '#ffd000', '#ff8a00')
        + drips(1270, 760, 260, '#8f3dff', 6) + piece('KAZM', 1260, 680, 1.0, -5, '#8f3dff', '#54e08a')
        + quick('HOPE', 70, 400, 0.7, -8, '#17161a') + crown(130, 330, 0.8, '#17161a') + quick('VEX', 270, 480, 0.6, 7, '#c4161c')
        + quick('SOUL', 1290, 420, 0.7, 6, '#17161a') + star(1510, 380, 0.8, '#c4161c') + quick('4EVR', 1280, 540, 0.55, -7, '#0b5d3b')
        + quick('MILO', 480, 40, 0.8, -4, '#0b3d91') + quick('KRUX', 860, 60, 0.8, 5, '#c4161c') + quick('ZEN', 520, 790, 0.8, -6, '#17161a') + quick('LUX', 960, 780, 0.9, 6, '#ff2e88') + crown(1010, 705, 0.7, '#ff2e88');
    },
    cyberpunk: () => {
      const r = random(12);
      const tower = (x, w, h, c) => `<rect x="${x}" y="${H - h}" width="${w}" height="${h}" fill="${c}"/>` + many(Math.floor(h / 34), (i) => (r(0, 1) > 0.35 ? `<rect x="${x + r(8, w - 34)}" y="${H - h + 14 + i * 34}" width="${r(10, 24)}" height="8" fill="${pick(r, ['#ff2e97', '#00e5ff', '#ffe14d', '#7a5cff'])}"/>` : ''));
      return sky('#12062e', '#4a0f5e', '#c02a7f') + many(16, (i) => tower(i * 104, 90, r(300, 700), '#1c0d3d')) + many(13, (i) => tower(i * 130 - 20, 112, r(160, 460), '#0d0722')) + loop(0, H, 3, many(60, () => `<rect x="${r(0, W)}" y="${r(0, H)}" width="1.5" height="${r(20, 50)}" fill="#8fe9ff" opacity=".35"/>`));
    },
    hacker: () => {
      const r = random(13);
      const rain = (count) => many(count, () => { const [x, y] = [r(0, W), r(0, H)]; return many(12, (i) => `<text x="${x}" y="${y + i * 22}" opacity="${((i + 1) / 12).toFixed(2)}">${Math.floor(r(0, 9.9))}</text>`); });
      return fill('#020a04') + `<g fill="#1fae4b" font-family="monospace" font-size="20">${loop(0, H, 34, rain(22))}${loop(0, H, 18, rain(16))}</g>`;
    },
    synthwave: () => sky('#1a0b3b', '#5b1a78', '#ff5fa2') + circle(800, 420, 230, '#ffc65c') + `<clipPath id="sun"><circle cx="800" cy="420" r="231"/></clipPath><g clip-path="url(#sun)">${many(6, (i) => `<rect x="560" y="${430 + i * 38}" width="480" height="${6 + i * 3}" fill="#a83a8c"/>`)}</g>` + `<rect y="600" width="1600" height="300" fill="#140830"/>` + many(41, (i) => `<path d="M800 560L${(i - 20) * 240 + 800} 900" stroke="#ff4fd0" stroke-width="2"/>`) + many(9, (i) => `<rect y="${600 + i * i * 4.4}" width="1600" height="2.5" fill="#ff4fd0"/>`) + `<rect y="556" width="1600" height="44" fill="#c4498f"/>`,
    blueprint: () => tile(200, 200, `<rect width="200" height="200" fill="#1d4e89"/>${many(10, (i) => `<path d="M${i * 20} 0V200M0 ${i * 20}H200" stroke="#fff" stroke-opacity="${i ? 0.12 : 0.4}" stroke-width="${i ? 1 : 2}"/>`)}`) + `<g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3">${circle(200, 260, 120, 'none')}<path d="M40 260h320M200 100v320M1300 560h220v220h-220ZM1300 560l110-110 110 110M1380 780v-110h60v110"/></g>`,
  };

  function draw(id, still) {
    const body = SCENES[id]();
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${still ? '' : MOTION}${body}</svg>`;
  }
  const moves = (id) => /class="(loop|glow|sway|spin)"/.test(SCENES[id]());

  globalThis.JournalScenes = { draw, moves, ids: Object.keys(SCENES) };
})();
