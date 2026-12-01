import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { forkJoin, map } from 'rxjs';
import { MeteoService } from './core/services/meteo.service';
import { VILLES } from './core/data/villes';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('meteoFrance');
  private readonly meteoService = inject(MeteoService);

  constructor() {
    const requetes = VILLES.map(ville =>
      this.meteoService.getMeteoActuelle(ville.latitude, ville.longitude).pipe(
        map(meteo => ({ ...ville, temperature: meteo.temperature_2m }))
      )
    );

    forkJoin(requetes).subscribe(resultats => {
      console.table(resultats);
    });
  }
}
