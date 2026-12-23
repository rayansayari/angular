import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ConferenceService } from '../core/services/conference';

export const API_URL = 'http://localhost:3000/conferences';

/** Réponse JSON simulée ; dates éloignées pour que les tests restent valables. */
export const TEST_CONFERENCES = [
  { id: 1, title: 'Angular Summit', description: 'Les nouveautés d’Angular', category: 'Web',
    place: 'Tunis', date: '2099-01-10T09:00:00', maxParticipants: 100, nbParticipants: 60 },
  { id: 2, title: 'Cloud Native Day', description: 'Kubernetes et microservices', category: 'Cloud',
    place: 'Sousse', date: '2099-02-20T10:00:00', maxParticipants: 50, nbParticipants: 45 },
  { id: 3, title: 'AI Conference', description: 'IA générative en entreprise', category: 'IA',
    place: 'Sfax', date: '2099-03-15T14:00:00', maxParticipants: 30, nbParticipants: 30 },
  { id: 4, title: 'Web Meetup (passé)', description: 'Édition précédente', category: 'Web',
    place: 'Tunis', date: '2020-09-10T18:00:00', maxParticipants: 40, nbParticipants: 12 },
];

export const provideTestBackend = () => [provideHttpClient(), provideHttpClientTesting()];

/** Répond au GET en attente. */
export function flushConferenceList(): void {
  TestBed.inject(HttpTestingController)
    .expectOne({ method: 'GET', url: API_URL })
    .flush(TEST_CONFERENCES);
}

/** Répond au PUT en attente en renvoyant le corps reçu, comme json-server. */
export function flushConferenceUpdate(id: number): void {
  const req = TestBed.inject(HttpTestingController).expectOne({
    method: 'PUT',
    url: `${API_URL}/${id}`,
  });
  req.flush(JSON.parse(JSON.stringify(req.request.body)));
}

/** Pour les composants qui lisent le catalogue sans le charger eux-mêmes. */
export function loadTestConferences(): void {
  TestBed.inject(ConferenceService).getAllConferences().subscribe();
  flushConferenceList();
}
