import { playSound } from './utils.js';

const bgMusic = new Audio();
bgMusic.loop = true;
bgMusic.volume = 0.3;
let isMusicPlaying = false;

const tracks = [
  { name: 'Chill Vibes', src: 'music/chill.mp3' },
  { name: 'Chill 2', src: 'music/chill2.mp3' },
  { name: 'Chill 3', src: 'music/chill3.mp3' },
];

export function initMusic() {
  const musicBtn = document.createElement('button');
  musicBtn.className = 'music-btn';
  musicBtn.innerHTML = '🔇';
  musicBtn.title = 'Включить/выключить музыку';
  document.body.appendChild(musicBtn);

  const musicControls = document.createElement('div');
  musicControls.style.cssText = `
    position: fixed; bottom: 80px; right: 20px; z-index: 100;
    display: none; align-items: center; gap: 8px;
    background: var(--bg-card); backdrop-filter: blur(10px);
    padding: 8px 12px; border-radius: 20px; border: 1px solid var(--border);
  `;

  const trackSelect = document.createElement('select');
  trackSelect.style.cssText = `
    padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border);
    background: var(--bg-secondary); color: var(--text-primary); font-size: 0.85rem;
  `;

  tracks.forEach((track, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = track.name;
    trackSelect.appendChild(opt);
  });

  const volumeSlider = document.createElement('input');
  volumeSlider.type = 'range';
  volumeSlider.min = '0';
  volumeSlider.max = '100';
  volumeSlider.value = '30';
  volumeSlider.style.cssText = 'width: 70px;';

  musicControls.appendChild(trackSelect);
  musicControls.appendChild(volumeSlider);
  document.body.appendChild(musicControls);

  function toggleMusic() {
    if (isMusicPlaying) {
      bgMusic.pause();
      musicBtn.innerHTML = '🔇';
      musicBtn.classList.remove('playing');
      musicControls.style.display = 'none';
      isMusicPlaying = false;
    } else {
      bgMusic.src = tracks[trackSelect.value].src;
      bgMusic.play().then(() => {
        musicBtn.innerHTML = '🔊';
        musicBtn.classList.add('playing');
        musicControls.style.display = 'flex';
        isMusicPlaying = true;
      }).catch(() => alert('Кликните ещё раз для музыки'));
    }
    playSound('click');
  }

  musicBtn.addEventListener('click', toggleMusic);
  trackSelect.addEventListener('change', () => {
    const wasPlaying = isMusicPlaying;
    bgMusic.src = tracks[trackSelect.value].src;
    if (wasPlaying) bgMusic.play().catch(() => {});
    playSound('click');
  });
  volumeSlider.addEventListener('input', () => {
    bgMusic.volume = volumeSlider.value / 100;
  });
  
  // Экспорт кнопки для хоткеев если понадобится
  window.musicToggle = toggleMusic; 
}