export interface DescriptionMeteo {
  libelle: string;
  icone: string;
}

// Codes météo WMO utilisés par Open-Meteo
const CODES_METEO: Record<number, DescriptionMeteo> = {
  0: { libelle: 'Ciel dégagé', icone: '☀️' },
  1: { libelle: 'Plutôt dégagé', icone: '🌤️' },
  2: { libelle: 'Partiellement nuageux', icone: '⛅' },
  3: { libelle: 'Couvert', icone: '☁️' },
  45: { libelle: 'Brouillard', icone: '🌫️' },
  48: { libelle: 'Brouillard givrant', icone: '🌫️' },
  51: { libelle: 'Bruine légère', icone: '🌦️' },
  53: { libelle: 'Bruine', icone: '🌦️' },
  55: { libelle: 'Bruine dense', icone: '🌦️' },
  56: { libelle: 'Bruine verglaçante', icone: '🌧️' },
  57: { libelle: 'Bruine verglaçante dense', icone: '🌧️' },
  61: { libelle: 'Pluie faible', icone: '🌧️' },
  63: { libelle: 'Pluie', icone: '🌧️' },
  65: { libelle: 'Forte pluie', icone: '🌧️' },
  66: { libelle: 'Pluie verglaçante', icone: '🌧️' },
  67: { libelle: 'Forte pluie verglaçante', icone: '🌧️' },
  71: { libelle: 'Neige faible', icone: '🌨️' },
  73: { libelle: 'Neige', icone: '🌨️' },
  75: { libelle: 'Forte neige', icone: '❄️' },
  77: { libelle: 'Grains de neige', icone: '🌨️' },
  80: { libelle: 'Averses faibles', icone: '🌦️' },
  81: { libelle: 'Averses', icone: '🌦️' },
  82: { libelle: 'Fortes averses', icone: '⛈️' },
  85: { libelle: 'Averses de neige', icone: '🌨️' },
  86: { libelle: 'Fortes averses de neige', icone: '❄️' },
  95: { libelle: 'Orage', icone: '⛈️' },
  96: { libelle: 'Orage avec grêle', icone: '⛈️' },
  99: { libelle: 'Orage avec forte grêle', icone: '⛈️' },
};

export function decrireMeteo(code: number): DescriptionMeteo {
  return CODES_METEO[code] ?? { libelle: 'Inconnu', icone: '❔' };
}
