export interface Ville {
  nom: string;
  latitude: number;
  longitude: number;
}

export interface VilleMeteo extends Ville {
  temperature: number; // °C
  ressenti: number;    // °C
  humidite: number;    // %
  vent: number;        // km/h
  codeMeteo: number;   // code WMO (soleil, pluie…)
}
