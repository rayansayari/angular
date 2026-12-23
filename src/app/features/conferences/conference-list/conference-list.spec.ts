import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { ConferenceList } from './conference-list';
import { Confirmation } from '../confirmation/confirmation';
import { BookingService } from '../../../core/services/booking';
import { flushConferenceList, flushConferenceUpdate, provideTestBackend } from '../../../testing/conference-testing';
import { HttpTestingController } from '@angular/common/http/testing';

describe('ConferenceList', () => {
  let component: ConferenceList;
  let fixture: ComponentFixture<ConferenceList>;
  let bookingService: BookingService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
      providers: [provideRouter([{ path: 'conferences/confirmation', component: Confirmation }]), provideTestBackend()],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    component = fixture.componentInstance;
    bookingService = TestBed.inject(BookingService);
    router = TestBed.inject(Router);
    fixture.detectChanges(); // déclenche ngOnInit, donc le GET
    flushConferenceList();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should register for an upcoming conference, sync BookingService and navigate to confirmation', () => {
    const navigateSpy = vi.spyOn(router, 'navigate');
    const conf = component.upcoming()[0];
    component.register(conf);
    flushConferenceUpdate(conf.id);
    fixture.detectChanges();

    expect(component.isBooked(conf)).toBe(true);
    expect(bookingService.bookedCount()).toBe(1);
    expect(navigateSpy).toHaveBeenCalledWith(['/conferences/confirmation'], {
      queryParams: { conf: conf.id },
    });
  });

  it('should delete a conference only after confirmation', () => {
    const http = TestBed.inject(HttpTestingController);
    const conf = component.upcoming()[0];
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);

    component.remove(conf);
    http.expectNone({ method: 'DELETE' });

    confirmSpy.mockReturnValue(true);
    component.remove(conf);
    http.expectOne({ method: 'DELETE' }).flush({});

    expect(component.conferences().some((c) => c.id === conf.id)).toBe(false);
    confirmSpy.mockRestore();
  });
});
