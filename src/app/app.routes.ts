import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
 
export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'produits',
        loadChildren: () =>
          import('./features/produits/produits.routes')
            .then(m => m.PRODUITS_ROUTES)
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
