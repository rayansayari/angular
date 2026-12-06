import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'conferences',
    data: { preload: true },
    loadChildren: () =>
      import('./features/conferences/conferences.routes').then((m) => m.CONFERENCES_ROUTES),
  },
  // Compatibilité des anciennes URLs directes
  { path: 'registration', redirectTo: 'conferences/registration', pathMatch: 'full' },
  { path: 'confirmation', redirectTo: 'conferences/confirmation', pathMatch: 'full' },
  {
    path: 'profile',
    data: { preload: true },
    loadComponent: () =>
      import('./features/profile/user-profile/user-profile').then((m) => m.UserProfile),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    // Module rarement utilisé : pas de data.preload -> chargé uniquement à la demande
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '**',
    loadComponent: () => import('./core/not-found/not-found').then((m) => m.NotFound),
  },
];
