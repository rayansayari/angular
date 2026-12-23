# Formulaires, Prosit 1 — Découvrir les Reactive Forms

## 1. Qu'est-ce qu'un Reactive Form ?

Un formulaire dont le **modèle est déclaré dans le TypeScript**. Le gabarit HTML ne fait que relier ses champs à ce modèle. La valeur, la validité et l'état de chaque champ sont donc lisibles et modifiables depuis le code.

## 2. Les éléments qui le construisent

| Élément | Rôle |
|---|---|
| `FormControl` | Un champ : sa valeur, ses erreurs, son état (`touched`, `dirty`, `valid`) |
| `FormGroup` | Un ensemble de contrôles ; il est valide si tous ses contrôles le sont |
| `FormArray` | Une liste de contrôles de taille variable (ex. plusieurs intervenants) |
| `FormBuilder` | Raccourci facultatif pour écrire les éléments ci-dessus |
| `Validators` | Règles prêtes à l'emploi (`required`, `min`, `maxLength`...) |
| `ReactiveFormsModule` | Fournit `[formGroup]` et `formControlName` au gabarit |

## 3. Reactive Forms ou Template Driven Forms ?

| | Reactive | Template Driven |
|---|---|---|
| Modèle | Déclaré dans le TypeScript | Créé par Angular à partir du HTML (`ngModel`) |
| Validation | Fonctions TypeScript | Attributs et directives HTML |
| Typage | Formulaire typé | Pas de typage du formulaire |
| Tests | Possibles sans afficher le HTML | Nécessitent le rendu du gabarit |
| Règles entre champs | Un validateur sur le `FormGroup` | Une directive à écrire |
| Convient à | Formulaires complexes ou réutilisés | Petits formulaires simples |

## 4. Choix pour le projet

Nous choisissons les **Reactive Forms** : les données sont manipulées en TypeScript, plusieurs champs sont validés et le même formulaire sert à l'ajout et à la modification. `ConferenceForm` est ainsi utilisé par `/conferences/new` et `/conferences/:id/edit`.

Le formulaire de contact et l'inscription, courts et utilisés une seule fois, restent en Template Driven.

## 5. Question centrale

**Pourquoi les Reactive Forms sont-ils adaptés aux formulaires complexes ?** Parce que la structure, les règles et l'état sont réunis au même endroit, dans du code typé. On peut lier des champs entre eux, préremplir, réutiliser et tester le formulaire sans multiplier la logique dans le HTML.
