import { elements } from './elements.js';
import { gamesData, currentDifficulty, setDifficulty, incrementTotal, customBorderColor } from './state.js';
import { pick, seededRandom, showToast, playSound } from './utils.js';
import { saveToHistory, updateGlobalStats } from './history.js';

export function generateChallenge() {
  if (!gamesData) return;
  const gameId = elements.select.value;
  if (!gameId) return showToast('⚠️ Выберите игру');
  
  const game = gamesData.find(g => g.id === gameId);
  if (!game) return;
  
  playSound('generate');
  elements.result.classList.add('shuffling');
  elements.result.classList.remove('hidden');
  elements.actionButtons.classList.add('hidden');
  
  let shuffleCount = 0;
  const interval = setInterval(() => {
    elements.weapon.textContent = pick(game.categories.weapon[currentDifficulty]);
    elements.restriction.textContent = pick(game.categories.restriction[currentDifficulty]);
    elements.goal.textContent = pick(game.categories.goal[currentDifficulty]);
    if (++shuffleCount > 12) {
      clearInterval(interval);
      finalizeGeneration(game);
    }
  }, 70);
}

function finalizeGeneration(game) {
  elements.result.classList.remove('shuffling');
  const weapon = pick(game.categories.weapon[currentDifficulty]);
  const restriction = pick(game.categories.restriction[currentDifficulty]);
  const goal = pick(game.categories.goal[currentDifficulty]);
  
  updateUI(game, weapon, restriction, goal);
  
  saveToHistory({ 
    gameId: game.id, gameName: game.name, icon: game.icon, 
    difficulty: currentDifficulty, weapon, restriction, goal,
    timestamp: new Date().toISOString()
  });
  incrementTotal();
  updateStatsUI();
  playSound('success');
}

export function randomGameChallenge() {
  if (!gamesData) return;
  const game = pick(gamesData);
  elements.select.value = game.id;
  const diff = pick(['easy', 'medium', 'hard']);
  setDifficulty(diff);
  updateDiffButtons(diff);
  playSound('click');
  generateChallenge();
}

export function generateDailyChallenge() {
  if (!gamesData) return;
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  
  const game = gamesData[Math.floor(seededRandom(seed) * gamesData.length)];
  elements.select.value = game.id;
  
  const diff = ['easy', 'medium', 'hard'][Math.floor(seededRandom(seed + 1) * 3)];
  setDifficulty(diff);
  updateDiffButtons(diff);
  
  const weapon = game.categories.weapon[diff][Math.floor(seededRandom(seed + 2) * game.categories.weapon[diff].length)];
  const restriction = game.categories.restriction[diff][Math.floor(seededRandom(seed + 3) * game.categories.restriction[diff].length)];
  const goal = game.categories.goal[diff][Math.floor(seededRandom(seed + 4) * game.categories.goal[diff].length)];
  
  updateUI(game, weapon, restriction, goal);
  saveToHistory({ 
    gameId: game.id, gameName: game.name, icon: game.icon, 
    difficulty: diff, weapon, restriction, goal,
    timestamp: new Date().toISOString(), isDaily: true
  });
  incrementTotal();
  updateStatsUI();
  playSound('success');
  showToast(`📅 Ежедневный челлендж на ${today.toLocaleDateString('ru-RU')}!`);
}

if (window.requestNotificationPermission) {
  window.requestNotificationPermission().then(granted => {
    if (granted && game) {
      window.sendDailyReminder(game.name);
    }
  });
}

function updateUI(game, weapon, restriction, goal) {
  elements.icon.textContent = game.icon;
  elements.gameName.textContent = game.name;
  elements.diffBadge.textContent = currentDifficulty === 'easy' ? 'Легко' : currentDifficulty === 'medium' ? 'Средне' : 'Хардкор';
  elements.diffBadge.className = `diff-badge ${currentDifficulty}`;
  elements.weapon.textContent = weapon;
  elements.restriction.textContent = restriction;
  elements.goal.textContent = goal;
  elements.result.style.borderColor = customBorderColor;
  elements.result.classList.remove('hidden');
  elements.actionButtons.classList.remove('hidden');
}

function updateDiffButtons(diff) {
  elements.diffBtns.forEach(b => b.classList.toggle('active', b.dataset.diff === diff));
}

function updateStatsUI() {
  elements.totalGenerated.textContent = parseInt(localStorage.getItem('totalGenerated')).toLocaleString('ru-RU');
}