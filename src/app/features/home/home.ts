import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../core/services/conference';
import { FriendsList } from './friends-list/friends-list';
import { Notifications } from './notifications/notifications';

@Component({
  selector: 'app-home',
  imports: [DatePipe, RouterLink, FriendsList, Notifications],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly conferenceService = inject(ConferenceService);

  // Aperçu des 3 prochaines conférences à venir
  readonly previewConferences = computed(() => this.conferenceService.upcoming().slice(0, 3));

  remaining(max: number, current: number): number {
    return max - current;
  }
}
