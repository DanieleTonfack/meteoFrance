import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, catchError, merge, of, switchMap, tap, timer } from 'rxjs';
import { MeteoService } from '../../core/services/meteo.service';
import { VILLES } from '../../core/data/villes';
import { VilleMeteo } from '../../core/models/ville.model';
import { CarteVille } from '../../shared/components/carte-ville/carte-ville';

/** Rafraîchissement automatique : toutes les 10 minutes. */
const INTERVALLE_RAFRAICHISSEMENT_MS = 10 * 60 * 1000;

@Component({
  selector: 'app-tableau-meteo',
  imports: [CarteVille, DatePipe],
  templateUrl: './tableau-meteo.html',
  styleUrl: './tableau-meteo.scss',
})
export class TableauMeteo {
  private readonly meteoService = inject(MeteoService);
  private readonly actualisationManuelle$ = new Subject<void>();

  // L'état de la page, sous forme de signals
  protected readonly villes = signal<VilleMeteo[]>([]);
  protected readonly chargement = signal(true);
  protected readonly erreur = signal<string | null>(null);
  protected readonly derniereMiseAJour = signal<Date | null>(null);

  constructor() {
    // Déclencheurs : tout de suite, puis toutes les 10 min, ou au clic sur "Actualiser"
    merge(timer(0, INTERVALLE_RAFRAICHISSEMENT_MS), this.actualisationManuelle$)
      .pipe(
        tap(() => this.chargement.set(true)),
        switchMap(() =>
          this.meteoService.getMeteoVilles(VILLES).pipe(
            catchError(() => {
              this.erreur.set('Impossible de récupérer la météo. Vérifie ta connexion puis réessaie.');
              return of(null);
            })
          )
        ),
        takeUntilDestroyed()
      )
      .subscribe(resultats => {
        this.chargement.set(false);
        if (resultats) {
          this.villes.set(resultats);
          this.erreur.set(null);
          this.derniereMiseAJour.set(new Date());
        }
      });
  }

  protected actualiser(): void {
    this.actualisationManuelle$.next();
  }
}
