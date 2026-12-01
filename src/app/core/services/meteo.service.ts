import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { MeteoActuelle, MeteoResponse } from '../models/meteo.model';

@Injectable({ providedIn: 'root' })
export class MeteoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://api.open-meteo.com/v1/forecast';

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
}
