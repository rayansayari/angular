import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../../core/services/conference';
import { BookingService } from '../../../core/services/booking';

@Component({
  selector: 'app-confirmation',
  imports: [DatePipe, RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css',
})
export class Confirmation {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  // Query param ?conf=... lié automatiquement via withComponentInputBinding()
  readonly conf = input<string>();

  readonly conference = computed(() =>
    this.conferenceService.conferences().find((c) => c.id === Number(this.conf()))
  );

  readonly isBooked = computed(() => {
    const c = this.conference();
    return c ? this.bookingService.isBooked(c.id) : false;
  });
}
