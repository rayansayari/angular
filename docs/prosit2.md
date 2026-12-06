# Prosit 2 — Concevoir la navigation

## 1. Analyse du problème

Avant ce prosit, le composant racine (`app.html`) affichait simultanément le panneau latéral (`UserProfile`, `FriendsList`, `Notifications`) et le catalogue (`ConferenceList`). Cela surchargeait l'écran principal et empêchait de séparer clairement les parcours utilisateurs (accueil, catalogue, inscription, contact, profil).

---

## 2. Solution mise en place

- **Shell applicatif fixe (`app.html`)** : conserve `<app-header />`, `<app-navbar />` et `<app-footer />`, et remplace le contenu figé de `<main>` par `<router-outlet />`.
- **Adaptation du layout (`app.css` → `home.css`)** : `<main>` devient un conteneur centré générique, tandis que la grille à 2 colonnes (`aside` + panneau principal) est déplacée dans `Home`.
- **Découpage en pages distinctes** :
  - `Home` (`/home`) : message de bienvenue, aperçu des 3 prochaines conférences, plus `FriendsList` et `Notifications`.
  - `ConferenceList` (`/conferences`) : catalogue complet avec recherche et inscription.
  - `Registration` (`/registration`) : formulaire d'inscription dédié.
  - `UserProfile` (`/profile`) : profil utilisateur et section « Mon programme ».
  - `Contact` (`/contact`) : formulaire de contact.
  - `NotFound` (`**`) : page 404 avec lien de retour vers `/home`.
- **Barre de navigation (`Navbar`)** : utilise `routerLink`, `routerLinkActive="active"` et `[routerLinkActiveOptions]="{ exact: true }"` pour la route `/home`. Le badge `bookedCount()` reste synchronisé via `BookingService` (`providedIn: 'root'`).

---

## 3. Justification des choix

- **`pathMatch: 'full'` sur `'' -> 'home'`** : sans `pathMatch: 'full'`, le chemin vide `''` correspondrait à tous les préfixes d'URL et provoquerait une boucle ou une redirection systématique vers `/home`.
- **Route wildcard `'**'` placée en dernier** : le routeur évalue les routes dans l'ordre ; placer `'**'` à la fin garantit que toutes les URLs inconnues affichent `NotFound` sans masquer les routes valides.
- **Conservation de l'état** : comme `ConferenceService` et `BookingService` utilisent `providedIn: 'root'`, changer de page via `<router-outlet />` détruit/recrée les composants sans perdre les inscriptions ni la recherche.

---

## 4. Schéma ASCII de l'arbre de routes

```text
/
├── ""              ──▶ redirectTo "/home" (pathMatch: 'full')
├── /home           ──▶ Home (bienvenue + 3 conférences + aside)
├── /conferences    ──▶ ConferenceList
├── /registration   ──▶ Registration
├── /contact        ──▶ Contact
├── /profile        ──▶ UserProfile
└── /**             ──▶ NotFound (404)
```
