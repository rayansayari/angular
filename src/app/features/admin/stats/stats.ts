import { Component, computed, inject } from '@angular/core';
import { ConferenceService } from '../../../core/services/conference';

@Component({
  selector: 'app-admin-stats',
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class AdminStats {
  private readonly conferenceService = inject(ConferenceService);

  readonly stats = computed(() =>
    this.conferenceService.conferences().map((c) => ({
      id: c.id,
      title: c.title,
      place: c.place,
      participants: c.nbParticipants,
      max: c.maxParticipants,
      rate: Math.round((c.nbParticipants / c.maxParticipants) * 100),
    }))
  );
}
