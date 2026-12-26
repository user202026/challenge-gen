import { elements } from './elements.js';
import { playSound } from './utils.js';
import { currentTheme } from './state.js'; // Импортируем текущее значение, но менять будем через localStorage

export function initThemes() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);

  elements.themeBtns.forEach(btn => {
    btn.addEventListener('click', () => setTheme(btn.dataset.theme));
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  
  elements.themeBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === theme);
  });
  
  playSound('click');
}