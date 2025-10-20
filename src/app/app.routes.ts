import { Routes } from '@angular/router';
import { Vehiculos } from './components/vehiculos/vehiculos';

export const routes: Routes = [
  { path: '', redirectTo: '/vehiculos', pathMatch: 'full' },
  { path: 'vehiculos', component: Vehiculos }
];
