import { Pipe, PipeTransform } from '@angular/core';
import { decrireMeteo } from '../../core/utils/codes-meteo';

/**
 * Transforme un code météo en texte ou en icône.
 * Utilisation : {{ code | meteo }} → "Pluie"  /  {{ code | meteo:'icone' }} → "🌧️"
 */
@Pipe({ name: 'meteo' })
export class MeteoPipe implements PipeTransform {
  transform(code: number, format: 'libelle' | 'icone' = 'libelle'): string {
    const description = decrireMeteo(code);
    return format === 'icone' ? description.icone : description.libelle;
  }
}
