import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Confirmation } from './confirmation';

describe('Confirmation', () => {
  let component: Confirmation;
  let fixture: ComponentFixture<Confirmation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Confirmation],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Confirmation);
    fixture.componentRef.setInput('conf', '1');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and resolve conference from query param input', () => {
    expect(component).toBeTruthy();
    expect(component.conference()?.id).toBe(1);
  });
});
