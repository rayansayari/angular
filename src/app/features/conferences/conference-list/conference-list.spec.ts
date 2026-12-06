import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { ConferenceList } from './conference-list';
import { Confirmation } from '../confirmation/confirmation';
import { BookingService } from '../../../core/services/booking';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;
  let bookingService: BookingService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
      providers: [provideRouter([{ path: 'conferences/confirmation', component: Confirmation }])],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    bookingService = TestBed.inject(BookingService);
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should register for an upcoming conference, sync BookingService and navigate to confirmation', () => {
    const navigateSpy = vi.spyOn(router, 'navigate');
    const conf = component.upcoming()[0];
    component.register(conf);
    fixture.detectChanges();

    expect(component.isBooked(conf)).toBe(true);
    expect(bookingService.bookedCount()).toBe(1);
    expect(navigateSpy).toHaveBeenCalledWith(['/conferences/confirmation'], {
      queryParams: { conf: conf.id },
    });
  });
});
