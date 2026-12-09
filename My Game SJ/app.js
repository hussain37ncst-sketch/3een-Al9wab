/* عين الصواب - Game Logic */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const LEVELS = [1, 2, 3, 4]; // 200, 400, 600, 800 points only

let G = { id: null, teams: [], cats: [], tiles: {}, turn: 0, hist: [], timer: 15, cur: null };
let teamNames = ['الفريق الأول', 'الفريق الثاني'];
let picked = new Set(), muted = LS('as_mute', false), tmr = null, left = 0;
const avail = CATS.filter(c => QUESTIONS[c.id]);
const NEED = Math.min(6, avail.length);
const catOf = id => CATS.find(c => c.id === id);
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

/* ---------- Theme & mute ---------- */
function setTheme(t) { document.documentElement.dataset.theme = t; $('#themeSel').value = t; save('as_theme', t); }
function setMute(m) { muted = m; $('#muteBtn').textContent = m ? '🔇' : '🔊'; save('as_mute', m); }

/* ---------- Setup ---------- */
function renderTeams() {
  $('#teamInputs').innerHTML = teamNames.map((n, i) =>
    `<div class="input-group mb-2"><span class="input-group-text">${i + 1}</span>
     <input class="form-control" value="${esc(n)}" data-i="${i}">
     ${teamNames.length > 2 ? `<button class="btn btn-outline-danger" data-rm="${i}">✕</button>` : ''}</div>`).join('');
  $('#addTeam').disabled = teamNames.length >= 4;
}
function renderCats() {
  $('#catHint').textContent = `(اختر ${NEED})`;
  $('#catPick').innerHTML = CATS.map(c => {
    const ok = !!QUESTIONS[c.id];
    return `<button class="chip ${picked.has(c.id) ? 'on' : ''}" data-c="${c.id}" ${ok ? '' : 'disabled title="قريباً"'}>${c.icon} ${c.name}</button>`;
  }).join('');
}
function startGame() {
  if (picked.size !== NEED) return alert(`اختر ${NEED} فئات`);
  G = {
    id: 'game_' + Date.now().toString(36),
    teams: teamNames.map((n, i) => ({ name: n.trim() || `فريق ${i + 1}`, score: 0 })),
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
  let h = G.cats.map(c => `<div class="cat-head">${catOf(c).icon}<br>${catOf(c).name}</div>`).join('');
  LEVELS.forEach(l => G.cats.forEach(c => {
    const k = c + '-' + l, u = G.tiles[k];
    h += `<button class="tile ${u ? 'used' : ''}" data-k="${k}" ${u ? 'disabled' : ''}>${l * 200}</button>`;
  }));
  $('#board').innerHTML = h;
}
function renderScores() {
  $('#scoreboard').innerHTML = G.teams.map((t, i) =>
    `<div class="sj-card score ${i === G.turn ? 'active' : ''}">
      <div class="fw-bold">${esc(t.name)}${i === G.turn ? ' 🎤' : ''}</div>
      <div class="pts">${t.score}</div>
      <div class="btn-group btn-group-sm"><button class="btn btn-outline-danger" data-adj="${i}" data-d="-100">−100</button>
      <button class="btn btn-outline-success" data-adj="${i}" data-d="100">+100</button></div>
    </div>`).join('');
}

/* ---------- Undo history ---------- */
function snap() { G.hist.push(JSON.stringify({ s: G.teams.map(t => t.score), turn: G.turn, tiles: G.tiles })); }
function undo() {
  if (!G.hist.length) return;
  const p = JSON.parse(G.hist.pop());
  G.teams.forEach((t, i) => t.score = p.s[i]); G.turn = p.turn; G.tiles = p.tiles;
  GameHistory.upsert(G.id, G.teams);
  renderAll();
}

/* ---------- Question flow (random, no repeats across games) ---------- */
function openQ(k) {
  const [c, l] = k.split('-'), pool = QUESTIONS[c][l];
  const used = new Set(LS('as_used', []));
  const ids = pool.map((_, i) => `${c}${l}_${i}`);
  let free = ids.filter(id => !used.has(id));
  if (!free.length) { ids.forEach(id => used.delete(id)); free = ids; }
  const id = free[Math.random() * free.length | 0];
  used.add(id); save('as_used', [...used]);
  const [q, a] = pool[+id.split('_')[1]];
  G.cur = { k, l: +l };
  $('#qMeta').textContent = `${catOf(c).name} • المستوى ${l} • ${l * 200} نقطة`;
  $('#qTurn').textContent = `الدور: ${G.teams[G.turn].name}`;
  $('#qText').textContent = q; $('#qAns').textContent = a;
  $('#qAns').classList.add('d-none'); $('#awardRow').classList.add('d-none'); $('#showAns').classList.remove('d-none');
  $('#awardRow').innerHTML = G.teams.map((t, i) => `<button class="btn btn-success" data-aw="${i}">${esc(t.name)}</button>`).join('')
    + `<button class="btn btn-secondary" data-aw="-1">لا أحد</button>`;
  resetTimer(); qModal.show(); startTimer();
}
function resolve(t) {
  snap();
  if (t >= 0) { G.teams[t].score += G.cur.l * 200; SFX.ok(); } else SFX.bad();
  G.tiles[G.cur.k] = 1; G.turn = (G.turn + 1) % G.teams.length;
  GameHistory.upsert(G.id, G.teams);
  qModal.hide(); renderAll();
  if (Object.keys(G.tiles).length === G.cats.length * LEVELS.length) setTimeout(podium, 500);
}

/* ---------- Timer ---------- */
function drawTimer() { $('#tNum').textContent = left; $('#tBar').style.width = (left / G.timer * 100) + '%'; }
function stopTimer() { clearInterval(tmr); tmr = null; }
function resetTimer() { stopTimer(); left = G.timer; drawTimer(); }
function startTimer() {
  if (tmr || left <= 0) return;
  tmr = setInterval(() => { left--; drawTimer(); if (left <= 0) { stopTimer(); SFX.buzz(); } else SFX.tick(); }, 1000);
}

function podium() {
  GameHistory.upsert(G.id, G.teams);
  const r = [...G.teams].sort((a, b) => b.score - a.score);
  $('#podium').innerHTML = r.map((t, i) => `<div class="podium-row">${['🥇', '🥈', '🥉', '4️⃣'][i]} ${esc(t.name)} — ${t.score}</div>`).join('');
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

  setTheme(LS('as_theme', 'classic')); setMute(muted); renderTeams(); renderCats();
  $('#themeSel').onchange = e => setTheme(e.target.value);
  $('#muteBtn').onclick = () => setMute(!muted);
  $('#addTeam').onclick = () => { if (teamNames.length < 4) { teamNames.push(`الفريق ${teamNames.length + 1}`); renderTeams(); } };
  $('#teamInputs').addEventListener('input', e => { if (e.target.dataset.i) teamNames[+e.target.dataset.i] = e.target.value; });
  $('#teamInputs').addEventListener('click', e => { const r = e.target.dataset.rm; if (r !== undefined) { teamNames.splice(+r, 1); renderTeams(); } });
  $('#timerOpt').onclick = e => { if (!e.target.dataset.t) return; G.timer = +e.target.dataset.t;
    [...$('#timerOpt').children].forEach(b => b.classList.toggle('active', b === e.target)); };
  G.timer = 15;
  $('#catPick').onclick = e => { const c = e.target.dataset.c; if (!c) return;
    if (picked.has(c)) picked.delete(c); else if (picked.size < NEED) picked.add(c); renderCats(); };
  $('#startBtn').onclick = startGame;
  $('#openHistBtn').onclick = openHistoryModal;
  $('#gameHistBtn').onclick = openHistoryModal;
  $('#podiumHistBtn').onclick = () => { podModal.hide(); openHistoryModal(); };
  $('#resetHist').onclick = () => { try { localStorage.removeItem('as_used'); } catch {} alert('تم مسح سجل الأسئلة'); };
  $('#board').onclick = e => { const k = e.target.dataset.k; if (k) openQ(k); };
  $('#scoreboard').onclick = e => { const i = e.target.dataset.adj; if (i === undefined) return;
    snap(); G.teams[+i].score += +e.target.dataset.d; GameHistory.upsert(G.id, G.teams); renderScores(); };
  $('#undoBtn').onclick = undo;
  $('#endBtn').onclick = () => confirm('إنهاء اللعبة؟') && podium();
  $('#showAns').onclick = () => { $('#qAns').classList.remove('d-none'); $('#awardRow').classList.remove('d-none'); $('#showAns').classList.add('d-none'); stopTimer(); };
  $('#awardRow').onclick = e => { const a = e.target.dataset.aw; if (a !== undefined) resolve(+a); };
  $('#tStart').onclick = startTimer; $('#tPause').onclick = stopTimer; $('#tReset').onclick = resetTimer;
  $('#qModal').addEventListener('hidden.bs.modal', stopTimer);
});