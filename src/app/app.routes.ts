import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Météo France',
    loadComponent: () => import('./pages/tableau-meteo/tableau-meteo').then(m => m.TableauMeteo),
  },
  { path: '**', redirectTo: '' },
];
