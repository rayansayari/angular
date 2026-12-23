import { Injectable, computed, inject, signal } from '@angular/core';
import { EMPTY, Observable, defer, finalize, tap } from 'rxjs';
import { Conference } from '../models/conference';
import { ConferenceService } from './conference';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);

  private readonly _bookedIds = signal<number[]>([]);
  /** Réservations envoyées dont la réponse n'est pas arrivée (évite le double clic). */
  private readonly pendingIds = new Set<number>();

  readonly bookedConferences = computed(() =>
    this.conferenceService.conferences().filter((c) => this._bookedIds().includes(c.id))
  );
  readonly bookedCount = computed(() => this.bookedConferences().length);

  isBooked(id: number): boolean {
    return this._bookedIds().includes(id);
  }

  /** Émet la conférence mise à jour, ou se termine sans rien émettre si c'est impossible. */
  book(c: Conference): Observable<Conference> {
    return defer(() => {
      if (
        this.isBooked(c.id) ||
        this.pendingIds.has(c.id) ||
        this.conferenceService.remaining(c) <= 0
      ) {
        return EMPTY;
      }
      this.pendingIds.add(c.id);
      return this.conferenceService.addParticipant(c.id).pipe(
        tap(() => this._bookedIds.update((ids) => [...ids, c.id])),
        finalize(() => this.pendingIds.delete(c.id))
      );
    });
  }
}
