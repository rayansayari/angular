import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Conference } from '../../../core/models/conference';
import { ConferenceService } from '../../../core/services/conference';
import { BookingService } from '../../../core/services/booking';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  conferences = this.conferenceService.conferences;
  upcoming = this.conferenceService.upcoming;
  search = this.conferenceService.search;

  remaining(c: Conference) {
    return this.conferenceService.remaining(c);
  }

  isBooked(c: Conference) {
    return this.bookingService.isBooked(c.id);
  }

  buttonClass(c: Conference) {
    const r = this.remaining(c);
    return { 'btn-green': r >= 10, 'btn-orange': r > 0 && r < 10, 'btn-red': r === 0 };
  }

  register(c: Conference): void {
    this.bookingService.book(c);
    if (this.bookingService.isBooked(c.id)) {
      this.router.navigate(['/conferences/confirmation'], { queryParams: { conf: c.id } });
    }
  }
}
