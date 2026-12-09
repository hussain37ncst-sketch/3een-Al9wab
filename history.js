/* عين الصواب / Ein Al-Sawab - Game History Storage & UI Manager (GitHub Pages compatible) */
const GameHistory = (() => {
  const KEY = 'as_games_v1';
  let memoryFallback = [];
  let lang = 'ar';

  const TXT = {
    ar: {
      empty: 'لا توجد ألعاب محفوظة في السجل حتى الآن.',
      edit: 'تعديل',
      del: 'حذف',
      save: 'حفظ',
      cancel: 'إلغاء',
      teamPlaceholder: 'اسم الفريق',
      ptsPlaceholder: 'النقاط',
      teamDefault: 'فريق',
      confirmClear: 'هل تريد حذف جميع الألعاب المحفوظة؟'
    },
    en: {
      empty: 'No saved games in history yet.',
      edit: 'Edit',
      del: 'Delete',
      save: 'Save',
      cancel: 'Cancel',
      teamPlaceholder: 'Team name',
      ptsPlaceholder: 'Points',
      teamDefault: 'Team',
      confirmClear: 'Delete all saved games from history?'
    }
  };

  const t = k => (TXT[lang] || TXT.ar)[k];

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'ar';
  }

  function read() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [...memoryFallback];
    }
  }

  function write(list) {
    memoryFallback = [...list];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list));
    } catch {}
  }

  function upsert(gameId, teams) {
    if (!gameId || !Array.isArray(teams) || !teams.length) return;
    const list = read();
    const cleanTeams = teams.map((tItem, i) => ({
      name: (tItem.name || '').trim() || `${t('teamDefault')} ${i + 1}`,
      score: Number(tItem.score) || 0
    }));
    const dateStr = new Date().toLocaleString(lang === 'ar' ? 'ar-BH' : 'en-US');
    const idx = list.findIndex(item => item.id === gameId);
    if (idx >= 0) {
      list[idx].teams = cleanTeams;
      list[idx].updatedAt = dateStr;
    } else {
      list.unshift({
        id: gameId,
        date: dateStr,
        teams: cleanTeams
      });
    }
    write(list);
  }

  function remove(id) {
    write(read().filter(g => g.id !== id));
  }

  function clear() {
    write([]);
  }

  function updateEntry(id, teams) {
    const list = read();
    const item = list.find(g => g.id === id);
    if (!item) return;
    item.teams = teams.map((tItem, i) => ({
      name: (tItem.name || '').trim() || `${t('teamDefault')} ${i + 1}`,
      score: parseInt(tItem.score, 10) || 0
    }));
    write(list);
  }

  function render(container) {
    const list = read();
    if (!list.length) {
      container.innerHTML = `<p class="text-center text-muted my-4">${esc(t('empty'))}</p>`;
      return;
    }
    container.innerHTML = list.map(g => {
      const sorted = [...g.teams].sort((a, b) => b.score - a.score);
      const topScore = sorted[0]?.score ?? 0;
      return `
        <div class="hist-item" data-gid="${esc(g.id)}">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <small class="text-muted">📅 ${esc(g.date || '')}</small>
            <div class="d-flex gap-1">
              <button type="button" class="btn btn-sm btn-sj-outline" data-edit="${esc(g.id)}">${esc(t('edit'))}</button>
              <button type="button" class="btn btn-sm btn-danger" data-del="${esc(g.id)}">${esc(t('del'))}</button>
            </div>
          </div>
          <div class="d-flex flex-wrap gap-2">
            ${g.teams.map(tItem => `
              <span class="badge fs-6 ${tItem.score === topScore && topScore > 0 ? 'bg-warning text-dark' : 'bg-secondary'}">
                ${esc(tItem.name)}: ${tItem.score}
              </span>`).join('')}
          </div>
        </div>`;
    }).join('');
  }

  function openEdit(container, id) {
    const item = read().find(g => g.id === id);
    const box = container.querySelector(`[data-gid="${id}"]`);
    if (!item || !box) return;
    box.innerHTML = `
      <div class="mb-2">
        ${item.teams.map((tItem, i) => `
          <div class="row g-2 mb-2 align-items-center">
            <div class="col-7">
              <input class="form-control form-control-sm edit-name" data-i="${i}" value="${esc(tItem.name)}" placeholder="${esc(t('teamPlaceholder'))}">
            </div>
            <div class="col-5">
              <input type="number" step="50" class="form-control form-control-sm edit-pts" data-i="${i}" value="${tItem.score}" placeholder="${esc(t('ptsPlaceholder'))}">
            </div>
          </div>`).join('')}
      </div>
      <div class="d-flex gap-2 justify-content-end">
        <button type="button" class="btn btn-sm btn-success" data-save-edit="${esc(id)}">${esc(t('save'))}</button>
        <button type="button" class="btn btn-sm btn-secondary" data-cancel-edit="1">${esc(t('cancel'))}</button>
      </div>`;
  }

  function bind(container, clearBtn) {
    if (clearBtn) {
      clearBtn.onclick = () => {
        if (!read().length) return;
        if (!confirm(t('confirmClear'))) return;
        clear();
        render(container);
      };
    }

    container.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;

      if (btn.dataset.del) {
        remove(btn.dataset.del);
        render(container);
        return;
      }
      if (btn.dataset.edit) {
        openEdit(container, btn.dataset.edit);
        return;
      }
      if (btn.dataset.saveEdit) {
        const id = btn.dataset.saveEdit;
        const box = container.querySelector(`[data-gid="${id}"]`);
        if (!box) return;
        const names = [...box.querySelectorAll('.edit-name')].map(el => el.value);
        const pts = [...box.querySelectorAll('.edit-pts')].map(el => el.value);
        updateEntry(id, names.map((name, i) => ({ name, score: pts[i] })));
        render(container);
        return;
      }
      if (btn.dataset.cancelEdit) {
        render(container);
      }
    });
  }

  return { setLang, upsert, render, bind };
})();
