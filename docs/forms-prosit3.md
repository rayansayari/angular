# Formulaires, Prosit 3 — Reactive Forms et Signals

## 1. Problème

`valueChanges` et `statusChanges` sont des Observables. Avec `subscribe()`, il faut deux abonnements, une propriété à tenir à jour pour chaque information affichée et un désabonnement.

## 2. Solution

Un seul flux, `form.events`, regroupe les changements de valeur et d'état. `toSignal()` le convertit en signal, et des `computed()` en déduisent le reste :

```ts
private readonly formEvent = toSignal(this.form.events);

private readonly value = computed(() => {
  this.formEvent();               // dépendance : recalculer à chaque événement
  return this.form.getRawValue();
});
readonly status = computed(() => {
  this.formEvent();
  return this.form.status;
});

readonly descriptionLength = computed(() => this.value().description.length);
readonly canSave = computed(() => this.status() === 'VALID' && !this.saving());
```

L'appel à `this.formEvent()` est indispensable : `form.value` et `form.status` ne sont pas des signaux, donc sans lui les `computed()` ne seraient jamais recalculés.

## 3. Résultat à l'écran

| Demande | Signal |
|---|---|
| Nombre de caractères saisis | `titleLength()`, `descriptionLength()` |
| État de validité | `status()` |
| Activation du bouton « Enregistrer » | `canSave()` |

## 4. Autre piste : les Signal Forms

Angular 21 propose aussi `@angular/forms/signals`, où le formulaire est construit directement sur des signaux. Cette API est encore expérimentale et remplace les Reactive Forms au lieu de les combiner avec les Signals : nous ne l'avons pas retenue.

## 5. Question centrale

**Comment combiner Reactive Forms et Signals ?** Les Reactive Forms gardent la structure et la validation ; `toSignal()` fait le pont ; les `computed()` portent l'état affiché. Il n'y a plus d'abonnement manuel, et l'affichage qui dépend d'un `computed()` n'est rafraîchi que si son résultat change.
