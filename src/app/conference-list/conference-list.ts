import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Conference } from '../models/conference';
import { ConferenceService } from '../services/conference';
import { BookingService } from '../services/booking';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  conferences = this.conferenceService.conferences;
  upcoming = this.conferenceService.upcoming;
  search = this.conferenceService.search; // le [(ngModel)] du template ne change pas

  remaining(c: Conference) { return this.conferenceService.remaining(c); }
  isBooked(c: Conference) { return this.bookingService.isBooked(c.id); }

  buttonClass(c: Conference) {
    const r = this.remaining(c);
    return { 'btn-green': r >= 10, 'btn-orange': r > 0 && r < 10, 'btn-red': r === 0 };
  }

  register(c: Conference): void { this.bookingService.book(c); }
}