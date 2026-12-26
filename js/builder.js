import { elements } from './elements.js';
import { gamesData, setCustomSettings } from './state.js';
import { playSound, showToast } from './utils.js';

const builderElements = {
  modal: document.getElementById('builderModal'),
  openBtn: document.getElementById('openBuilderBtn'),
  closeBtn: document.getElementById('closeBuilder'),
  saveBtn: document.getElementById('saveBuilder'),
  gameSelect: document.getElementById('builderGame'),
  diffSelect: document.getElementById('builderDiff'),
  weaponInput: document.getElementById('builderWeapon'),
  restrictionInput: document.getElementById('builderRestriction'),
  goalInput: document.getElementById('builderGoal'),
};

export function initBuilder() {
  if (!builderElements.openBtn) return;

  builderElements.openBtn.addEventListener('click', () => {
    if (gamesData && gamesData.length > 0) {
      builderElements.gameSelect.innerHTML = '';
      gamesData.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.id;
        opt.textContent = `${g.icon} ${g.name}`;
        builderElements.gameSelect.appendChild(opt);
      });
    }
    builderElements.modal.classList.remove('hidden');
    playSound('click');
  });

  builderElements.closeBtn.addEventListener('click', () => {
    builderElements.modal.classList.add('hidden');
    playSound('click');
  });

  builderElements.saveBtn.addEventListener('click', saveCustomChallenge);
}

function saveCustomChallenge() {
  const gameId = builderElements.gameSelect.value;
  const diff = builderElements.diffSelect.value;
  const weapon = builderElements.weaponInput.value.trim();
  const restriction = builderElements.restrictionInput.value.trim();
  const goal = builderElements.goalInput.value.trim();

  if (!weapon || !restriction || !goal) {
    showToast(window.i18nToastFillFields || '⚠️ Fill all fields!');
    return;
  }

  const game = gamesData.find(g => g.id === gameId);
  if (!game) return;

  const customChallenge = {
    isCustom: true,
    gameId: game.id,
    gameName: game.name,
    icon: game.icon,
    difficulty: diff,
    weapon,
    restriction,
    goal,
    timestamp: new Date().toISOString()
  };

  const history = JSON.parse(localStorage.getItem('challengeHistory') || '[]');
  history.unshift(customChallenge);
  localStorage.setItem('challengeHistory', JSON.stringify(history.slice(0, 20)));

  applyCustomToUI(customChallenge);
  
  builderElements.modal.classList.add('hidden');
  showToast(window.i18nToastCustomCreated || '✅ Custom challenge created!');
  playSound('success');
}

function applyCustomToUI(data) {
  const el = elements; 
  
  el.select.value = data.gameId;
  
  document.querySelectorAll('.diff-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.diff === data.difficulty);
  });
  
  window.currentDifficulty = data.difficulty; 

  el.icon.textContent = data.icon;
  el.gameName.textContent = data.gameName;
  
  // ИСПРАВЛЕНО: Используем переводы для бейджа сложности
  let diffText = window.i18nDiffEasy || 'Easy';
  if (data.difficulty === 'medium') diffText = window.i18nDiffMedium || 'Medium';
  if (data.difficulty === 'hard') diffText = window.i18nDiffHard || 'Hardcore';
  
  el.diffBadge.textContent = diffText;
  el.diffBadge.className = `diff-badge ${data.difficulty}`;
  
  el.weapon.textContent = data.weapon;
  el.restriction.textContent = data.restriction;
  el.goal.textContent = data.goal;
  
  el.result.style.borderColor = '#ffd700';
  el.result.classList.remove('hidden');
  el.actionButtons.classList.remove('hidden');
}