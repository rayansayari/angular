import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookingService } from '../services/booking';

export interface NavItem {
  label: string;
  path: string;
  exact?: boolean;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly bookingService = inject(BookingService);

  // Menu déclaratif des routes principales de l'application
  readonly menu: NavItem[] = [
    { label: 'Accueil', path: '/home', exact: true },
    { label: 'Conférences', path: '/conferences' },
    { label: 'Ajouter', path: '/conferences/new' },
    { label: 'Inscription', path: '/conferences/registration' },
    { label: 'Mes inscriptions', path: '/profile' },
    { label: 'Contact', path: '/contact' },
    { label: 'Admin', path: '/admin' },
  ];

  readonly bookedCount = this.bookingService.bookedCount;
}
