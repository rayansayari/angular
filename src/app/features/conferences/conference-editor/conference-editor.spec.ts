import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import {
  API_URL,
  flushConferenceUpdate,
  loadTestConferences,
  provideTestBackend,
} from '../../../testing/conference-testing';
import { ConferenceService } from '../../../core/services/conference';
import { ConferenceEditor } from './conference-editor';

describe('ConferenceEditor', () => {
  let fixture: ComponentFixture<ConferenceEditor>;
  let navigate: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ConferenceEditor],
      providers: [provideRouter([]), provideTestBackend()],
    });
    loadTestConferences();
    navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    fixture = TestBed.createComponent(ConferenceEditor);
  });

  it('should POST in add mode then open the new conference', () => {
    const conf = { ...TestBed.inject(ConferenceService).conferences()[0], id: 0 };
    fixture.componentInstance.save(conf);
    TestBed.inject(HttpTestingController)
      .expectOne({ method: 'POST', url: API_URL })
      .flush({ ...conf, date: conf.date.toISOString(), id: 5 });
    expect(navigate).toHaveBeenCalledWith(['/conferences', 5]);
  });

  it('should PUT in edit mode', () => {
    fixture.componentRef.setInput('id', '2');
    fixture.componentInstance.save(fixture.componentInstance.conference()!);
    flushConferenceUpdate(2);
    expect(navigate).toHaveBeenCalledWith(['/conferences', 2]);
  });

  it('should show an error and allow a retry when the backend fails', () => {
    fixture.componentRef.setInput('id', '2');
    fixture.componentInstance.save(fixture.componentInstance.conference()!);
    TestBed.inject(HttpTestingController)
      .expectOne(`${API_URL}/2`)
      .error(new ProgressEvent('error'));
    expect(fixture.componentInstance.error()).toContain('Enregistrement impossible');
    expect(fixture.componentInstance.saving()).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
  });
});
