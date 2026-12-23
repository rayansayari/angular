import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';
import { BookingService } from '../services/booking';
import { ConferenceService } from '../services/conference';
import { flushConferenceUpdate, loadTestConferences, provideTestBackend } from '../../testing/conference-testing';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;
  let bookingService: BookingService;
  let conferenceService: ConferenceService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([]), provideTestBackend()],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    bookingService = TestBed.inject(BookingService);
    conferenceService = TestBed.inject(ConferenceService);
    loadTestConferences();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reflect reactive bookedCount updates in the template', () => {
    const badgeBefore = fixture.nativeElement.querySelector('.badge')?.textContent?.trim();
    expect(badgeBefore).toBe('0');

    const firstConf = conferenceService.conferences()[0];
    bookingService.book(firstConf).subscribe();
    flushConferenceUpdate(firstConf.id);
    fixture.detectChanges();

    const badgeAfter = fixture.nativeElement.querySelector('.badge')?.textContent?.trim();
    expect(badgeAfter).toBe('1');
  });
});
