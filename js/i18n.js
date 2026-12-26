const translations = {
  ru: {
    "title": "🎮 Game Challenge Generator",
    "select_placeholder": "Выберите игру...",
    "diff_label": "Сложность:",
    "diff_easy": "Легко",
    "diff_medium": "Средне",
    "diff_hard": "Хардкор",
    "btn_generate": "🎲 Сгенерировать",
    "btn_random": "🎯 Случайная",
    "btn_daily": "📅 Ежедневный",
    "btn_builder": "🛠️ Свой челлендж",
    "label_weapon": "Оружие:",
    "label_restriction": "Ограничение:",
    "label_goal": "Цель:",
    "footer_text": "Game Challenge Generator",
    "btn_download": "📥 Картинка",
    "btn_overlay": "🎥 OBS",
    "btn_discord": "💬 Discord",
    "btn_twitch": "📺 Twitch",
    "btn_share": "📋 Ссылка",
    "btn_video": "🎬 Видео",
    "btn_regen": "🔄 Ещё",
    "history_title": "📜 История",
    "btn_import": "📂 Загрузить",
    "btn_export": "💾 Сохранить",
    "search_placeholder": "🔍 Поиск по истории...",
    "stat_generated": "🎲 Сгенерировано:",
    "stat_top_game": "Топ игра",
    "stat_top_weapon": "Топ оружие",
    "stat_hardcore": "Хардкор",
    "builder_title": "🛠️ Конструктор Челленджа",
    "builder_game": "Игра:",
    "builder_diff": "Сложность:",
    "builder_weapon": "Оружие (своё):",
    "builder_restriction": "Ограничение (своё):",
    "builder_goal": "Цель (своя):",
    "btn_cancel": "Отмена",
    "btn_save": "💾 Сохранить и использовать",
    "customize_title": "🎨 Настройка картинки",
    "customize_nick": "Никнейм (на картинке):",
    "customize_color": "Цвет рамки:",
    "customize_format": "Формат:",
    "format_square": "⬛ Квадрат (IG)",
    "format_wide": "▬ Широкий (TW)",
    "duel_title": "⚔️ Режим Дуэли",
    "duel_desc": "Отправь ссылку другу. Кто первый выполнит челлендж — тот победил!",
    "duel_rules_title": "Правила:",
    "duel_rule_1": "Оба игрока получают одинаковый челлендж",
    "duel_rule_2": "Таймер запускается при открытии ссылки",
    "duel_rule_3": "Первый, кто завершит — побеждает",
    "duel_rule_4": "Честность на совести игроков 😏",
    "discord_title": "💬 Отправка в Discord",
    "discord_desc": "Из-за ограничений браузера прямая отправка заблокирована.",
    "discord_opt1_title": "Вариант 1: Готовый Embed",
    "discord_opt1_desc": "Скопируй этот код и используй в боте или curl:",
    "btn_copy_json": "📋 Скопировать JSON",
    "discord_opt2_title": "Вариант 2: Прямая ссылка",
    "discord_opt2_desc": "Вставь URL своего прокси-сервера:",
    "btn_send_webhook": "🚀 Отправить",
    "placeholder_nick": "Твой ник...",
    "placeholder_webhook": "https://discord.com/api/webhooks/...",
    "placeholder_weapon_custom": "Например: Только ложка",
    "placeholder_restriction_custom": "Например: Без прыжков",
    "placeholder_goal_custom": "Например: Пройти за 1 час",
    "btn_copy": "📋 Копировать",
    "btn_close": "Закрыть",
    "btn_download_confirm": "📥 Скачать",
    "toast_fill_fields": "⚠️ Заполни все поля!",
    "toast_custom_created": "✅ Кастомный челлендж создан!"
  },
  en: {
    "title": "🎮 Game Challenge Generator",
    "select_placeholder": "Select a game...",
    "diff_label": "Difficulty:",
    "diff_easy": "Easy",
    "diff_medium": "Medium",
    "diff_hard": "Hardcore",
    "btn_generate": "🎲 Generate",
    "btn_random": "🎯 Random",
    "btn_daily": "📅 Daily",
    "btn_builder": "🛠️ Custom Challenge",
    "label_weapon": "Weapon:",
    "label_restriction": "Restriction:",
    "label_goal": "Goal:",
    "footer_text": "Game Challenge Generator",
    "btn_download": "📥 Image",
    "btn_overlay": "🎥 OBS",
    "btn_discord": "💬 Discord",
    "btn_twitch": "📺 Twitch",
    "btn_share": "📋 Link",
    "btn_video": "🎬 Video",
    "btn_regen": "🔄 Again",
    "history_title": "📜 History",
    "btn_import": "📂 Import",
    "btn_export": "💾 Export",
    "search_placeholder": "🔍 Search history...",
    "stat_generated": "🎲 Generated:",
    "stat_top_game": "Top Game",
    "stat_top_weapon": "Top Weapon",
    "stat_hardcore": "Hardcore",
    "builder_title": "🛠️ Challenge Builder",
    "builder_game": "Game:",
    "builder_diff": "Difficulty:",
    "builder_weapon": "Weapon (custom):",
    "builder_restriction": "Restriction (custom):",
    "builder_goal": "Goal (custom):",
    "btn_cancel": "Cancel",
    "btn_save": "💾 Save & Use",
    "customize_title": "🎨 Customize Image",
    "customize_nick": "Nickname (on image):",
    "customize_color": "Border Color:",
    "customize_format": "Format:",
    "format_square": "⬛ Square (IG)",
    "format_wide": "▬ Wide (TW)",
    "duel_title": "⚔️ Duel Mode",
    "duel_desc": "Send link to a friend. First to complete wins!",
    "duel_rules_title": "Rules:",
    "duel_rule_1": "Both players get the same challenge",
    "duel_rule_2": "Timer starts when link is opened",
    "duel_rule_3": "First to finish wins",
    "duel_rule_4": "Honor system applies 😏",
    "discord_title": "💬 Send to Discord",
    "discord_desc": "Direct sending is blocked by browser restrictions.",
    "discord_opt1_title": "Option 1: Ready Embed",
    "discord_opt1_desc": "Copy this code for your bot or curl:",
    "btn_copy_json": "📋 Copy JSON",
    "discord_opt2_title": "Option 2: Direct Link",
    "discord_opt2_desc": "Paste your proxy server URL:",
    "btn_send_webhook": "🚀 Send",
    "placeholder_nick": "Your nickname...",
    "placeholder_webhook": "https://discord.com/api/webhooks/...",
    "placeholder_weapon_custom": "e.g. Only spoon",
    "placeholder_restriction_custom": "e.g. No jumping",
    "placeholder_goal_custom": "e.g. Finish in 1 hour",
    "btn_copy": "📋 Copy",
    "btn_close": "Close",
    "btn_download_confirm": "📥 Download",
    "toast_fill_fields": "⚠️ Fill all fields!",
    "toast_custom_created": "✅ Custom challenge created!"
  }
};

let currentLang = localStorage.getItem('lang') || 'ru';

export function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  updateInterface();
}

export function getCurrentLang() {
  return currentLang;
}

function updateInterface() {
  const t = translations[currentLang];
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });
  
  // Обновляем глобальные переменные для других модулей
  window.i18nToastFillFields = t.toast_fill_fields;
  window.i18nToastCustomCreated = t.toast_custom_created;
  window.i18nDiffEasy = t.diff_easy;
  window.i18nDiffMedium = t.diff_medium;
  window.i18nDiffHard = t.diff_hard;
  
  // Обновляем кнопки сложности вручную, так как они могут быть динамическими
  const diffBtns = document.querySelectorAll('.diff-btn');
  if (diffBtns[0]) diffBtns[0].textContent = t.diff_easy;
  if (diffBtns[1]) diffBtns[1].textContent = t.diff_medium;
  if (diffBtns[2]) diffBtns[2].textContent = t.diff_hard;
  
  const formatBtns = document.querySelectorAll('.format-btn');
  if (formatBtns[0]) formatBtns[0].textContent = t.format_square;
  if (formatBtns[1]) formatBtns[1].textContent = t.format_wide;
}

// Инициализация при загрузке
updateInterface();