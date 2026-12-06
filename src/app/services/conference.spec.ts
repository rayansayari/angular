import { TestBed } from '@angular/core/testing';
import { ConferenceService } from './conference';

describe('ConferenceService', () => {
  let service: ConferenceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConferenceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should filter upcoming conferences by search query', () => {
    service.search.set('cloud');
    expect(service.upcoming().map((c) => c.title)).toEqual(['Cloud Native Day']);
  });

  it('should compute remaining seats and increment participants', () => {
    const conf = service.conferences()[0];
    const initialRemaining = service.remaining(conf);
    service.addParticipant(conf.id);
    const updated = service.conferences().find((c) => c.id === conf.id)!;
    expect(service.remaining(updated)).toBe(initialRemaining - 1);
  });
});
