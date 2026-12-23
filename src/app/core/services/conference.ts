import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { EMPTY, Observable, map, tap } from 'rxjs';
import { Conference } from '../models/conference';

/** Le JSON ne connaît pas le type Date : le backend renvoie une chaîne. */
type ConferenceJson = Omit<Conference, 'date'> & { date: string };

const fromJson = (c: ConferenceJson): Conference => ({ ...c, date: new Date(c.date) });

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/conferences';

  private readonly _conferences = signal<Conference[]>([]);
  private readonly _loaded = signal(false);
  private readonly _loadError = signal(false);

  /** Lecture seule : seul le service peut modifier le catalogue. */
  readonly conferences = this._conferences.asReadonly();
  readonly loaded = this._loaded.asReadonly();
  readonly loadError = this._loadError.asReadonly();

  readonly search = signal('');

  readonly upcoming = computed(() => {
    const now = new Date();
    const q = this.search().trim().toLowerCase();
    return this._conferences().filter(
      (c) => c.date > now && c.title.toLowerCase().includes(q)
    );
  });

  // Chaque méthode retourne un Observable : la requête ne part qu'au subscribe().
  // tap() recopie la réponse du serveur dans le signal lu par les composants.

  /** GET /conferences */
  getAllConferences(): Observable<Conference[]> {
    return this.http.get<ConferenceJson[]>(this.apiUrl).pipe(
      map((list) => list.map(fromJson)),
      tap({
        next: (list) => {
          this._conferences.set(list);
          this._loaded.set(true);
          this._loadError.set(false);
        },
        error: () => this._loadError.set(true),
      })
    );
  }

  /** POST /conferences : l'id est retiré, c'est le backend qui le génère. */
  addConference(c: Conference): Observable<Conference> {
    const { id, ...body } = c;
    return this.http.post<ConferenceJson>(this.apiUrl, body).pipe(
      map(fromJson),
      tap((created) => this._conferences.update((list) => [...list, created]))
    );
  }

  /** PUT /conferences/:id */
  updateConference(id: number, c: Conference): Observable<Conference> {
    return this.http.put<ConferenceJson>(`${this.apiUrl}/${id}`, c).pipe(
      map(fromJson),
      tap((updated) =>
        this._conferences.update((list) => list.map((item) => (item.id === id ? updated : item)))
      )
    );
  }

  /** DELETE /conferences/:id */
  deleteConference(id: number): Observable<unknown> {
    return this.http
      .delete(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this._conferences.update((list) => list.filter((c) => c.id !== id))));
  }

  remaining(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  addParticipant(id: number): Observable<Conference> {
    const c = this._conferences().find((item) => item.id === id);
    return c ? this.updateConference(id, { ...c, nbParticipants: c.nbParticipants + 1 }) : EMPTY;
  }
}
