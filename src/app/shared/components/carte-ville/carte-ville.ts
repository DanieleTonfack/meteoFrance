import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { VilleMeteo } from '../../../core/models/ville.model';
import { MeteoPipe } from '../../pipes/meteo.pipe';

@Component({
  selector: 'app-carte-ville',
  imports: [DecimalPipe, MeteoPipe],
  templateUrl: './carte-ville.html',
  styleUrl: './carte-ville.scss',
})
export class CarteVille {
  /** La ville à afficher, transmise par le composant parent. */
  readonly ville = input.required<VilleMeteo>();

  /** Niveau de température, utilisé pour la couleur de la carte. */
  protected readonly niveau = computed(() => {
    const t = this.ville().temperature;
    if (t <= 0) return 'glacial';
    if (t <= 10) return 'froid';
    if (t <= 20) return 'doux';
    if (t <= 28) return 'chaud';
    return 'canicule';
  });
}
