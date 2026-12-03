// Study-buddy chatbot powered by OpenRouter.
// The API key is typed in the settings panel and stored only in this browser's localStorage.
// It is never written to any file in the repo.
(function () {
  const DEFAULT_MODEL = 'nvidia/nemotron-3-ultra-550b-a55b:free';
  const K = { key: 'prep-or-key', model: 'prep-or-model', hist: 'prep-chat-history' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const css = document.createElement('style');
  css.textContent = `
  #cb-fab { position:fixed; right:18px; bottom:18px; z-index:20; border:0; border-radius:28px; padding:12px 18px; background:#2456a6; color:#fff; font:600 15px system-ui; cursor:pointer; box-shadow:0 2px 10px rgba(0,0,0,.25); }
  #cb-panel { position:fixed; right:18px; bottom:72px; z-index:20; width:min(400px, calc(100vw - 36px)); height:min(560px, calc(100vh - 100px)); background:#fff; border:1px solid #ccc; border-radius:10px; box-shadow:0 6px 24px rgba(0,0,0,.25); display:none; flex-direction:column; overflow:hidden; font:14px/1.5 system-ui, sans-serif; color:#222; }
  #cb-panel.open { display:flex; }
  #cb-head { display:flex; align-items:center; gap:8px; padding:10px 12px; background:#2456a6; color:#fff; font-weight:600; }
  #cb-head span { flex:1; }
  #cb-head button { background:transparent; border:0; color:#fff; cursor:pointer; font-size:13px; text-decoration:underline; }
  #cb-msgs { flex:1; overflow:auto; padding:12px; background:#f7f7f5; }
  .cb-m { margin:8px 0; padding:8px 11px; border-radius:8px; max-width:92%; white-space:pre-wrap; word-wrap:break-word; }
  .cb-m.u { background:#2456a6; color:#fff; margin-left:auto; }
  .cb-m.a { background:#fff; border:1px solid #ddd; }
  .cb-m.e { background:#fbe9e7; border:1px solid #e3b4ae; color:#8a1c14; }
  .cb-m code { background:#eee; padding:1px 4px; border-radius:3px; font-family:Consolas, monospace; font-size:13px; }
  .cb-m pre { background:#1e1e1e; color:#e6e6e6; padding:8px 10px; border-radius:6px; overflow:auto; margin:6px 0; white-space:pre; }
  .cb-m pre code { background:none; color:inherit; padding:0; }
  #cb-set { display:none; padding:10px 12px; background:#fffbe8; border-bottom:1px solid #eadf9f; }
  #cb-set.open { display:block; }
  #cb-set label { display:block; font-size:12px; margin-top:6px; color:#555; }
  #cb-set input { width:100%; padding:6px 8px; border:1px solid #ccc; border-radius:5px; font:13px Consolas, monospace; box-sizing:border-box; }
  #cb-set .note { font-size:12px; color:#555; margin-top:6px; }
  #cb-foot { display:flex; gap:6px; padding:8px; border-top:1px solid #ddd; background:#fff; }
  #cb-in { flex:1; resize:none; height:42px; padding:6px 8px; border:1px solid #ccc; border-radius:6px; font:14px system-ui; }
  #cb-send, #cb-save { background:#2456a6; color:#fff; border:0; border-radius:6px; padding:0 14px; cursor:pointer; font:600 14px system-ui; }
  #cb-save { padding:6px 12px; margin-top:8px; }
  #cb-send:disabled { opacity:.5; cursor:default; }
  .cb-chips { display:flex; flex-wrap:wrap; gap:6px; margin:6px 0; }
  .cb-chips button { background:#fff; border:1px solid #2456a6; color:#2456a6; border-radius:14px; padding:3px 10px; cursor:pointer; font-size:12.5px; }`;
  document.head.appendChild(css);

  const root = document.createElement('div');
  root.innerHTML = `
  <button id="cb-fab" title="Ask the study buddy">&#128172; Ask AI</button>
  <div id="cb-panel" role="dialog" aria-label="Study buddy chat">
    <div id="cb-head"><span>Study Buddy</span><button id="cb-gear">Settings</button><button id="cb-clear">Clear</button><button id="cb-x">Close</button></div>
    <div id="cb-set">
      <label>OpenRouter API key</label><input id="cb-key" type="password" placeholder="sk-or-..." autocomplete="off">
      <label>Model</label><input id="cb-model" type="text">
      <div class="note">Stored only in this browser (localStorage). It is never sent anywhere except openrouter.ai. Get a key at openrouter.ai/keys.</div>
      <button id="cb-save">Save</button>
    </div>
    <div id="cb-msgs"></div>
    <div id="cb-foot"><textarea id="cb-in" placeholder="Ask about the page you are reading..."></textarea><button id="cb-send">Send</button></div>
  </div>`;
  document.body.appendChild(root);

  const $ = id => document.getElementById(id);
  const panel = $('cb-panel'), msgs = $('cb-msgs'), input = $('cb-in'), send = $('cb-send');
  let history = [];
  try { history = JSON.parse(localStorage.getItem(K.hist) || '[]'); } catch (e) { history = []; }

  function render(text) {
    // tiny, safe markdown: code fences, inline code, bold
    let out = esc(text).replace(/```[a-zA-Z]*\n?([\s\S]*?)```/g, (_, c) => `<pre><code>${c.replace(/\n$/, '')}</code></pre>`);
    out = out.replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    return out;
  }
  function add(role, text) {
    const d = document.createElement('div');
    d.className = 'cb-m ' + role;
    d.innerHTML = role === 'u' || role === 'e' ? esc(text) : render(text);
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function welcome() {
    msgs.innerHTML = '';
    add('a', 'Hi! I can explain the page you are on in simpler words, give another example, or quiz you. Try one of these:');
    const c = document.createElement('div'); c.className = 'cb-chips';
    ['Explain this page in simpler words', 'Give me a real-life example', 'Quiz me with 3 questions', 'What should I remember for the exam?'].forEach(t => {
      const b = document.createElement('button'); b.textContent = t; b.onclick = () => ask(t); c.appendChild(b);
    });
    msgs.appendChild(c);
  }
  function restore() {
    if (!history.length) return welcome();
    msgs.innerHTML = '';
    history.forEach(m => add(m.role === 'user' ? 'u' : 'a', m.content));
  }

  function pageContext() {
    const h1 = document.querySelector('h1');
    const lesson = document.querySelector('.lesson');
    return {
      title: h1 ? h1.innerText : '',
      text: lesson ? lesson.innerText.slice(0, 3500) : ''
    };
  }

  async function ask(text) {
    text = (text || input.value).trim();
    if (!text) return;
    const key = localStorage.getItem(K.key);
    if (!key) { $('cb-set').classList.add('open'); add('e', 'Add your OpenRouter API key in Settings first.'); return; }
    input.value = '';
    const model = localStorage.getItem(K.model) || DEFAULT_MODEL;
    if (!history.length) msgs.innerHTML = '';
    add('u', text);
    history.push({ role: 'user', content: text });
    const ctx = pageContext();
    const system = 'You are a friendly study buddy inside a placement-prep app for a first-year-level learner (about 18 years old). ' +
      'Explain in short, simple sentences with everyday analogies and small examples. Prefer Python for code. Be accurate; if unsure, say so. ' +
      'Keep answers under 200 words unless asked for more.' +
      (ctx.title ? `\n\nThe learner is currently viewing: "${ctx.title}".` : '') +
      (ctx.text ? `\nPage content (for reference):\n${ctx.text}` : '');
    const wait = add('a', 'Thinking...');
    send.disabled = true;
    try {
      const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json', 'HTTP-Referer': location.origin, 'X-Title': 'Prep-Library' },
        body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, ...history.slice(-12)] })
      });
      let data = null;
      try { data = await r.json(); } catch (e) { /* non-JSON body */ }
      if (!r.ok) {
        const msg = (data && data.error && (data.error.message || data.error)) || ('HTTP ' + r.status);
        throw new Error(r.status === 401 ? 'Invalid or missing API key (' + msg + '). Check Settings.' : r.status === 429 ? 'Rate limited (' + msg + '). Wait a bit and try again.' : String(msg));
      }
      const reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!reply) throw new Error('The model returned an empty reply. Try again or pick another model in Settings.');
      wait.innerHTML = render(reply);
      history.push({ role: 'assistant', content: reply });
      history = history.slice(-20);
      localStorage.setItem(K.hist, JSON.stringify(history));
    } catch (e) {
      wait.className = 'cb-m e';
      wait.textContent = (e instanceof TypeError ? 'Network error: could not reach openrouter.ai. Check your internet connection.' : e.message);
      history.pop();   // drop the unanswered question so the history stays consistent
    } finally {
      send.disabled = false;
      msgs.scrollTop = msgs.scrollHeight;
    }
  }

  $('cb-fab').onclick = () => { panel.classList.toggle('open'); if (panel.classList.contains('open')) { if (!localStorage.getItem(K.key)) $('cb-set').classList.add('open'); input.focus(); } };
  $('cb-x').onclick = () => panel.classList.remove('open');
  $('cb-gear').onclick = () => { $('cb-key').value = ''; $('cb-key').placeholder = localStorage.getItem(K.key) ? '(saved - type to replace)' : 'sk-or-...'; $('cb-model').value = localStorage.getItem(K.model) || DEFAULT_MODEL; $('cb-set').classList.toggle('open'); };
  $('cb-save').onclick = () => {
    const k = $('cb-key').value.trim(), m = $('cb-model').value.trim();
    if (k) localStorage.setItem(K.key, k);
    localStorage.setItem(K.model, m || DEFAULT_MODEL);
    $('cb-set').classList.remove('open');
    add('a', 'Saved. Model: ' + (m || DEFAULT_MODEL));
  };
  $('cb-clear').onclick = () => { history = []; localStorage.removeItem(K.hist); welcome(); };
  send.onclick = () => ask();
  input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(); } };
  restore();
})();
