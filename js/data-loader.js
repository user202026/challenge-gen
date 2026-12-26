// js/data-loader.js

export async function loadAllGameData(lang = 'ru') {
  try {
    // 1. Загружаем переводы
    const transRes = await fetch(`data/i18n/${lang}.json`);
    if (!transRes.ok) throw new Error('Translation file not found');
    const translations = await transRes.json();

    // 2. Загружаем ИНДЕКС игр (автоматически находит все игры)
    const indexRes = await fetch('data/games-index.json');
    if (!indexRes.ok) throw new Error('Games index not found');
    const gameFiles = await indexRes.json();

    // 3. Загружаем сами файлы игр по списку из индекса
    const gamePromises = gameFiles.map(file => 
      fetch(`data/games/${file}`).then(res => {
        if (!res.ok) throw new Error(`Game file ${file} not found`);
        return res.json();
      })
    );
    
    const rawGames = await Promise.all(gamePromises);

    // 4. Обрабатываем и переводим (код остается прежним)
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

    return processedGames;

  } catch (err) {
    console.error('❌ Ошибка загрузки данных:', err);
    throw err;
  }
}