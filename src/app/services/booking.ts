import { Injectable, computed, inject, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { ConferenceService } from './conference';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);

  private readonly _bookedIds = signal<number[]>([]);

  readonly bookedConferences = computed(() =>
    this.conferenceService.conferences().filter((c) => this._bookedIds().includes(c.id))
  );
  readonly bookedCount = computed(() => this._bookedIds().length);

  isBooked(id: number): boolean {
    return this._bookedIds().includes(id);
  }

  book(c: Conference): void {
    if (this.isBooked(c.id) || this.conferenceService.remaining(c) === 0) return;
    this.conferenceService.addParticipant(c.id);
    this._bookedIds.update((ids) => [...ids, c.id]);
  }
}