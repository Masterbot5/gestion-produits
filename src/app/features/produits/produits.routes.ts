import { Routes } from '@angular/router';
 
export const PRODUITS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/liste-produits/liste-produits')
        .then(m => m.ListeProduits)
  },
  {
    path: 'nouveau',
    loadComponent: () =>
      import('./pages/produit-form/produit-form')
        .then(m => m.ProduitForm)
  },
  {
    path: ':id/modifier',
    loadComponent: () =>
      import('./pages/produit-form/produit-form')
        .then(m => m.ProduitForm)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/details-produit/details-produit')
        .then(m => m.DetailsProduit)
  }
];
