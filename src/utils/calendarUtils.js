export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
export const DAYS_MINI = ['S','M','T','W','T','F','S'];

export const MONTH_THEMES = [
  { name: 'January',  emoji: '❄️', palette: ['#e8f0f8','#b0cce0','#6a9bb5','#2c5f7a'], mood: 'Stillness', gradient: 'linear-gradient(135deg, #1a3a4a 0%, #2c6680 50%, #4a8fa8 100%)', accent: '#7dd4f0' },
  { name: 'February', emoji: '🌸', palette: ['#fce8f0','#e8a0b8','#c06080','#7a2040'], mood: 'Romance',   gradient: 'linear-gradient(135deg, #5a1a30 0%, #9e3560 50%, #c86080 100%)', accent: '#f4a0c0' },
  { name: 'March',    emoji: '🌿', palette: ['#e8f5e8','#a8d8a8','#5a9e5a','#1a5c1a'], mood: 'Renewal',   gradient: 'linear-gradient(135deg, #1a3a1a 0%, #2d6e2d 50%, #4a9e4a 100%)', accent: '#80d880' },
  { name: 'April',    emoji: '🌦️', palette: ['#e8f0e8','#b0d4c8','#6a9e90','#2c5a52'], mood: 'Freshness', gradient: 'linear-gradient(135deg, #1a2e2a 0%, #2d6060 50%, #4a9080 100%)', accent: '#70d0c0' },
  { name: 'May',      emoji: '🌺', palette: ['#fff8e8','#f8d888','#d8a840','#885a10'], mood: 'Bloom',      gradient: 'linear-gradient(135deg, #3a2a08 0%, #7a5010 50%, #c08030 100%)', accent: '#f0c050' },
  { name: 'June',     emoji: '☀️', palette: ['#fff8e0','#ffd870','#e8a020','#8a5a00'], mood: 'Golden',     gradient: 'linear-gradient(135deg, #3a2800 0%, #8a5800 50%, #c88820 100%)', accent: '#ffd040' },
  { name: 'July',     emoji: '🏖️', palette: ['#e0f0ff','#80c8f0','#3080c0','#084880'], mood: 'Vivid',      gradient: 'linear-gradient(135deg, #082040 0%, #1050a0 50%, #3080d0 100%)', accent: '#60b8f0' },
  { name: 'August',   emoji: '🌻', palette: ['#fff0d8','#f8c060','#d88020','#784800'], mood: 'Radiant',    gradient: 'linear-gradient(135deg, #3a1a00 0%, #8a4800 50%, #c87020 100%)', accent: '#f0a030' },
  { name: 'September',emoji: '🍂', palette: ['#f8f0e8','#e8a878','#b86030','#683010'], mood: 'Harvest',    gradient: 'linear-gradient(135deg, #3a1808 0%, #8a4018 50%, #c07030 100%)', accent: '#e89060' },
  { name: 'October',  emoji: '🍁', palette: ['#f5ede0','#d88840','#a84800','#582000'], mood: 'Amber',      gradient: 'linear-gradient(135deg, #2a1000 0%, #782200 50%, #b84800 100%)', accent: '#e06820' },
  { name: 'November', emoji: '🌰', palette: ['#ece4d8','#b8987a','#806040','#402818'], mood: 'Warmth',     gradient: 'linear-gradient(135deg, #200800 0%, #582010 50%, #8a4828 100%)', accent: '#c08060' },
  { name: 'December', emoji: '✨', palette: ['#e8ecf8','#9090c8','#484898','#181848'], mood: 'Magic',      gradient: 'linear-gradient(135deg, #0a0a28 0%, #282870 50%, #4848a0 100%)', accent: '#9090e8' },
];

export const HOLIDAYS = {
  '1-1':  'New Year\'s Day',
  '1-15': 'MLK Jr. Day*',
  '2-14': 'Valentine\'s Day',
  '3-17': 'St. Patrick\'s Day',
  '4-22': 'Earth Day',
  '5-27': 'Memorial Day*',
  '6-19': 'Juneteenth',
  '7-4':  'Independence Day',
  '9-2':  'Labor Day*',
  '10-14':'Columbus Day*',
  '10-31':'Halloween',
  '11-11':'Veterans Day',
  '11-28':'Thanksgiving*',
  '12-25':'Christmas',
  '12-31':'New Year\'s Eve',
};

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export function isSameDay(a, b) {
  if (!a || !b) return false;
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

export function isBetween(date, start, end) {
  if (!start || !end) return false;
  const t = date.getTime();
  const s = Math.min(start.getTime(), end.getTime());
  const e = Math.max(start.getTime(), end.getTime());
  return t > s && t < e;
}

export function formatDate(date) {
  if (!date) return '';
  return `${MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export function formatShort(date) {
  if (!date) return '';
  return `${MONTHS[date.getMonth()].slice(0,3)} ${date.getDate()}`;
}

export function getHolidayKey(date) {
  return `${date.getMonth()+1}-${date.getDate()}`;
}
