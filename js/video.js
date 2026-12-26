import { elements } from './elements.js';
import { customBorderColor, customNick } from './state.js';
import { showToast } from './utils.js';

// Функция проверки поддерживаемого кодека
function getSupportedMimeType() {
  const types = [
    'video/webm; codecs=vp9',
    'video/webm; codecs=vp8',
    'video/webm'
  ];
  
  for (const type of types) {
    if (MediaRecorder.isTypeSupported(type)) {
      console.log('✅ Поддерживаемый кодек:', type);
      return type;
    }
  }
  
  console.warn('⚠️ Ни один видеокодек не поддерживается');
  return null;
}

export async function generateVideo() {
  console.log('🎥 Запуск генерации видео...');
  
  // 1. Проверка: есть ли челлендж?
  if (!elements.gameName || !elements.gameName.textContent) {
    console.warn('⚠️ Нет текста в gameName');
    showToast('⚠️ Сначала сгенерируй челлендж!');
    return;
  }

  // 2. Проверка: загружена ли html2canvas?
  if (typeof html2canvas === 'undefined') {
    console.error('❌ Библиотека html2canvas НЕ загружена!');
    showToast('❌ Ошибка: не найдена библиотека для скриншотов');
    return;
  }
  console.log('✅ html2canvas найден');

  showToast('🎥 Создаю видео...');
  
  try {
    // 3. Рендерим карточку в canvas
    console.log('📸 Рендеринг карточки...');
    const sourceCanvas = await html2canvas(elements.result, { 
      scale: 2, // Уменьшил масштаб для стабильности
      backgroundColor: '#1a1a2e',
      useCORS: true,
      logging: false
    });
    console.log('✅ Карточка отрендерена:', sourceCanvas.width, 'x', sourceCanvas.height);

    // 4. Создаем финальный холст 1080x1920
    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = 1080;
    finalCanvas.height = 1920;
    const ctx = finalCanvas.getContext('2d');

    // 5. Настраиваем рекордер
    const stream = finalCanvas.captureStream(30);
    const mimeType = getSupportedMimeType();
    
    if (!mimeType) {
      showToast('❌ Браузер не поддерживает запись видео');
      return;
    }

    const recorder = new MediaRecorder(stream, { 
      mimeType: mimeType,
      videoBitsPerSecond: 5000000 
    });
    
    const chunks = [];
    recorder.ondataavailable = e => { 
      if (e.data && e.data.size > 0) chunks.push(e.data); 
    };
    
    recorder.onstop = () => {
      console.log('⏹️ Запись остановлена. Чанков:', chunks.length);
      
      if (chunks.length === 0) {
        showToast('❌ Видео пустое (ошибка записи)');
        return;
      }
      
      const blob = new Blob(chunks, { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `challenge-${Date.now()}.webm`;
      
      // Хак для Firefox: нужно добавить элемент в DOM перед кликом
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      URL.revokeObjectURL(url);
      showToast('✅ Видео сохранено!');
    };

    recorder.onerror = (err) => {
      console.error('❌ Ошибка рекордера:', err);
      showToast('❌ Ошибка при записи видео');
    };

    recorder.start();
    console.log('🔴 Запись началась');

    // 6. Анимация отрисовки (4 секунды)
    let frame = 0;
    const totalFrames = 120; // 30 FPS * 4 сек
    
    function drawFrame() {
      const progress = frame / totalFrames;
      
      // Очистка фона
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, 1080, 1920);
      
      // Простая анимация появления (зум + смещение)
      const scale = 0.85 + (0.15 * Math.min(progress * 2, 1));
      const startY = 100;
      const endY = (1920 - sourceCanvas.height * scale) / 2;
      const currentY = startY + (endY - startY) * Math.min(progress * 2, 1);
      const centerX = (1080 - sourceCanvas.width * scale) / 2;
      
      ctx.save();
      ctx.translate(centerX, currentY);
      ctx.scale(scale, scale);
      ctx.drawImage(sourceCanvas, 0, 0);
      ctx.restore();
      
      // Рисуем никнейм (появляется после 30% анимации)
      if (customNick && progress > 0.3) {
        ctx.globalAlpha = Math.min((progress - 0.3) * 3, 1);
        ctx.font = 'bold 60px sans-serif';
        ctx.fillStyle = '#ffd700';
        ctx.textAlign = 'center';
        ctx.fillText(`@${customNick}`, 540, currentY + sourceCanvas.height * scale + 80);
        ctx.globalAlpha = 1;
      }
      
      frame++;
      if (frame < totalFrames) {
        requestAnimationFrame(drawFrame);
      } else {
        // Ждем полсекунды тишины в конце и останавливаем
        setTimeout(() => recorder.stop(), 500);
      }
    }
    
    drawFrame();

  } catch (err) {
    console.error('❌ Критическая ошибка видео:', err);
    showToast('❌ Ошибка: ' + err.message);
  }
}