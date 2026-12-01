export interface MeteoActuelle {
  time: string;                  // "2026-12-01T12:45"
  temperature_2m: number;        // température en °C
  apparent_temperature: number;  // température ressentie en °C
  relative_humidity_2m: number;  // humidité en %
  wind_speed_10m: number;        // vent en km/h
  weather_code: number;          // code du temps (soleil, pluie…)
}

export interface MeteoResponse {
  latitude: number;
  longitude: number;
  current: MeteoActuelle;
}
