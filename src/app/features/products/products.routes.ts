import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  { path: '', redirectTo: 'speech', pathMatch: 'full' },
  {
    path: 'speech',
    loadComponent: () => import('./speech-page/speech-page').then(m => m.SpeechPage),
  },
  {
    path: 'nlp',
    loadComponent: () => import('./nlp-page/nlp-page').then(m => m.NlpPage),
  },
  {
    path: 'translate',
    loadComponent: () => import('./translate-page/translate-page').then(m => m.TranslatePage),
  },
];
