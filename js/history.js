import { elements } from './elements.js';
import { history, setHistory } from './state.js';
import { playSound, showToast } from './utils.js';
import { loadFromHistory } from './ui.js'; // Циклическая зависимость, лучше вынести loadFromHistory в ui или сделать событие

export function saveToHistory(challenge) {
  const newHistory = [challenge, ...history].slice(0, 20);
  setHistory(newHistory);
  renderHistory();
  updateGlobalStats();
}

export function renderHistory(searchQuery = '') {
  if (history.length === 0) {
    elements.historySection.classList.add('hidden');
    return;
  }
  elements.historySection.classList.remove('hidden');
  elements.historyList.innerHTML = '';
  
  const filtered = history.filter(item => 
    !searchQuery || 
    item.gameName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.weapon.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  if (filtered.length === 0) {
    elements.historyList.innerHTML = '<div class="history-item" style="text-align:center;">Ничего не найдено</div>';
    return;
  }
  
  filtered.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'history-item';
    div.textContent = `${item.icon} ${item.gameName} • ${item.weapon}`;
    div.onclick = () => {
        // Простой хак чтобы избежать сложного импорта
        window.loadHistoryItem(item); 
        playSound('click');
    };
    elements.historyList.appendChild(div);
  });
}

export function updateGlobalStats() {
  if (history.length === 0) return;
  const gameCounts = {};
  history.forEach(i => gameCounts[i.gameName] = (gameCounts[i.gameName]||0)+1);
  const topGame = Object.entries(gameCounts).sort((a,b)=>b[1]-a[1])[0];
  document.getElementById('topGame').textContent = topGame ? `${topGame[0]} (${topGame[1]})` : '—';
  
  const weaponCounts = {};
  history.forEach(i => weaponCounts[i.weapon] = (weaponCounts[i.weapon]||0)+1);
  const topWeapon = Object.entries(weaponCounts).sort((a,b)=>b[1]-a[1])[0];
  document.getElementById('topWeapon').textContent = topWeapon ? topWeapon[0] : '—';
  
  document.getElementById('hardcoreCount').textContent = history.filter(i => i.difficulty === 'hard').length;
}

export function initHistoryListeners() {
  elements.historySearch.addEventListener('input', (e) => renderHistory(e.target.value));
  
  elements.exportBtn.addEventListener('click', () => {
    if(!history.length) return showToast('История пуста');
    const data = JSON.stringify({ history, stats: {} }, null, 2);
    const blob = new Blob([data], {type: 'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `history-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    showToast('Сохранено!');
  });

  elements.importBtn.addEventListener('click', () => document.getElementById('importHistory').click());
  document.getElementById('importHistory').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const data = JSON.parse(ev.target.result);
            const imported = Array.isArray(data) ? data : data.history;
            const combined = [...imported, ...history];
            // Уникальность по timestamp
            const unique = combined.filter((v,i,a)=>a.findIndex(t=>t.timestamp===v.timestamp)===i);
            setHistory(unique.slice(0, 50));
            renderHistory();
            updateGlobalStats();
            showToast(`Импортировано: ${imported.length}`);
        } catch(err) { showToast('Ошибка файла'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
}