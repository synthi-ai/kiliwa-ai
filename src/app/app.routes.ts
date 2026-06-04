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
        path: 'docs',
        loadComponent: () => import('./features/docs/docs-page').then(m => m.DocsPage),
      },
      {
        path: 'signup',
        loadComponent: () => import('./features/signup/signup-page').then(m => m.SignupPage),
      },
      {
        path: 'demo',
        loadComponent: () => import('./features/demo/demo-page').then(m => m.DemoPage),
      },
      {
        path: 'careers',
        loadComponent: () => import('./features/careers/careers-page').then(m => m.CareersPage),
      },
      {
        path: 'blog',
        loadComponent: () => import('./features/blog/blog-page').then(m => m.BlogPage),
      },
      {
        path: 'status',
        loadComponent: () => import('./features/status/status-page').then(m => m.StatusPage),
      },
      {
        path: 'privacy',
        loadComponent: () => import('./features/legal/privacy-page').then(m => m.PrivacyPage),
      },
      {
        path: 'terms',
        loadComponent: () => import('./features/legal/terms-page').then(m => m.TermsPage),
      },
      {
        path: 'security',
        loadComponent: () =>
          import('./features/legal/security-page').then(m => m.SecurityPage),
      },
      {
        path: 'compliance',
        loadComponent: () =>
          import('./features/legal/compliance-page').then(m => m.CompliancePage),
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
