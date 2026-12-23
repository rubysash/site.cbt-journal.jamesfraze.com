// The page's behavior. See docs/ref-spec.md, "Behavior".
(function () {
  'use strict';

  const { encryptEntry, decryptEntry, JournalError } = globalThis.JournalCrypto;
  const $ = (id) => document.getElementById(id);
  const FIELDS = ['word', 'date', 'summary', 'perception', 'reality', 'opportunity'];
  const SAMPLE = {
    word: 'Keyword',
    summary: 'Summarize Succinctly',
    perception: "- How did you feel? What do you think happened?\n- What's the worst that it could be?\n- What emotions are you feeling?\n- What reasons do you have for these emotions?",
    reality: '- What are the verifiable facts?\n- If you cannot prove it, do not put it here!\n- Why do you feel this way?',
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
    return Object.fromEntries(FIELDS.map((name) => [name, $(name).value]));
  }

  function fillForm(entry) {
    for (const name of FIELDS) $(name).value = entry[name] ?? '';
    savedEdits = edits;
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
    if ($('key1').value.length < 8) found.push(['key1', 'The key needs at least 8 characters.']);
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
      say('Not saved. ' + found.map((p) => p[1]).join(' '), 'error');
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
  $('new').addEventListener('click', () => start({}, 'New entry.'));
  $('sample').addEventListener('click', () => start(SAMPLE, 'Sample questions loaded. Write over them.'));
  $('ideas').addEventListener('click', showIdea);
  $('save').addEventListener('click', save);
  $('open').addEventListener('click', chooseFile);
  $('file').addEventListener('change', openFile);
  window.addEventListener('beforeunload', (event) => {
    if (edits !== savedEdits) event.preventDefault();
  });

  $('date').value = timestamp();
  if (!globalThis.crypto?.subtle) {
    setBusy(true);
    say('This browser will not encrypt on this page. Open it in a current version of Chrome, Edge, Firefox or Safari.', 'error');
  }
})();
