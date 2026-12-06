import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceList } from './conference-list';
import { BookingService } from '../services/booking';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;
  let bookingService: BookingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    bookingService = TestBed.inject(BookingService);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should register for an upcoming conference and sync with BookingService', () => {
    const conf = component.upcoming()[0];
    component.register(conf);
    fixture.detectChanges();

    expect(component.isBooked(conf)).toBe(true);
    expect(bookingService.bookedCount()).toBe(1);
  });
});
