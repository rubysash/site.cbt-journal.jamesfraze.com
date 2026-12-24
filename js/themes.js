// The themes and the cookie that remembers one. Loaded in <head>, so the page
// never flashes the wrong colors. See docs/ref-spec.md, "Themes".
(function () {
  'use strict';

  const SERIF = 'Georgia, "Times New Roman", serif';
  const ROUND = 'ui-rounded, "Arial Rounded MT Bold", "Trebuchet MS", system-ui, sans-serif';
  const MONO = 'ui-monospace, Consolas, "Courier New", monospace';

  // id, name, mode, page, card, ink, accent, background, font, corner size.
  // background: photo, scene (js/scenes.js) or a CSS gradient. None means plain.
  const GROUPS = {
    'Just colors': [
      ['classic', 'Classic (follows your device)'],
      ['contrast-light', 'High contrast light', 'light', '#ffffff', '#ffffff', '#000000', '#0000c8'],
      ['contrast-dark', 'High contrast dark', 'dark', '#000000', '#000000', '#ffffff', '#ffe600'],
      ['linen', 'Linen', 'light', '#ece6da', '#fdfbf7', '#37322a', '#6d5638', 'repeating-linear-gradient(0deg, #0000 0 3px, #8a7a5c14 3px 4px), repeating-linear-gradient(90deg, #0000 0 3px, #8a7a5c14 3px 4px)', SERIF, 3],
    ],
    Calm: [
      ['ocean', 'Ocean waves', 'light', '#a9cfdb', '#f3fafb', '#173540', '#0b6078', 'photo'],
      ['forest', 'Misty forest', 'dark', '#33433e', '#1c2825', '#e4ece6', '#a5d3b5', 'photo'],
      ['lake', 'Mountain lake', 'light', '#9fbfd0', '#f4f8fa', '#1c313d', '#245f86', 'photo'],
      ['lavender', 'Lavender field', 'light', '#c9bbdf', '#f9f6fd', '#33284a', '#6a489c', 'photo', SERIF],
      ['rain', 'Rainy window', 'dark', '#39444d', '#1e262c', '#e3eaee', '#9fcbe6', 'photo'],
      ['fireside', 'Fireside', 'dark', '#2b1a10', '#24170f', '#f6e8d8', '#ffc27a', 'photo', SERIF],
      ['zen', 'Zen garden', 'light', '#e6dcc8', '#fbf8f0', '#38342b', '#6b5a34', 'scene', SERIF],
      ['clouds', 'Drifting clouds', 'light', '#b5daf3', '#f7fbfe', '#1f3547', '#215f95', 'scene', ROUND, 14],
    ],
    Nature: [
      ['blossom', 'Cherry blossom', 'light', '#f3cfdb', '#fff8fa', '#46232f', '#a4325b', 'photo', SERIF],
      ['autumn', 'Autumn leaves', 'light', '#d99a5b', '#fff8ee', '#40240f', '#97400f', 'photo', SERIF],
      ['dunes', 'Desert dunes', 'light', '#e0b98a', '#fdf6eb', '#43301c', '#8d4a16', 'photo'],
      ['meadow', 'Wildflower meadow', 'light', '#cdeac0', '#fafdf5', '#25391f', '#2f6b2a', 'scene', ROUND, 12],
      ['undersea', 'Under the sea', 'dark', '#0c5f86', '#082f45', '#e2f4fa', '#7fe0e6', 'scene', ROUND, 14],
      ['snow', 'Quiet snowfall', 'light', '#b5cade', '#f8fbfd', '#20313f', '#2c5c82', 'scene'],
      ['hills', 'Sunrise hills', 'light', '#ffd9b0', '#fffaf3', '#46282f', '#9a3b45', 'scene', SERIF],
      ['leaves', 'Rainforest', 'dark', '#12402f', '#0d2a20', '#e4f3e9', '#8fdcaa', 'scene'],
    ],
    Night: [
      ['milkyway', 'Milky Way', 'dark', '#10142a', '#141a30', '#e8ebf7', '#b3c1ff', 'photo'],
      ['aurora', 'Northern lights', 'dark', '#0d2b30', '#0e2227', '#e0f5ef', '#7fe8c0', 'photo'],
      ['starry', 'Twinkling stars', 'dark', '#1d2358', '#171b40', '#ecebfb', '#ffdf8a', 'scene'],
      ['fireflies', 'Fireflies', 'dark', '#10282a', '#10201f', '#e7f0e2', '#dcf27a', 'scene', SERIF],
      ['moon', 'Moonlit hills', 'dark', '#33406f', '#1a2145', '#eceef8', '#f2e3ae', 'scene'],
    ],
    Happy: [
      ['sunshine', 'Sunshine', 'light', '#ffe58a', '#fffdf3', '#40300a', '#8a5200', 'scene', ROUND, 14],
      ['balloons', 'Balloons', 'light', '#d5edff', '#fdfdff', '#26324a', '#b2325a', 'scene', ROUND, 16],
      ['confetti', 'Confetti', 'light', '#fffaf0', '#ffffff', '#33294a', '#7038b8', 'scene', ROUND, 14],
      ['rainbow', 'Rainbow', 'light', '#cfeaff', '#fdfeff', '#28304d', '#3659b8', 'scene', ROUND, 16],
      ['citrus', 'Citrus', 'light', '#fff6d1', '#fffef6', '#3a3411', '#9b4400', 'scene', ROUND, 14],
    ],
    Cute: [
      ['cat', 'Kittens at play', 'light', '#f9dfcf', '#fdf9f4', '#3d3026', '#8a4b22', 'scene', ROUND, 14],
      ['paws', 'Paw prints', 'light', '#fbeee0', '#fffcf8', '#47311f', '#8f4d20', 'scene', ROUND, 16],
      ['hearts', 'Little hearts', 'light', '#ffe9ef', '#fffafb', '#4c2130', '#b02a55', 'scene', ROUND, 18],
      ['ducks', 'Rubber ducks', 'light', '#bfe8f5', '#fafdff', '#1f3844', '#0f6484', 'scene', ROUND, 18],
    ],
    Pastel: [
      ['pastel-sky', 'Pastel sky', 'light', '#dfe3fb', '#fcfcff', '#33335a', '#5a4fb0', 'scene', ROUND, 14],
      ['mint', 'Mint cream', 'light', '#d8f3e6', '#fafefc', '#1f3d33', '#1b6d54', 'scene', ROUND, 14],
      ['peach', 'Peach sorbet', 'light', '#ffe0cf', '#fffbf8', '#4b2b22', '#a8412c', 'scene', ROUND, 14],
      ['lilac', 'Soft lilac', 'light', '#ebdff7', '#fdfbff', '#3c2d50', '#7a45a8', 'scene', SERIF, 12],
    ],
    Classy: [
      ['morris', 'Vintage wallpaper', 'light', '#8c9a78', '#fbf8ee', '#2e3324', '#5b5a1c', 'photo', SERIF, 4],
      ['lilies', 'Water lilies', 'light', '#9db5b0', '#f7faf8', '#23363a', '#3a5c80', 'photo', SERIF, 6],
      ['fuji', 'Red Fuji', 'light', '#d8cdb2', '#fbf8ef', '#1f2e44', '#23508a', 'photo', SERIF, 4],
      ['deco', 'Navy and gold', 'dark', '#14213d', '#101a31', '#f3ecdc', '#e0bd74', 'scene', SERIF, 2],
      ['library', 'Old library', 'dark', '#26382f', '#1b2822', '#f1eadb', '#dcb67c', 'scene', SERIF, 3],
    ],
    Music: [
      ['guitar', 'Acoustic guitar', 'dark', '#4a2c18', '#2a1a10', '#f7eadb', '#f2b872', 'photo', SERIF],
      ['fretboard', 'Fretboard', 'dark', '#4a2c1c', '#271710', '#f5e9da', '#e6c88c', 'scene'],
      ['vinyl', 'Vinyl records', 'light', '#e07c47', '#fff7ec', '#3b2116', '#96380f', 'scene', ROUND, 10],
    ],
    Street: [
      ['graffiti', 'Graffiti', 'dark', '#8f8d87', '#1c1b1f', '#f4f1ea', '#ffd000', 'scene', '"Arial Black", Impact, ' + ROUND, 4],
    ],
    Tech: [
      ['cyberpunk', 'Cyberpunk', 'dark', '#2a0b48', '#150a2c', '#f1e8ff', '#3de8ff', 'scene', MONO, 2],
      ['hacker', 'Hacker', 'dark', '#020a04', '#04120a', '#b9f7c8', '#4dff7c', 'scene', MONO, 0],
      ['synthwave', 'Synthwave', 'dark', '#3a1260', '#1d0d3a', '#fbe9ff', '#ff8fd8', 'scene', MONO, 4],
      ['blueprint', 'Blueprint', 'dark', '#1d4e89', '#143a68', '#eef5fd', '#a9d4ff', 'scene', MONO, 0],
    ],
  };

  const THEMES = {};
  for (const [group, rows] of Object.entries(GROUPS)) {
    for (const [id, name, mode, page, card, ink, accent, background, font, corner = 8] of rows) {
      THEMES[id] = { id, name, group, mode, page, card, ink, accent, background, font, corner };
    }
  }

  const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  // `share` of the first color, the rest from the second.
  const mix = (a, b, share) => '#' + channels(a).map((v, i) =>
    Math.round(v * share + channels(b)[i] * (1 - share)).toString(16).padStart(2, '0')).join('');
  function contrast(a, b) {
    const light = (hex) => {
      const [r, g, bl] = channels(hex).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    };
    const [x, y] = [light(a), light(b)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  // Every color the page uses. Red and green keep their meaning in every theme.
  function colors(theme) {
    const dark = theme.mode === 'dark';
    const plain = dark ? '#ff9f97' : '#a31621';
    const secret = dark ? '#8bd3a3' : '#17603a';
    return {
      '--page': theme.page,
      '--card': theme.card,
      '--ink': theme.ink,
      '--soft': mix(theme.ink, theme.card, 0.8),
      '--field': dark ? mix(theme.card, '#000000', 0.7) : mix(theme.card, '#ffffff', 0.4),
      '--plain': plain,
      '--plain-bg': mix(theme.card, plain, 0.94),
      '--secret': secret,
      '--secret-bg': mix(theme.card, secret, 0.94),
      '--action': theme.accent,
      '--on-action': contrast(theme.accent, '#ffffff') > contrast(theme.accent, '#000000') ? '#ffffff' : '#000000',
    };
  }

  function image(theme, still) {
    if (theme.background === 'photo') return `url("${globalThis.JournalPhotos?.[theme.id] ?? `img/${theme.id}.webp`}")`;
    if (theme.background === 'scene') return `url("data:image/svg+xml,${encodeURIComponent(globalThis.JournalScenes.draw(theme.id, still)).replace(/'/g, '%27')}")`;
    return theme.background ?? 'none';
  }
  // The device's "less motion" setting does not reach inside a background image.
  const lessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moves = (theme) => !lessMotion() && theme.background === 'scene' && globalThis.JournalScenes.moves(theme.id);

  function apply(id, still) {
    const theme = THEMES[id];
    const root = document.documentElement;
    root.removeAttribute('style');
    if (!theme.mode) return;
    const set = { ...colors(theme), '--scene': image(theme, still || lessMotion()), '--corner': theme.corner + 'px', 'color-scheme': theme.mode };
    if (theme.font) set['--font'] = theme.font;
    // The repeating weave must keep its own size; pictures fill the window.
    if (theme.background?.startsWith('repeating')) set['--scene-size'] = 'auto';
    for (const [name, value] of Object.entries(set)) root.style.setProperty(name, value);
  }

  // The cookie is `theme=<id>`, or `theme=<id>.still` with movement off.
  function parse(cookies) {
    const [id, still] = (/(?:^|; )theme=([a-z-]+)(\.still)?(?:;|$)/.exec(cookies) ?? []).slice(1);
    return Object.hasOwn(THEMES, id ?? '') ? { id, still: Boolean(still) } : { id: 'classic', still: false };
  }
  // A shared link is `?theme=<id>`. It wins over the cookie. Only a known name counts.
  function choose(cookies, search) {
    const linked = new URLSearchParams(search).get('theme') ?? '';
    const kept = parse(cookies);
    return Object.hasOwn(THEMES, linked) ? { ...kept, id: linked, linked: true } : kept;
  }
  const link = (id) => `https://cbt-journal.jamesfraze.com/?theme=${id}`;
  // Returns false when the browser did not keep it, as with a file on disk.
  function save(id, still) {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `theme=${id}${still ? '.still' : ''}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    const kept = parse(document.cookie);
    return document.cookie.includes('theme=') && kept.id === id && kept.still === still;
  }

  globalThis.JournalThemes = { GROUPS, THEMES, colors, contrast, moves, apply, parse, choose, link, save };
  if (globalThis.document) {
    const { id, still, linked } = choose(document.cookie, location.search);
    apply(id, still);
    if (linked) save(id, still);
  }
})();
