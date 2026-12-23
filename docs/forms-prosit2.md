# Formulaires, Prosit 2 — Construire un formulaire valide

Code : `src/app/features/conferences/conference-form/`

## 1. Champs et contraintes

| Champ | Contraintes |
|---|---|
| `title` | obligatoire, 3 à 80 caractères |
| `description` | obligatoire, 10 à 300 caractères |
| `category` | obligatoire, choisie dans une liste |
| `place` | obligatoire, au moins 2 caractères |
| `date` | obligatoire, dans le futur |
| `maxParticipants` | obligatoire, entier, au moins 1 |
| `nbParticipants` | obligatoire, entier, au moins 0, et **pas plus que `maxParticipants`** |

- `id` n'est pas dans le formulaire : c'est le backend qui le génère.
- `category` et `nbParticipants` ont été ajoutés aux champs du contexte car ils font partie des attributs d'une conférence.
- Les longueurs minimales ne comptent pas les espaces de début et de fin : `"   "` est refusé.
- En modification, la date déjà enregistrée reste acceptée même si elle est passée.

## 2. Rôle de chaque élément

| Élément | Rôle ici |
|---|---|
| `FormGroup` | Regroupe les 7 contrôles |
| `FormControl` | Représente un champ, avec sa valeur initiale et ses validateurs |
| `Validators.*` | Règles standard d'Angular |
| `trimmedMinLength`, `integer`, `futureDate` | Validateurs personnalisés d'un champ |
| `capacity` | Validateur de **groupe** : il compare deux champs |
| `[formGroup]` / `formControlName` | Relient le HTML au modèle |
| `(ngSubmit)` | Appelle `submit()` |
| `input()` / `output()` | Reçoivent la conférence à modifier / transmettent la conférence saisie |

## 3. Messages d'erreur

`errorOf(nom)` renvoie le message de la première erreur du champ. Il ne s'affiche qu'après une saisie (`dirty`) ou un passage dans le champ (`touched`), pour ne pas montrer des erreurs dès l'ouverture.

## 4. Récupérer les données

`submit()` lit `form.getRawValue()`, construit un objet `Conference` (textes nettoyés, `date` convertie en `Date`), puis l'émet avec `save`. La page `ConferenceEditor` le transmet au service.

## 5. Questions centrales

**Comment construire le formulaire avec `FormControl` et `FormGroup` ?** On crée un `FormControl` par champ, on les réunit dans un `FormGroup`, puis on relie le tout au HTML avec `[formGroup]` et `formControlName`.

**Comment Angular valide-t-il avant l'envoi ?** À chaque changement, il exécute les validateurs de chaque contrôle puis ceux du groupe. Un validateur renvoie `null` (correct) ou un objet d'erreurs. Tant qu'une erreur existe, `form.status` vaut `INVALID` et le bouton reste désactivé.
