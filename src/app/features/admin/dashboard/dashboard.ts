import { Component, computed, inject } from '@angular/core';
import { ConferenceService } from '../../../core/services/conference';
import { BookingService } from '../../../core/services/booking';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class AdminDashboard {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  readonly totalConferences = computed(() => this.conferenceService.conferences().length);
  readonly upcomingCount = computed(() => this.conferenceService.upcoming().length);
  readonly sessionBookings = this.bookingService.bookedCount;
  readonly fillRate = computed(() => {
    const list = this.conferenceService.conferences();
    const totalMax = list.reduce((sum, c) => sum + c.maxParticipants, 0);
    const totalCurrent = list.reduce((sum, c) => sum + c.nbParticipants, 0);
    return totalMax > 0 ? Math.round((totalCurrent / totalMax) * 100) : 0;
  });
}
