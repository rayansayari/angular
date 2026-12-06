import { Routes } from '@angular/router';
import { AdminLayout } from './admin-layout/admin-layout';
import { AdminDashboard } from './dashboard/dashboard';
import { AdminStats } from './stats/stats';
import { AdminUsers } from './users/users';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboard },
      { path: 'stats', component: AdminStats },
      { path: 'users', component: AdminUsers },
    ],
  },
];
