# Prosit 1 — Pourquoi un système de navigation ?

## 1. Limites de l'approche actuelle (sans routage)

Dans l'état initial de l'application « Gestion des conférences », toute l'interface est rendue en une seule page (`app.html`) et la barre de navigation (`Navbar`) simule un changement de page avec une propriété locale `active`, une méthode `select(item)` et des liens `<a href="#">` accompagnés de `$event.preventDefault()`.

Cette approche présente plusieurs limites critiques :

1. **L'URL ne reflète pas le contenu affiché** : quelle que soit la section consultée, l'adresse du navigateur reste figée sur `/` (ou `/#`).
2. **Liens non partageables et non favorisables** : impossible d'envoyer à un collègue l'URL directe d'une conférence précise ou de la page d'inscription.
3. **Le rechargement (`F5`) ramène toujours à l'état initial** : comme l'état de navigation n'est stocké qu'en mémoire dans une variable TypeScript, rafraîchir le navigateur fait perdre la vue courante.
4. **Boutons Précédent / Suivant du navigateur cassés** : aucune entrée n'est ajoutée à l'historique du navigateur (`History API`), empêchant la navigation naturelle entre les vues.
5. **Code non maintenable et couplage fort** : afficher de nouvelles vues sans routeur oblige à multiplier les `@if` dans le composant racine (`App`) et à charger tous les composants dès le démarrage.

---

## 2. Comment le Router Angular résout chaque limite

Angular fournit `@angular/router` pour gérer une **Single Page Application (SPA)** tout en conservant le comportement naturel d'un site multi-pages :

- **Configuration des routes (`Routes` + `provideRouter`)** : associe chaque chemin d'URL (ex. `/conferences`, `/profile`) à un composant précis. L'URL reflète désormais fidèlement l'écran affiché, rendant les liens partageables et résistants au `F5`.
- **`<router-outlet />`** : zone dynamique dans le gabarit racine (`app.html`) où Angular injecte et détruit automatiquement le composant correspondant à l'URL active, tout en gardant les éléments fixes (`Header`, `Navbar`, `Footer`).
- **`routerLink` (directive `RouterLink`)** : remplace `href="#"` et `select()`. Elle intercepte le clic côté client, met à jour l'historique du navigateur sans recharger toute la page, et permet aux boutons Précédent / Suivant de fonctionner normalement.
- **`routerLinkActive`** : remplace la variable manuelle `active` en appliquant automatiquement la classe CSS `.active` sur le lien correspondant à l'URL courante.
