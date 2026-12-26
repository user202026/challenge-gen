export let gamesData = null;
export let currentDifficulty = 'easy';
export let history = JSON.parse(localStorage.getItem('challengeHistory') || '[]');
export let totalGenerated = parseInt(localStorage.getItem('totalGenerated') || '0');
export let currentTheme = localStorage.getItem('theme') || 'dark';

export let customBorderColor = '#ffd700';
export let customFormat = 'square';
export let customNick = '';

export function setGamesData(data) { gamesData = data; }
export function setDifficulty(diff) { currentDifficulty = diff; }
export function setHistory(newHistory) { 
  history = newHistory; 
  localStorage.setItem('challengeHistory', JSON.stringify(history));
}
export function incrementTotal() {
  totalGenerated++;
  localStorage.setItem('totalGenerated', totalGenerated.toString());
}
export function setCustomSettings(color, format, nick) {
  if(color) customBorderColor = color;
  if(format) customFormat = format;
  if(nick !== undefined) customNick = nick;
}