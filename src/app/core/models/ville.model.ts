export interface Ville {
  nom: string;
  latitude: number;
  longitude: number;
}

export interface VilleMeteo extends Ville {
  temperature: number;
}