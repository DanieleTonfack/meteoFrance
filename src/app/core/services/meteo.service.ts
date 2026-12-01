import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { MeteoActuelle, MeteoResponse } from '../models/meteo.model';
import { Ville, VilleMeteo } from '../models/ville.model';

@Injectable({ providedIn: 'root' })
export class MeteoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.open-meteo.com/v1/forecast';

  /** Météo actuelle à des coordonnées précises. */
  getMeteoActuelle(latitude: number, longitude: number): Observable<MeteoActuelle> {
    const params = new HttpParams()
      .set('latitude', latitude)
      .set('longitude', longitude)
      .set('current', 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code')
      .set('timezone', 'Europe/Paris');

    return this.http
      .get<MeteoResponse>(this.apiUrl, { params })
      .pipe(map(reponse => reponse.current));
  }

  /** Météo de plusieurs villes : les requêtes partent en parallèle (forkJoin). */
  getMeteoVilles(villes: Ville[]): Observable<VilleMeteo[]> {
    const requetes = villes.map(ville =>
      this.getMeteoActuelle(ville.latitude, ville.longitude).pipe(
        map(meteo => ({
          ...ville,
          temperature: meteo.temperature_2m,
          ressenti: meteo.apparent_temperature,
          humidite: meteo.relative_humidity_2m,
          vent: meteo.wind_speed_10m,
          codeMeteo: meteo.weather_code,
        }))
      )
    );
    return forkJoin(requetes);
  }
}
