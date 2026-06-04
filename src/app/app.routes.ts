import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home/home.routes').then(m => m.HOME_ROUTES),
      },
      {
        path: 'about',
        loadChildren: () => import('./features/about/about.routes').then(m => m.ABOUT_ROUTES),
      },
      {
        path: 'products',
        loadChildren: () =>
          import('./features/products/products.routes').then(m => m.PRODUCTS_ROUTES),
      },
      {
        path: 'pricing',
        loadChildren: () =>
          import('./features/pricing/pricing.routes').then(m => m.PRICING_ROUTES),
      },
      {
        path: 'solutions',
        loadChildren: () =>
          import('./features/solutions/solutions.routes').then(m => m.SOLUTIONS_ROUTES),
      },
      {
        path: 'research',
        loadChildren: () =>
          import('./features/research/research.routes').then(m => m.RESEARCH_ROUTES),
      },
      {
        path: '404',
        loadComponent: () =>
          import('./features/not-found/not-found-page').then(m => m.NotFoundPage),
      },
    ],
  },
  { path: '**', redirectTo: '404' },
];
