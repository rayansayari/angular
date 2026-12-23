import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminStats } from './stats';
import { loadTestConferences, provideTestBackend } from '../../../testing/conference-testing';

describe('AdminStats', () => {
  let component: AdminStats;
  let fixture: ComponentFixture<AdminStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminStats],
      providers: [provideTestBackend()],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminStats);
    component = fixture.componentInstance;
    loadTestConferences();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
