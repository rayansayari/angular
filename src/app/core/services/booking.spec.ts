import { TestBed } from '@angular/core/testing';
import { BookingService } from './booking';
import { ConferenceService } from './conference';
import { flushConferenceUpdate, loadTestConferences, provideTestBackend } from '../../testing/conference-testing';

describe('BookingService', () => {
  let bookingService: BookingService;
  let conferenceService: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestBackend()] });
    bookingService = TestBed.inject(BookingService);
    conferenceService = TestBed.inject(ConferenceService);
    loadTestConferences();
  });

  it('should be created', () => {
    expect(bookingService).toBeTruthy();
  });

  it('should book an available conference once and update count', () => {
    const target = conferenceService.conferences()[0];
    const initialParticipants = target.nbParticipants;

    // Double clic avant la réponse du serveur : une seule requête doit partir
    bookingService.book(target).subscribe();
    bookingService.book(target).subscribe();
    flushConferenceUpdate(target.id);
    bookingService.book(target).subscribe();

    expect(bookingService.isBooked(target.id)).toBe(true);
    expect(bookingService.bookedCount()).toBe(1);
    expect(conferenceService.conferences()[0].nbParticipants).toBe(initialParticipants + 1);
  });

  it('should not book a full conference', () => {
    const full = conferenceService.conferences().find((c) => conferenceService.remaining(c) === 0)!;

    bookingService.book(full).subscribe();

    expect(bookingService.isBooked(full.id)).toBe(false);
    expect(bookingService.bookedCount()).toBe(0);
  });
});
