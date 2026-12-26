import { elements } from './elements.js';

export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const seededRandom = (seed) => {
  let x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

export const showToast = (message) => {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
};

export const playSound = (name) => {
  const sounds = {
    click: document.getElementById('soundClick'),
    generate: document.getElementById('soundGenerate'),
    success: document.getElementById('soundSuccess'),
  };
  try {
    if(sounds[name]) {
      sounds[name].currentTime = 0;
      sounds[name].play().catch(() => {});
    }
  } catch (e) {}
};