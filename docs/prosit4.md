# Prosit 4 — Lazy Loading & organisation modulaire

## 1. Analyse du problème

Avec la multiplication des fonctionnalités (accueil, catalogue de conférences, profil, contact, espace d'administration), tout charger dans le bundle initial ralentit le premier affichage et mêle dans un seul dossier plat des composants transverses (`header`, `navbar`, `footer`) et des domaines métiers distincts.

---

## 2. Solution mise en place

- **Réorganisation `core/` vs `features/`** :
  - `src/app/core/` : éléments globaux et singletons (`header`, `navbar`, `footer`, `not-found`, `services`, `models`, `strategies`).
  - `src/app/features/` : domaines fonctionnels autonomes (`home`, `contact`, `profile`, `conferences`, `admin`).
- **Lazy Loading avec `loadComponent` et `loadChildren`** :
  - Pages uniques (`home`, `contact`, `profile`) chargées via `loadComponent`.
  - Domaines multi-écrans (`conferences` avec `CONFERENCES_ROUTES`, `admin` avec `ADMIN_ROUTES` et `AdminLayout`) chargés via `loadChildren`.
- **Préchargement sélectif (`SelectivePreloadingStrategy`)** :
  - `conferences` et `profile` (très utilisés) portent `data: { preload: true }` et sont préchargés en arrière-plan après le démarrage.
  - `admin` (rarement utilisé) n'a pas `data: { preload: true }` : son chunk JavaScript n'est téléchargé dans l'onglet Réseau que lorsqu'un utilisateur visite `/admin`.

---

## 3. Justification des gains

- **Temps de chargement initial réduit** : le bundle `main` ne contient que le shell (`App`, `Header`, `Navbar`, `Footer`) et les services `core` ; `admin` et les autres pages sont séparés en chunks lazy.
- **Maintenance facilitée** : chaque domaine possède ses propres composants, styles, tests et fichier `*.routes.ts`.
- **Travail en parallèle de plusieurs équipes** : une équipe peut développer `features/admin/` pendant qu'une autre travaille sur `features/conferences/` sans conflits sur `app.routes.ts`.

---

## 4. Schéma ASCII de l'arbre de routes final

```text
/
├── ""                        ──▶ redirectTo "/home" (pathMatch: 'full')
├── /home                     ──▶ [loadComponent] Home
├── /conferences              ──▶ [loadChildren | preload: true] CONFERENCES_ROUTES
│   ├── ""                    ──▶ ConferenceList
│   ├── registration          ──▶ Registration
│   ├── confirmation          ──▶ Confirmation (?conf=...)
│   └── :id                   ──▶ ConferenceDetail
├── /registration             ──▶ redirectTo "/conferences/registration"
├── /confirmation             ──▶ redirectTo "/conferences/confirmation"
├── /profile                  ──▶ [loadComponent | preload: true] UserProfile
├── /contact                  ──▶ [loadComponent] Contact
├── /admin                    ──▶ [loadChildren | NO preload] ADMIN_ROUTES (AdminLayout)
│   ├── ""                    ──▶ redirectTo "dashboard"
│   ├── dashboard             ──▶ AdminDashboard
│   ├── stats                 ──▶ AdminStats
│   └── users                 ──▶ AdminUsers
└── /**                       ──▶ [loadComponent] NotFound
```
