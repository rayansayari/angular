import { Component, computed, inject, input } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Conference } from '../../../core/models/conference';
import { ConferenceService } from '../../../core/services/conference';
import { BookingService } from '../../../core/services/booking';

@Component({
  selector: 'app-conference-detail',
  imports: [DatePipe, NgClass, UpperCasePipe, RouterLink],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  // Paramètre de route :id lié automatiquement grâce à withComponentInputBinding()
  // Alternative sans input binding :
  // private readonly paramMap = toSignal(inject(ActivatedRoute).paramMap);
  // readonly id = computed(() => this.paramMap()?.get('id') ?? '');
  readonly id = input.required<string>();

  readonly conference = computed(() =>
    this.conferenceService.conferences().find((c) => c.id === Number(this.id()))
  );

  remaining(c: Conference): number {
    return this.conferenceService.remaining(c);
  }

  isBooked(c: Conference): boolean {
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
