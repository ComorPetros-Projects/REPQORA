
export const themes = [
  {
    id: 'midnight-purple',
    name: 'Midnight Purple',
    accentColor: '#a855f7',
    backgroundColor: '#0d0915',
    backgroundSecondary: '#120d1c'
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    accentColor: '#3b82f6',
    backgroundColor: '#080f1c',
    backgroundSecondary: '#101a2b'
  },
  {
    id: 'emerald',
    name: 'Emerald',
    accentColor: '#10b981',
    backgroundColor: '#08130f',
    backgroundSecondary: '#102019'
  },
  {
    id: 'crimson',
    name: 'Crimson',
    accentColor: '#f43f5e',
    backgroundColor: '#16090e',
    backgroundSecondary: '#211018'
  },
  {
    id: 'sunset',
    name: 'Sunset',
    accentColor: '#f97316',
    backgroundColor: '#17100b',
    backgroundSecondary: '#24170f'
  }
];

export function getThemeById(id) {
  return themes.find(theme => theme.id === id) || null;
}
