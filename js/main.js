import { elements } from './elements.js';
import { setGamesData, currentDifficulty, customBorderColor, customNick } from './state.js';
import { initMusic } from './music.js';
import { initThemes } from './themes.js';
import { generateChallenge, randomGameChallenge, generateDailyChallenge } from './generator.js';
import { initHistoryListeners, renderHistory, updateGlobalStats } from './history.js';
import { initUI } from './ui.js';
import { initIntegrations } from './integrations.js';
import { initBuilder } from './builder.js';
import { initNotifications } from './notifications.js';
import { setLanguage, getCurrentLang } from './i18n.js';
import { generateVideo } from './video.js';
import { playSound } from './utils.js';

// === НАДЕЖНЫЙ ЗАГРУЗЧИК ДАННЫХ ===
async function loadGameData(lang) {
  try {
    console.log(`📥 Загрузка данных для языка: ${lang}...`);
    
    // 1. Переводы
    const transRes = await fetch(`/data/i18n/${lang}.json`);
    if (!transRes.ok) throw new Error(`Нет файла /data/i18n/${lang}.json`);
    const translations = await transRes.json();

    // 2. Индекс игр
    const indexRes = await fetch('/data/games-index.json');
    if (!indexRes.ok) throw new Error('Нет файла /data/games-index.json');
    const gameFiles = await indexRes.json();

    // 3. Сами игры
    const gamePromises = gameFiles.map(file => 
      fetch(`/data/games/${file}`).then(res => {
        if (!res.ok) throw new Error(`Нет игры /data/games/${file}`);
        return res.json();
      })
    );
    
    const rawGames = await Promise.all(gamePromises);

    // 4. Сборка и перевод
    const processedGames = rawGames.map(game => {
      const processed = JSON.parse(JSON.stringify(game));
      
      const replaceKeys = (obj) => {
        for (let key in obj) {
          if (typeof obj[key] === 'string' && translations.challenges[obj[key]]) {
            obj[key] = translations.challenges[obj[key]];
          } else if (typeof obj[key] === 'object' && obj[key] !== null) {
            replaceKeys(obj[key]);
          }
        }
      };

      replaceKeys(processed.categories);
      processed.name = translations.games[game.id] || game.id;
      return processed;
    });

    console.log('✅ Данные загружены:', processedGames.length, 'игр');
    return processedGames;

  } catch (err) {
    console.error('❌ Ошибка загрузки:', err);
    throw err;
  }
}

// === ГЛАВНАЯ ФУНКЦИЯ ИНИЦИАЛИЗАЦИИ ===
async function init() {
  try {
    const lang = getCurrentLang();
    
    // Загружаем данные
    let games;
    try {
      games = await loadGameData(lang);
    } catch (e) {
      console.error(e);
      elements.select.innerHTML = '<option>Ошибка загрузки данных</option>';
      return; 
    }

    setGamesData(games);
    
    // Заполняем селект игр
    elements.select.innerHTML = `<option value="">${window.i18nSelectPlaceholder || 'Select a game...'}</option>`;
    games.forEach(game => {
      const option = document.createElement('option');
      option.value = game.id;
      option.textContent = `${game.icon} ${game.name}`;
      elements.select.appendChild(option);
    });

    // Запускаем модули
    initMusic();
    initThemes();
    initUI();
    initHistoryListeners();
    initIntegrations();
    initBuilder();
    initNotifications();
    
    // Переключатель языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        setLanguage(btn.dataset.lang);
        playSound('click');
        
        try {
          const newGames = await loadGameData(btn.dataset.lang);
          setGamesData(newGames);
          elements.select.innerHTML = `<option value="">${window.i18nSelectPlaceholder || 'Select a game...'}</option>`;
          newGames.forEach(game => {
            const option = document.createElement('option');
            option.value = game.id;
            option.textContent = `${game.icon} ${game.name}`;
            elements.select.appendChild(option);
          });
        } catch (err) {
          console.error('Ошибка смены языка:', err);
        }
      });
    });
    
    document.querySelector(`.lang-btn[data-lang="${getCurrentLang()}"]`)?.classList.add('active');

    // Рендер истории и статистики
    renderHistory();
    updateGlobalStats();
    elements.totalGenerated.textContent = parseInt(localStorage.getItem('totalGenerated') || 0).toLocaleString();
    
    if(localStorage.getItem('userNick')) {
      elements.customNickInput.value = localStorage.getItem('userNick');
    }

    // Кнопки генерации
    elements.btn.addEventListener('click', generateChallenge);
    elements.randomBtn.addEventListener('click', randomGameChallenge);
    elements.dailyBtn.addEventListener('click', generateDailyChallenge);
    elements.regenBtn.addEventListener('click', generateChallenge);
    
    // === ИСПРАВЛЕНИЕ ДЛЯ КНОПКИ ВИДЕО (ПУЛЕНЕПРОБИВАЕМОЕ) ===
    const videoButton = document.getElementById('videoBtn');
    if (videoButton) {
      console.log('✅ Кнопка #videoBtn найдена в DOM');
      videoButton.addEventListener('click', (e) => {
        console.log('🖱️ Клик по кнопке Видео зарегистрирован!');
        generateVideo();
      });
    } else {
      console.error('❌ КРИТИЧЕСКАЯ ОШИБКА: Кнопка с id="videoBtn" НЕ НАЙДЕНА в HTML!');
      console.error('Проверь index.html на наличие: <button id="videoBtn" ...>');
    }
    // =========================================================

    // Service Worker (временно отключен для отладки)
    /*
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW error:', err));
    }
    */

  } catch (err) {
    console.error('Fatal init error:', err);
    elements.select.innerHTML = '<option>Критическая ошибка</option>';
  }
}

// Запуск
init();