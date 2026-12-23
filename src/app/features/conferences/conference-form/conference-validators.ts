import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Longueur minimale sans compter les espaces de début et de fin. */
export function trimmedMinLength(min: number): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    if (!control.value) return null; // le cas vide est traité par Validators.required
    const actual = control.value.trim().length;
    return actual < min ? { trimmedMinLength: { min, actual } } : null;
  };
}

export function integer(control: AbstractControl<number | null>): ValidationErrors | null {
  return control.value === null || Number.isInteger(control.value) ? null : { integer: true };
}

/** La date doit être future, sauf si c'est la date déjà enregistrée (modification). */
export function futureDate(savedDate: () => string): ValidatorFn {
  return (control: AbstractControl<string>): ValidationErrors | null => {
    if (!control.value || control.value === savedDate()) return null;
    return new Date(control.value) > new Date() ? null : { futureDate: true };
  };
}

/** Validateur de groupe : il compare deux champs liés entre eux. */
export function capacity(group: AbstractControl): ValidationErrors | null {
  const max = group.get('maxParticipants')?.value;
  const nb = group.get('nbParticipants')?.value;
  return typeof max === 'number' && typeof nb === 'number' && nb > max ? { capacity: true } : null;
}
