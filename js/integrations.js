import { elements } from './elements.js';
import { gamesData, currentDifficulty, customBorderColor, customNick } from './state.js';
import { playSound, showToast } from './utils.js';

export function initIntegrations() {
    elements.overlayBtn.addEventListener('click', generateOverlayLink);
    elements.discordBtn.addEventListener('click', openDiscordModal);
    elements.twitchBtn.addEventListener('click', copyForTwitch);
    elements.shareBtn.addEventListener('click', shareChallenge);
    
    // Discord Modal
    elements.copyDiscordPayload.addEventListener('click', () => {
        elements.discordPayload.select();
        document.execCommand('copy');
        showToast('JSON скопирован!');
    });
    elements.sendToWebhook.addEventListener('click', sendToWebhook);
    elements.closeDiscordModal.addEventListener('click', () => elements.discordModal.classList.add('hidden'));
}

function generateOverlayLink() {
    const gameId = elements.select.value;
    if(!gameId) return;
    const game = gamesData.find(g => g.id === gameId);
    const params = new URLSearchParams({
        icon: game.icon, gameName: game.name, diff: currentDifficulty,
        w: elements.weapon.textContent, r: elements.restriction.textContent, g: elements.goal.textContent,
        color: customBorderColor, nick: customNick
    });

    // === ИСПРАВЛЕНИЕ ССЫЛКИ ДЛЯ OBS ===
// Жестко задаем правильный путь для GitHub Pages
    const obsBaseUrl = 'https://user202026.github.io/challenge-gen';
    const obsUrl = `${obsBaseUrl}/overlay.html?game=${encodeURIComponent(currentGameId)}&difficulty=${currentDifficulty}`; 

// Открываем окно или копируем ссылку (зависит от твоего кода)
    window.open(obsUrl, '_blank'); 
// Или если у тебя копирование в буфер:
// navigator.clipboard.writeText(obsUrl);
// ==============================
    
    // Этот код автоматически определит правильную папку проекта
    const baseUrl = window.location.pathname.includes('/challenge-gen/') 
        ? window.location.origin + '/challenge-gen' 
        : window.location.origin;
    
    const url = `${baseUrl}/overlay.html?...`; // ...твои параметры
    navigator.clipboard.writeText(url).then(() => showToast('OBS ссылка скопирована!'));
}

function openDiscordModal() {
    if(!elements.gameName.textContent) return;
    const embed = {
        title: `🎮 Челлендж: ${elements.gameName.textContent}`,
        description: `**Сложность:** ${elements.diffBadge.textContent}\n**Оружие:** ${elements.weapon.textContent}\n**Ограничение:** ${elements.restriction.textContent}\n**Цель:** ${elements.goal.textContent}`,
        color: parseInt(customBorderColor.replace('#',''), 16),
        footer: { text: "Game Challenge Generator" }
    };
    elements.discordPayload.value = JSON.stringify({ embeds: [embed] }, null, 2);
    elements.discordModal.classList.remove('hidden');
}

async function sendToWebhook() {
    const url = elements.webhookUrlInput.value;
    if(!url) return showToast('Введите URL');
    try {
        await fetch(url, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: elements.discordPayload.value });
        showToast('Отправлено!');
        elements.discordModal.classList.add('hidden');
    } catch(e) { showToast('Ошибка отправки'); }
}

function copyForTwitch() {
    const msg = `🎮 ЧЕЛЛЕНДЖ: ${elements.gameName.textContent} | ⚔️ ${elements.weapon.textContent} | 🚫 ${elements.restriction.textContent} | 🎯 ${elements.goal.textContent}`;
    navigator.clipboard.writeText(msg).then(() => showToast('Для Twitch скопировано!'));
}

function shareChallenge() {
    const params = new URLSearchParams({
        game: elements.select.value, diff: currentDifficulty,
        w: elements.weapon.textContent, r: elements.restriction.textContent, g: elements.goal.textContent
    });
    navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?${params}`).then(() => showToast('Ссылка скопирована!'));
}
