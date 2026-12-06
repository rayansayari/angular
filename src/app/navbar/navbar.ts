import { Component, inject } from '@angular/core';
import { BookingService } from '../services/booking';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly bookingService = inject(BookingService);

  menu = ['Accueil', 'Conférences', 'Mes inscriptions', 'Contact'];
  active = 'Accueil';
  readonly bookedCount = this.bookingService.bookedCount;

  select(item: string): void {
    this.active = item;
  }
}
