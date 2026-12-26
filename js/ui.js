import { elements } from './elements.js';
import { gamesData, currentDifficulty, customBorderColor, customFormat, customNick, setCustomSettings } from './state.js';
import { playSound, showToast } from './utils.js';

export function initUI() {
    // Кнопки сложности
    elements.diffBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.diffBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Обновляем стейт через импорт (нужно экспортировать setter из state.js)
            window.currentDifficulty = btn.dataset.diff; 
            playSound('click');
        });
    });

    // Кастомизация
    elements.downloadBtn.addEventListener('click', openCustomizeModal);
    elements.cancelCustomize.addEventListener('click', () => elements.customizeModal.classList.add('hidden'));
    elements.confirmDownload.addEventListener('click', downloadImage);
    
    elements.colorBtns.forEach(btn => btn.addEventListener('click', () => {
        elements.colorBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        setCustomSettings(btn.dataset.color);
        updatePreview();
    }));

    elements.formatBtns.forEach(btn => btn.addEventListener('click', () => {
        elements.formatBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        setCustomSettings(null, btn.dataset.format);
        updatePreview();
    }));

    elements.customNickInput.addEventListener('input', (e) => {
        setCustomSettings(null, null, e.target.value.trim());
        localStorage.setItem('userNick', customNick);
        updatePreview();
    });

    // Глобальная функция для истории
    window.loadHistoryItem = loadFromHistory;
}

function openCustomizeModal() {
    if (!elements.gameName.textContent) return;
    elements.prevIcon.textContent = elements.icon.textContent;
    elements.prevGame.textContent = elements.gameName.textContent;
    elements.prevDiff.textContent = elements.diffBadge.textContent;
    elements.prevWeapon.textContent = elements.weapon.textContent;
    elements.prevRestriction.textContent = elements.restriction.textContent;
    elements.prevGoal.textContent = elements.goal.textContent;
    updatePreview();
    elements.customizeModal.classList.remove('hidden');
}

function updatePreview() {
    elements.previewCard.style.borderColor = customBorderColor;
    elements.previewCard.className = `preview-card ${customFormat}`;
    elements.prevNick.textContent = customNick ? `@${customNick}` : '';
    elements.result.style.borderColor = customBorderColor;
    if(customNick) {
        elements.userNickDisplay.textContent = `@${customNick}`;
        elements.userNickDisplay.classList.remove('hidden');
    } else {
        elements.userNickDisplay.classList.add('hidden');
    }
}

async function downloadImage() {
    elements.customizeModal.classList.add('hidden');
    try {
        const canvas = await html2canvas(elements.result, { scale: 2, backgroundColor: null });
        const link = document.createElement('a');
        link.download = `challenge-${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
        showToast('Сохранено!');
    } catch(e) { showToast('Ошибка'); }
}

export function loadFromHistory(item) {
    elements.select.value = item.gameId;
    elements.diffBtns.forEach(b => b.classList.toggle('active', b.dataset.diff === item.difficulty));
    window.currentDifficulty = item.difficulty; // Hack for state sync
    
    elements.icon.textContent = item.icon;
    elements.gameName.textContent = item.gameName;
    elements.diffBadge.textContent = item.difficulty === 'easy' ? 'Легко' : item.difficulty === 'medium' ? 'Средне' : 'Хардкор';
    elements.diffBadge.className = `diff-badge ${item.difficulty}`;
    elements.weapon.textContent = item.weapon;
    elements.restriction.textContent = item.restriction;
    elements.goal.textContent = item.goal;
    elements.result.classList.remove('hidden');
    elements.actionButtons.classList.remove('hidden');
    elements.result.style.borderColor = customBorderColor;
}