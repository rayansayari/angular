import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Conference } from '../../../core/models/conference';
import { ConferenceForm } from './conference-form';

const past: Conference = {
  id: 7,
  title: 'Ancienne conférence',
  description: 'Une édition déjà passée',
  category: 'Web',
  place: 'Tunis',
  date: new Date(2020, 0, 5, 9, 30),
  maxParticipants: 40,
  nbParticipants: 12,
};

describe('ConferenceForm', () => {
  let fixture: ComponentFixture<ConferenceForm>;
  let component: ConferenceForm;
  let el: HTMLElement;

  const button = () => el.querySelector<HTMLButtonElement>('button[type=submit]')!;

  function type(id: string, value: string): void {
    const field = el.querySelector<HTMLInputElement>(`#${id}`)!;
    field.value = value;
    field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input'));
  }

  function fillValid(): void {
    type('title', '  Angular Day ');
    type('description', 'Une journée sur Angular');
    type('category', 'Web');
    type('place', 'Tunis');
    type('date', '2099-05-10T09:00');
    type('maxParticipants', '50');
  }

  async function create(conference?: Conference): Promise<void> {
    fixture = TestBed.createComponent(ConferenceForm);
    if (conference) fixture.componentRef.setInput('conference', conference);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    await fixture.whenStable();
  }

  it('should start invalid with a disabled button', async () => {
    await create();
    expect(component.status()).toBe('INVALID');
    expect(button().disabled).toBe(true);
  });

  it('should update counter, status and button in real time', async () => {
    await create();
    type('title', 'Angular');
    await fixture.whenStable();
    expect(el.querySelector('.counter')?.textContent).toContain('7 / 80');

    fillValid();
    await fixture.whenStable();
    expect(component.status()).toBe('VALID');
    expect(button().disabled).toBe(false);
  });

  it('should emit the typed conference on submit', async () => {
    await create();
    const saved: Conference[] = [];
    component.save.subscribe((c) => saved.push(c));
    fillValid();
    await fixture.whenStable();
    button().click();

    expect(saved).toEqual([
      {
        id: 0,
        title: 'Angular Day',
        description: 'Une journée sur Angular',
        category: 'Web',
        place: 'Tunis',
        date: new Date(2099, 4, 10, 9, 0),
        maxParticipants: 50,
        nbParticipants: 0,
      },
    ]);
  });

  it.each([
    ['title', '   ', 'Au moins 3 caractères'],
    ['title', 'a'.repeat(81), '80 caractères au maximum'],
    ['date', '2020-01-01T09:00', 'dans le futur'],
    ['maxParticipants', '0', 'valeur minimale est 1'],
    ['maxParticipants', '2.5', 'nombre entier'],
    ['nbParticipants', '51', 'dépasse le nombre maximal'],
  ])('should reject %s = "%s"', async (field, value, message) => {
    await create();
    fillValid();
    type(field, value);
    await fixture.whenStable();
    expect(el.querySelector('.error')?.textContent).toContain(message);
    expect(button().disabled).toBe(true);
  });

  it('should prefill in edit mode and accept the saved past date', async () => {
    await create(past);
    expect(el.querySelector<HTMLInputElement>('#date')!.value).toBe('2020-01-05T09:30');
    expect(component.canSave()).toBe(true);

    type('date', '2020-01-06T09:30');
    await fixture.whenStable();
    expect(component.canSave()).toBe(false);
  });
});
