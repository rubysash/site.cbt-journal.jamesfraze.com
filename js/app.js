// The page's behavior. See docs/ref-spec.md, "Behavior".
(function () {
  'use strict';

  const { encryptEntry, decryptEntry, JournalError } = globalThis.JournalCrypto;
  const $ = (id) => document.getElementById(id);
  const FIELDS = ['word', 'date', 'summary', 'perception', 'body', 'reality', 'friend', 'opportunity'];
  const SAMPLE = {
    word: 'Keyword',
    summary: 'Summarize Succinctly',
    perception: "- How did you feel? What do you think happened?\n- What's the worst that it could be?\n- What emotions are you feeling?\n- What reasons do you have for these emotions?",
    body: '- Where do you feel it? When did it start?\n- What feeling might it be telling you about?',
    reality: '- What are the verifiable facts?\n- If you cannot prove it, do not put it here!\n- Why do you feel this way?',
    friend: '- What would you say to comfort them?\n- Would you judge them the way you judge yourself?',
    opportunity: '- How can you do it better next time?\n- What would someone who knows what to do, do?\n- How can you prevent this in the future?\n- Are there any steps, even incomplete, that might help?',
  };

  // The form holds unsaved writing whenever these two differ.
  let edits = 0;
  let savedEdits = 0;

  function say(message, kind = 'info') {
    $('status').textContent = message;
    $('status').dataset.kind = kind;
  }

  function timestamp(now = new Date()) {
    const two = (n) => String(n).padStart(2, '0');
    const hour = now.getHours();
    return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}_`
      + `${two(hour % 12 || 12)}${two(now.getMinutes())}${two(now.getSeconds())}${hour < 12 ? 'AM' : 'PM'}`;
  }

  function readForm() {
    const signs = signBoxes().filter((box) => box.checked).map((box) => box.value).join('; ');
    return { ...Object.fromEntries(FIELDS.map((name) => [name, $(name).value])), signs };
  }

  function fillForm(entry) {
    for (const name of FIELDS) $(name).value = entry[name] ?? '';
    const signs = (entry.signs ?? '').split('; ');
    for (const box of signBoxes()) box.checked = signs.includes(box.value);
    showHints();
    savedEdits = edits;
  }

  const signBoxes = () => [...document.querySelectorAll('#signs input')];

  function element(tag, text, more = {}) {
    return Object.assign(document.createElement(tag), { textContent: text }, more);
  }

  function showHints() {
    const chosen = signBoxes().filter((box) => box.checked).map((box) => box.value);
    const signs = globalThis.JournalSigns.filter(([sign]) => chosen.includes(sign));
    $('hints').replaceChildren(...signs.map(([sign, feelings]) => {
      const item = element('li', `: often goes with ${feelings}.`);
      item.prepend(element('strong', sign));
      return item;
    }));
    $('hints').hidden = !signs.length;
    $('urgent').hidden = !chosen.includes('Tight or painful chest');
  }

  function buildSigns() {
    $('signs').append(...globalThis.JournalSigns.map(([sign]) => {
      const label = element('label', ' ' + sign, { className: 'check' });
      label.prepend(element('input', '', { type: 'checkbox', value: sign, autocomplete: 'off' }));
      return label;
    }));
    $('signs').addEventListener('change', () => { edits += 1; showHints(); });
  }

  // The theme picker. The theme itself is already on: js/themes.js did it.
  function buildThemes() {
    const themes = globalThis.JournalThemes;
    for (const [group, rows] of Object.entries(themes.GROUPS)) {
      const list = document.createElement('optgroup');
      list.label = group;
      list.append(...rows.map(([id, name]) => new Option(name, id)));
      $('theme').append(list);
    }
    const now = themes.choose(document.cookie, location.search);
    $('theme').value = now.id;
    $('motion').checked = !now.still;
    const showMotion = () => { $('motion-row').hidden = !themes.moves(themes.THEMES[$('theme').value]); };
    const change = () => {
      const [id, still] = [$('theme').value, !$('motion').checked];
      themes.apply(id, still);
      showMotion();
      // The address always names the theme on show, so it can be shared or reloaded.
      if (location.protocol !== 'file:') history.replaceState(null, '', `?theme=${id}`);
      $('theme-note').textContent = themes.save(id, still)
        ? 'Saved. Your theme is kept in a cookie in this browser. The cookie holds the theme and nothing else.'
        : 'This browser did not keep the theme cookie, so the theme goes back to Classic next time.';
    };
    if (location.protocol === 'file:') $('theme-note').textContent = 'In this downloaded copy, most browsers forget the theme when you close the page.';
    showMotion();
    $('theme').addEventListener('change', change);
    $('motion').addEventListener('change', change);
    $('share').addEventListener('click', async () => {
      const link = themes.link($('theme').value);
      try {
        await navigator.clipboard.writeText(link);
        $('theme-note').textContent = 'Link copied. It holds the theme and nothing else: ' + link;
      } catch {
        $('theme-note').textContent = 'Copy this link to share the theme: ' + link;
      }
    });
  }

  function buildCredits() {
    $('credits').append(...globalThis.JournalCredits.map((c) => {
      const item = element('li', `${globalThis.JournalThemes.THEMES[c.theme].name}: `);
      item.append(element('a', c.title, { href: c.source, target: '_blank', rel: 'noopener' }), ` by ${c.author}, `,
        element('a', c.licence, { href: c.licenceUrl, target: '_blank', rel: 'noopener' }), `. ${c.changes}`);
      return item;
    }));
  }

  function okToReplace() {
    return edits === savedEdits
      || confirm('You have writing that is not saved. Replace it?');
  }

  function setBusy(busy) {
    for (const button of document.querySelectorAll('button')) button.disabled = busy;
  }

  function fileName(entry) {
    const name = `AES_${entry.date}-${entry.word}`;
    return name.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '-').slice(0, 150) + '.json';
  }

  function problems(entry) {
    const found = [];
    if (entry.word.trim().length < 3) found.push(['word', 'The file name needs at least 3 characters.']);
    if (entry.date.trim().length < 10) found.push(['date', 'The date is too short.']);
    if ($('key1').value.length < 12) found.push(['key1', 'The key needs at least 12 characters. A short sentence works well.']);
    if ($('key1').value === $('example').textContent) found.push(['key1', 'That key is the example, which everyone can see. Make up your own.']);
    if ($('key1').value !== $('key2').value) found.push(['key2', 'The two keys do not match.']);
    if (entry.summary.trim().length < 3) found.push(['summary', 'The event summary needs at least 3 characters.']);
    return found;
  }

  // Asks where to save. Returns null in browsers that can only download. Must run
  // right after the click: Chrome refuses the window a few seconds later.
  async function chooseTarget(name) {
    if (!window.showSaveFilePicker) return null;
    try {
      return await window.showSaveFilePicker({
        suggestedName: name,
        types: [{ description: 'Journal entry', accept: { 'application/json': ['.json'] } }],
      });
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      return null;
    }
  }

  async function writeFile(target, name, text) {
    if (target) {
      const out = await target.createWritable();
      await out.write(text);
      await out.close();
      return;
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
  }

  async function save() {
    const entry = readForm();
    const found = problems(entry);
    if (found.length) {
      // One at a time, beside the field it is about: phones have no room for a list.
      say('Not saved. ' + found[0][1], 'error');
      $(found[0][0]).focus();
      return;
    }
    const editsInFile = edits;
    setBusy(true);
    try {
      const name = fileName(entry);
      const target = await chooseTarget(name);
      say('Encrypting...');
      await writeFile(target, name, await encryptEntry(entry, $('key1').value));
      savedEdits = editsInFile;
      say(target ? 'Saved and encrypted.'
        : 'Encrypted and sent to your browser\'s downloads. Check that the file is there before you close this page.', 'ok');
    } catch (error) {
      if (error.name === 'AbortError') say('Save cancelled. Nothing was written.');
      else say('Not saved: ' + error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  function chooseFile() {
    if (!$('key1').value) {
      say('Type the key for the entry first, then press Open.', 'error');
      $('key1').focus();
      return;
    }
    $('file').value = '';
    $('file').click();
  }

  async function openFile() {
    const file = $('file').files[0];
    if (!file || !okToReplace()) return;
    setBusy(true);
    say('Decrypting...');
    try {
      fillForm(await decryptEntry(await file.text(), $('key1').value));
      say('Opened ' + file.name, 'ok');
    } catch (error) {
      say(error instanceof JournalError ? error.message : 'Could not read the file: ' + error.message, 'error');
    } finally {
      setBusy(false);
    }
  }

  function start(entry, message) {
    if (!okToReplace()) return;
    fillForm({ ...entry, date: timestamp() });
    $('key1').value = '';
    $('key2').value = '';
    say(message);
  }

  function showIdea() {
    const quotes = globalThis.JournalQuotes;
    const [text, by] = quotes[Math.floor(Math.random() * quotes.length)];
    $('idea-text').textContent = text;
    $('idea-by').textContent = by;
    $('idea').hidden = false;
  }

  for (const name of FIELDS) $(name).addEventListener('input', () => { edits += 1; });
  // Browsers keep a left page in memory, and Back would show the writing again.
  window.addEventListener('pagehide', () => {
    fillForm({});
    $('key1').value = '';
    $('key2').value = '';
    say('');
  });
  // Runs when that empty page is shown again.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) $('date').value = timestamp();
  });
  document.addEventListener('input', () => {
    if ($('status').dataset.kind === 'error') say('');
  });
  $('new').addEventListener('click', () => start({}, 'New entry.'));
  $('sample').addEventListener('click', () => start(SAMPLE, 'Sample questions loaded. Write over them.'));
  $('ideas').addEventListener('click', showIdea);
  $('save').addEventListener('click', save);
  $('open').addEventListener('click', chooseFile);
  $('file').addEventListener('change', openFile);
  window.addEventListener('beforeunload', (event) => {
    if (edits !== savedEdits) event.preventDefault();
  });

  buildSigns();
  buildThemes();
  buildCredits();
  $('date').value = timestamp();
  if (!globalThis.crypto?.subtle) {
    setBusy(true);
    say('This browser will not encrypt on this page. Open it in a current version of Chrome, Edge, Firefox or Safari.', 'error');
  }
})();
