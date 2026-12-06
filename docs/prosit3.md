# Prosit 3 — Navigation dynamique

## 1. Analyse du problème

Un catalogue de conférences nécessite de pouvoir consulter la fiche complète d'une session précise via une URL dédiée (`/conferences/1`, `/conferences/2`, etc.), et de rediriger l'utilisateur vers une page de récapitulatif après une inscription réussie.

---

## 2. Solution mise en place

- **Activation du Component Input Binding (`app.config.ts`)** : `provideRouter(routes, withComponentInputBinding())` lie automatiquement les paramètres de route (`:id`) et les paramètres de requête (`?conf=...`) aux `input()` des composants.
- **Route paramétrée `/conferences/:id` (`ConferenceDetail`)** :
  - Déclare `readonly id = input.required<string>();`.
  - Calcule la conférence correspondante de manière purement réactive via `computed(() => this.conferenceService.conferences().find(c => c.id === Number(this.id())))`, sans aucun `subscribe()`.
  - Gère le cas introuvable avec `@if (conference(); as c) { ... } @else { ... }` et un lien de retour vers `/conferences`.
- **Navigation programmée (`Router.navigate`)** :
  - Depuis `ConferenceList`, `ConferenceDetail` et `Registration`, après `bookingService.book(c)`, on vérifie `bookingService.isBooked(c.id)` puis on exécute `this.router.navigate(['/confirmation'], { queryParams: { conf: c.id } })`.
- **Page `Confirmation` (`/confirmation?conf=...`)** :
  - Lit `conf = input<string>()` et affiche le récapitulatif de la réservation.

---

## 3. Justification des choix

- **`withComponentInputBinding()` + Signals (`input` / `computed`)** : supprime le couplage direct à `ActivatedRoute` et évite tout `subscribe()` manuel (donc aucun risque de fuite mémoire).
- **Alternative possible** : `toSignal(inject(ActivatedRoute).paramMap)` reste mentionnée en commentaire dans `ConferenceDetail` si l'on souhaite lire d'autres métadonnées de la route réactivement.
- **Vérification de `isBooked` avant redirection** : empêche d'afficher une fausse confirmation si la conférence est déjà complète ou déjà réservée.

---

## 4. Schéma ASCII de l'arbre de routes

```text
/
├── ""                  ──▶ redirectTo "/home" (pathMatch: 'full')
├── /home               ──▶ Home
├── /conferences        ──▶ ConferenceList
├── /conferences/:id    ──▶ ConferenceDetail  [input: id]
├── /registration       ──▶ Registration
├── /confirmation       ──▶ Confirmation      [queryParam input: conf]
├── /contact            ──▶ Contact
├── /profile            ──▶ UserProfile
└── /**                 ──▶ NotFound
```
