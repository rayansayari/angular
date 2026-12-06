import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {
  readonly links = [
    { label: 'Tableau de bord', path: 'dashboard' },
    { label: 'Statistiques', path: 'stats' },
    { label: 'Utilisateurs', path: 'users' },
  ];
}
