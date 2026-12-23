import { Component, OnInit, computed, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONFERENCE_CATEGORIES, Conference } from '../../../core/models/conference';
import { capacity, futureDate, integer, trimmedMinLength } from './conference-validators';

/** Format attendu par <input type="datetime-local"> : AAAA-MM-JJTHH:mm, en heure locale. */
function toInputDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Formulaire réutilisable : ajout (sans `conference`) ou modification (avec `conference`). */
@Component({
  selector: 'app-conference-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm implements OnInit {
  readonly conference = input<Conference>();
  readonly saving = input(false);
  readonly save = output<Conference>();

  readonly categories = CONFERENCE_CATEGORIES;
  readonly titleMax = 80;
  readonly descriptionMax = 300;

  private savedDate = '';

  readonly form = new FormGroup(
    {
      title: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          trimmedMinLength(3),
          Validators.maxLength(this.titleMax),
        ],
      }),
      description: new FormControl('', {
        nonNullable: true,
        validators: [
          Validators.required,
          trimmedMinLength(10),
          Validators.maxLength(this.descriptionMax),
        ],
      }),
      category: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      place: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, trimmedMinLength(2)],
      }),
      date: new FormControl('', {
        nonNullable: true,
        validators: [Validators.required, futureDate(() => this.savedDate)],
      }),
      maxParticipants: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(1),
        integer,
      ]),
      nbParticipants: new FormControl<number | null>(0, [
        Validators.required,
        Validators.min(0),
        integer,
      ]),
    },
    { validators: [capacity] }
  );

  // Pont Reactive Forms -> Signals : un seul flux (form.events) remplace les abonnements
  // manuels à valueChanges et statusChanges. toSignal() se désabonne tout seul.
  private readonly formEvent = toSignal(this.form.events);

  private readonly value = computed(() => {
    this.formEvent();
    return this.form.getRawValue();
  });
  readonly status = computed(() => {
    this.formEvent();
    return this.form.status;
  });

  readonly titleLength = computed(() => this.value().title.length);
  readonly descriptionLength = computed(() => this.value().description.length);
  readonly canSave = computed(() => this.status() === 'VALID' && !this.saving());

  ngOnInit(): void {
    const c = this.conference();
    if (!c) return;
    this.savedDate = toInputDate(c.date);
    this.form.reset({ ...c, date: this.savedDate });
  }

  /** Message de la première erreur du champ, une fois que l'utilisateur y a touché. */
  errorOf(name: keyof typeof this.form.controls): string | null {
    const control = this.form.controls[name];
    if (!control.touched && !control.dirty) return null;

    const errors = control.errors;
    if (errors) {
      if (errors['required']) return 'Ce champ est obligatoire.';
      if (errors['trimmedMinLength'])
        return `Au moins ${errors['trimmedMinLength'].min} caractères sont nécessaires.`;
      if (errors['maxlength'])
        return `${errors['maxlength'].requiredLength} caractères au maximum.`;
      if (errors['min']) return `La valeur minimale est ${errors['min'].min}.`;
      if (errors['integer']) return 'Saisissez un nombre entier.';
      if (errors['futureDate']) return 'La date doit être dans le futur.';
    }
    if (name === 'nbParticipants' && this.form.hasError('capacity'))
      return 'Le nombre d’inscrits dépasse le nombre maximal de participants.';
    return null;
  }

  submit(): void {
    if (!this.canSave()) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.save.emit({
      id: this.conference()?.id ?? 0, // ignoré à l'ajout : généré par le backend
      title: v.title.trim(),
      description: v.description.trim(),
      category: v.category,
      place: v.place.trim(),
      date: new Date(v.date),
      maxParticipants: v.maxParticipants!,
      nbParticipants: v.nbParticipants!,
    });
  }
}
