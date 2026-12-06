import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly _conferences = signal<Conference[]>([
    { id: 1, title: 'Angular Summit', description: 'Les nouveautés d’Angular 21',
      date: new Date('2026-12-10T09:00'), place: 'Tunis', maxParticipants: 100, nbParticipants: 60 },
    { id: 2, title: 'Cloud Native Day', description: 'Kubernetes et microservices',
      date: new Date('2027-01-20T10:00'), place: 'Sousse', maxParticipants: 50, nbParticipants: 45 },
    { id: 3, title: 'AI Conference', description: 'IA générative en entreprise',
      date: new Date('2027-02-15T14:00'), place: 'Sfax', maxParticipants: 30, nbParticipants: 30 },
    { id: 4, title: 'Web Meetup (passé)', description: 'Édition précédente',
      date: new Date('2026-09-10T18:00'), place: 'Tunis', maxParticipants: 40, nbParticipants: 12 },
  ]);

  /** Lecture seule : seul le service peut modifier le catalogue. */
  readonly conferences = this._conferences.asReadonly();

  readonly search = signal('');

  readonly upcoming = computed(() => {
    const now = new Date();
    const q = this.search().trim().toLowerCase();
    return this._conferences().filter(
      (c) => c.date > now && c.title.toLowerCase().includes(q)
    );
  });

  remaining(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  addParticipant(id: number): void {
    this._conferences.update((list) =>
      list.map((c) => (c.id === id ? { ...c, nbParticipants: c.nbParticipants + 1 } : c))
    );
  }
}