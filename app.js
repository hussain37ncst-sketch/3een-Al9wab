/* عين الصواب / Ein Al-Sawab - Bilingual Game Logic */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const LEVELS = [1, 2, 3, 4]; // 200, 400, 600, 800 points
const BS_RTL = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css';
const BS_LTR = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';

const I18N = {
  ar: {
    brand: '🎯 عين الصواب',
    lang_btn: '🌐 English',
    theme_emerald: 'زمردي وعنبر',
    theme_dark: 'الوضع الليلي',
    theme_heritage: 'تراثي',
    teams_heading: 'الفرق (٢ – ٤)',
    add_team: '+ إضافة فريق',
    team_default: i => `الفريق ${i}`,
    timer_heading: 'مؤقت السؤال',
    timer_15: '١٥ ثانية',
    timer_30: '٣٠ ثانية',
    timer_45: '٤٥ ثانية',
    difficulty_note: '💡 تتدرج صعوبة الأسئلة تلقائياً حسب النقاط (200 سهل ← 800 صعب).',
    cats_heading: 'اختر الفئات',
    random_cats: '🎲 اختيار عشوائي',
    clear_cats: '✖ مسح التحديد',
    start_game: 'ابدأ اللعب',
    game_history: '📜 سجل الألعاب',
    reset_q_history: 'مسح سجل الأسئلة',
    undo: '↩ تراجع عن آخر إجراء',
    end_game: 'إنهاء اللعبة',
    t_start: '▶ ابدأ',
    t_pause: '⏸ إيقاف',
    t_reset: '↺ إعادة',
    show_answer: 'إظهار الإجابة',
    nobody: 'لا أحد',
    podium_title: '🏆 النتيجة النهائية',
    back_home: 'العودة إلى الرئيسية',
    new_game: 'لعبة جديدة',
    hist_modal_title: '📜 سجل ألعاب عين الصواب',
    hist_clear_all: 'حذف الكل',
    close: 'إغلاق',
    pick_alert: n => `يرجى اختيار ${n} فئات للبدء`,
    reset_done: 'تم مسح سجل الأسئلة المستخدمة. ستظهر جميع الأسئلة مجدداً!',
    confirm_end: 'هل تريد إنهاء اللعبة وعرض النتيجة النهائية؟',
    level_meta: (cat, lvl, pts) => `${cat} • المستوى ${lvl} • ${pts} نقطة`,
    turn_label: name => `الدور: ${name}`,
    q_count: n => `${n} سؤال`,
    selected_count: (s, n) => `${s} / ${n} مختارة`,
    groups: {
      entertainment: 'الترفيه والفنون',
      geek: 'الألعاب والأنمي والسيارات',
      knowledge: 'المعرفة والعالم',
      lifestyle: 'كرة القدم والتحدي'
    }
  },
  en: {
    brand: '🎯 Ein Al-Sawab',
    lang_btn: '🌐 العربية',
    theme_emerald: 'Emerald & Amber',
    theme_dark: 'Midnight Dark',
    theme_heritage: 'Desert Heritage',
    teams_heading: 'Teams (2 – 4)',
    add_team: '+ Add Team',
    team_default: i => `Team ${i}`,
    timer_heading: 'Question Timer',
    timer_15: '15 sec',
    timer_30: '30 sec',
    timer_45: '45 sec',
    difficulty_note: '💡 Difficulty scales automatically with points (200 Easy → 800 Expert).',
    cats_heading: 'Select Categories',
    random_cats: '🎲 Random 6',
    clear_cats: '✖ Clear',
    start_game: 'Start Game',
    game_history: '📜 Game History',
    reset_q_history: 'Reset Question History',
    undo: '↩ Undo Last Action',
    end_game: 'End Game',
    t_start: '▶ Start',
    t_pause: '⏸ Pause',
    t_reset: '↺ Reset',
    show_answer: 'Show Answer',
    nobody: 'No One',
    podium_title: '🏆 Final Standings',
    back_home: 'Back to Home',
    new_game: 'New Game',
    hist_modal_title: '📜 Ein Al-Sawab Game History',
    hist_clear_all: 'Clear All',
    close: 'Close',
    pick_alert: n => `Please select ${n} categories to start.`,
    reset_done: 'Question history cleared! All questions are back in rotation.',
    confirm_end: 'End the current game and show the final podium?',
    level_meta: (cat, lvl, pts) => `${cat} • Level ${lvl} • ${pts} pts`,
    turn_label: name => `Turn: ${name}`,
    q_count: n => `${n} Qs`,
    selected_count: (s, n) => `${s} / ${n} selected`,
    groups: {
      entertainment: 'Entertainment & Music',
      geek: 'Gaming, Anime & Cars',
      knowledge: 'Knowledge & World',
      lifestyle: 'Football, Food & Logic'
    }
  }
};

let lang = LS('as_lang', 'ar') === 'en' ? 'en' : 'ar';
const T = key => I18N[lang][key];

let G = { id: null, teams: [], cats: [], tiles: {}, turn: 0, hist: [], timer: 15, cur: null };
let teamNames = [I18N[lang].team_default(1), I18N[lang].team_default(2)];
let picked = new Set(), muted = LS('as_mute', false), tmr = null, left = 0;
const avail = CATS.filter(c => QUESTIONS[c.id]);
const NEED = Math.min(6, avail.length);
const catOf = id => CATS.find(c => c.id === id);
const catName = c => c ? (c[lang] || c.ar) : '';
let qModal, podModal, gamesModal;

/* ---------- Web Audio sound effects ---------- */
let ac;
function beep(f, d, type = 'sine', v = .15) {
  if (muted) return;
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = f; g.gain.value = v;
  o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
}
const SFX = {
  tick: () => beep(900, .05),
  buzz: () => beep(150, .9, 'sawtooth'),
  ok: () => { beep(660, .15); setTimeout(() => beep(880, .3), 150); },
  bad: () => beep(200, .4, 'square')
};

/* ---------- Theme, language & mute ---------- */
function setTheme(t) {
  const valid = ['emerald', 'dark', 'heritage'].includes(t) ? t : 'emerald';
  document.documentElement.dataset.theme = valid;
  $('#themeSel').value = valid;
  save('as_theme', valid);
}

function setMute(m) {
  muted = m;
  $('#muteBtn').textContent = m ? '🔇' : '🔊';
  save('as_mute', m);
}

function applyLang(newLang) {
  lang = newLang === 'en' ? 'en' : 'ar';
  save('as_lang', lang);
  GameHistory.setLang(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  const bsCss = $('#bsCss');
  const targetHref = lang === 'ar' ? BS_RTL : BS_LTR;
  if (bsCss && bsCss.href !== targetHref) bsCss.href = targetHref;

  $('#brandTitle').textContent = T('brand');
  $('#langBtn').textContent = T('lang_btn');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (typeof I18N[lang][key] === 'string') {
      el.textContent = I18N[lang][key];
    }
  });

  const other = lang === 'en' ? 'ar' : 'en';
  teamNames = teamNames.map((n, idx) =>
    n === I18N[other].team_default(idx + 1) ? I18N[lang].team_default(idx + 1) : n
  );

  renderTeams();
  renderCats();
  if (!$('#game').classList.contains('d-none')) renderAll();
  if (G.cur && $('#qModal').classList.contains('show')) renderCurrentQuestion();
}

/* ---------- Setup ---------- */
function renderTeams() {
  $('#teamInputs').innerHTML = teamNames.map((n, i) =>
    `<div class="input-group mb-2"><span class="input-group-text">${i + 1}</span>
     <input class="form-control" value="${esc(n)}" data-i="${i}">
     ${teamNames.length > 2 ? `<button class="btn btn-outline-danger" type="button" data-rm="${i}">✕</button>` : ''}</div>`).join('');
  $('#addTeam').disabled = teamNames.length >= 4;
}

function catTotalQuestions(cid) {
  const q = QUESTIONS[cid];
  if (!q) return 0;
  return LEVELS.reduce((acc, l) => acc + (q[l]?.length || 0), 0);
}

function renderCats() {
  $('#catHint').textContent = T('selected_count')(picked.size, NEED);
  const groups = ['entertainment', 'geek', 'knowledge', 'lifestyle'];
  let html = '';
  groups.forEach(gKey => {
    const list = CATS.filter(c => c.group === gKey && QUESTIONS[c.id]);
    if (!list.length) return;
    html += `<div class="cat-group-title">${esc(T('groups')[gKey])}</div>`;
    html += `<div class="cat-grid">`;
    html += list.map(c => {
      const isOn = picked.has(c.id);
      const count = catTotalQuestions(c.id);
      return `
        <button type="button" class="cat-card ${isOn ? 'on' : ''}" data-c="${c.id}">
          <span class="cat-check">✓</span>
          <span class="cat-icon">${c.icon}</span>
          <span class="cat-name">${esc(catName(c))}</span>
          <span class="cat-count">${esc(T('q_count')(count))}</span>
        </button>`;
    }).join('');
    html += `</div>`;
  });
  $('#catPick').innerHTML = html;
}

function pickRandomCats() {
  const pool = [...avail].sort(() => Math.random() - 0.5).slice(0, NEED);
  picked = new Set(pool.map(c => c.id));
  renderCats();
}

function startGame() {
  if (picked.size !== NEED) return alert(T('pick_alert')(NEED));
  G = {
    id: 'game_' + Date.now().toString(36),
    teams: teamNames.map((n, i) => ({ name: n.trim() || T('team_default')(i + 1), score: 0 })),
    cats: [...picked],
    tiles: {},
    turn: 0,
    hist: [],
    timer: G.timer,
    cur: null
  };
  GameHistory.upsert(G.id, G.teams);
  $('#setup').classList.add('d-none');
  $('#game').classList.remove('d-none');
  renderAll();
}

/* ---------- Board & scoreboard ---------- */
function renderAll() { renderBoard(); renderScores(); }
function renderBoard() {
  $('#board').style.setProperty('--n', G.cats.length);
  let h = G.cats.map(c => `<div class="cat-head">${catOf(c).icon}<br>${esc(catName(catOf(c)))}</div>`).join('');
  LEVELS.forEach(l => G.cats.forEach(c => {
    const k = c + '-' + l, u = G.tiles[k];
    h += `<button class="tile ${u ? 'used' : ''}" type="button" data-k="${k}" ${u ? 'disabled' : ''}>${l * 200}</button>`;
  }));
  $('#board').innerHTML = h;
}
function renderScores() {
  $('#scoreboard').innerHTML = G.teams.map((t, i) =>
    `<div class="sj-card score ${i === G.turn ? 'active' : ''}">
      <div class="fw-bold">${esc(t.name)}${i === G.turn ? ' 🎤' : ''}</div>
      <div class="pts">${t.score}</div>
      <div class="btn-group btn-group-sm">
        <button class="btn btn-outline-danger" type="button" data-adj="${i}" data-d="-100">−100</button>
        <button class="btn btn-outline-success" type="button" data-adj="${i}" data-d="100">+100</button>
      </div>
    </div>`).join('');
}

/* ---------- Undo history ---------- */
function snap() { G.hist.push(JSON.stringify({ s: G.teams.map(t => t.score), turn: G.turn, tiles: G.tiles })); }
function undo() {
  if (!G.hist.length) return;
  const p = JSON.parse(G.hist.pop());
  G.teams.forEach((t, i) => t.score = p.s[i]);
  G.turn = p.turn;
  G.tiles = p.tiles;
  GameHistory.upsert(G.id, G.teams);
  renderAll();
}

/* ---------- Question flow (random, no repeats across games) ---------- */
function renderCurrentQuestion() {
  if (!G.cur) return;
  const { c, l, idx } = G.cur;
  const item = QUESTIONS[c][l][idx];
  const [q, a] = item[lang] || item.ar;
  $('#qMeta').textContent = T('level_meta')(catName(catOf(c)), l, l * 200);
  $('#qTurn').textContent = T('turn_label')(G.teams[G.turn].name);
  $('#qText').textContent = q;
  $('#qAns').textContent = a;
  $('#awardRow').innerHTML = G.teams.map((t, i) =>
    `<button class="btn btn-success" type="button" data-aw="${i}">${esc(t.name)}</button>`
  ).join('') + `<button class="btn btn-secondary" type="button" data-aw="-1">${esc(T('nobody'))}</button>`;
}

function openQ(k) {
  const [c, l] = k.split('-');
  const pool = QUESTIONS[c][l];
  const used = new Set(LS('as_used', []));
  const ids = pool.map((_, i) => `${c}${l}_${i}`);
  let free = ids.filter(id => !used.has(id));
  if (!free.length) { ids.forEach(id => used.delete(id)); free = ids; }
  const id = free[Math.random() * free.length | 0];
  used.add(id);
  save('as_used', [...used]);

  const idx = +id.split('_')[1];
  G.cur = { k, c, l: +l, idx };
  renderCurrentQuestion();
  $('#qAns').classList.add('d-none');
  $('#awardRow').classList.add('d-none');
  $('#showAns').classList.remove('d-none');
  resetTimer();
  qModal.show();
  startTimer();
}

function resolve(t) {
  snap();
  if (t >= 0) { G.teams[t].score += G.cur.l * 200; SFX.ok(); } else SFX.bad();
  G.tiles[G.cur.k] = 1;
  G.turn = (G.turn + 1) % G.teams.length;
  GameHistory.upsert(G.id, G.teams);
  qModal.hide();
  renderAll();
  if (Object.keys(G.tiles).length === G.cats.length * LEVELS.length) setTimeout(podium, 500);
}

/* ---------- Timer ---------- */
function drawTimer() { $('#tNum').textContent = left; $('#tBar').style.width = (left / G.timer * 100) + '%'; }
function stopTimer() { clearInterval(tmr); tmr = null; }
function resetTimer() { stopTimer(); left = G.timer; drawTimer(); }
function startTimer() {
  if (tmr || left <= 0) return;
  tmr = setInterval(() => {
    left--;
    drawTimer();
    if (left <= 0) { stopTimer(); SFX.buzz(); } else SFX.tick();
  }, 1000);
}

function podium() {
  GameHistory.upsert(G.id, G.teams);
  const r = [...G.teams].sort((a, b) => b.score - a.score);
  $('#podium').innerHTML = r.map((t, i) =>
    `<div class="podium-row">${['🥇', '🥈', '🥉', '4️⃣'][i]} ${esc(t.name)} — ${t.score}</div>`
  ).join('');
  podModal.show();
}

function openHistoryModal() {
  GameHistory.render($('#gamesList'));
  gamesModal.show();
}

/* ---------- Events ---------- */
document.addEventListener('DOMContentLoaded', () => {
  qModal = new bootstrap.Modal('#qModal');
  podModal = new bootstrap.Modal('#podiumModal');
  gamesModal = new bootstrap.Modal('#gamesModal');
  GameHistory.bind($('#gamesList'), $('#clearAllGames'));

  setTheme(LS('as_theme', 'emerald'));
  setMute(muted);
  applyLang(lang);

  $('#langBtn').onclick = () => applyLang(lang === 'ar' ? 'en' : 'ar');
  $('#themeSel').onchange = e => setTheme(e.target.value);
  $('#muteBtn').onclick = () => setMute(!muted);

  $('#addTeam').onclick = () => {
    if (teamNames.length < 4) {
      teamNames.push(T('team_default')(teamNames.length + 1));
      renderTeams();
    }
  };
  $('#teamInputs').addEventListener('input', e => {
    if (e.target.dataset.i) teamNames[+e.target.dataset.i] = e.target.value;
  });
  $('#teamInputs').addEventListener('click', e => {
    const r = e.target.dataset.rm;
    if (r !== undefined) { teamNames.splice(+r, 1); renderTeams(); }
  });

  $('#timerOpt').onclick = e => {
    const btn = e.target.closest('button[data-t]');
    if (!btn) return;
    G.timer = +btn.dataset.t;
    [...$('#timerOpt').children].forEach(b => b.classList.toggle('active', b === btn));
  };
  G.timer = 15;

  $('#catPick').onclick = e => {
    const card = e.target.closest('.cat-card');
    if (!card) return;
    const c = card.dataset.c;
    if (picked.has(c)) picked.delete(c);
    else if (picked.size < NEED) picked.add(c);
    renderCats();
  };
  $('#randCatsBtn').onclick = pickRandomCats;
  $('#clearCatsBtn').onclick = () => { picked.clear(); renderCats(); };

  $('#startBtn').onclick = startGame;
  $('#openHistBtn').onclick = openHistoryModal;
  $('#gameHistBtn').onclick = openHistoryModal;
  $('#podiumHistBtn').onclick = () => { podModal.hide(); openHistoryModal(); };

  $('#resetHist').onclick = () => {
    try { localStorage.removeItem('as_used'); } catch {}
    alert(T('reset_done'));
  };

  $('#board').onclick = e => { const k = e.target.dataset.k; if (k) openQ(k); };
  $('#scoreboard').onclick = e => {
    const i = e.target.dataset.adj;
    if (i === undefined) return;
    snap();
    G.teams[+i].score += +e.target.dataset.d;
    GameHistory.upsert(G.id, G.teams);
    renderScores();
  };
  $('#undoBtn').onclick = undo;
  $('#endBtn').onclick = () => confirm(T('confirm_end')) && podium();
  $('#showAns').onclick = () => {
    $('#qAns').classList.remove('d-none');
    $('#awardRow').classList.remove('d-none');
    $('#showAns').classList.add('d-none');
    stopTimer();
  };
  $('#awardRow').onclick = e => { const a = e.target.dataset.aw; if (a !== undefined) resolve(+a); };
  $('#tStart').onclick = startTimer;
  $('#tPause').onclick = stopTimer;
  $('#tReset').onclick = resetTimer;
  $('#qModal').addEventListener('hidden.bs.modal', stopTimer);
});
