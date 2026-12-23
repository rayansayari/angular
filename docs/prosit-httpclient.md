# Prosit — Exploiter le service HttpClient

## 1. Lancer l'application

Dans deux terminaux :

```bash
npm run server   # json-server : http://localhost:3000/conferences
npm start        # Angular : http://localhost:4200
```

`json-server` enregistre les ajouts, modifications et suppressions dans `db.json`.

## 2. Méthodes de `ConferenceService`

| Méthode | Requête | Utilisée par |
|---|---|---|
| `getAllConferences()` | `GET /conferences` | `ConferenceList`, et `App` au démarrage |
| `addConference(c)` | `POST /conferences` | `/conferences/new` |
| `updateConference(id, c)` | `PUT /conferences/:id` | `/conferences/:id/edit`, et l'inscription |
| `deleteConference(id)` | `DELETE /conferences/:id` | Bouton « Supprimer » (liste et détail) |

## 3. Fonctionnement

1. `provideHttpClient()` (dans `app.config.ts`) configure `HttpClient`.
2. Chaque méthode retourne un **Observable** : la requête ne part qu'au `subscribe()`.
3. `map()` convertit la date reçue (une chaîne en JSON) en objet `Date`.
4. `tap()` recopie la réponse dans le signal `conferences`, que toutes les pages lisent. L'écran se met donc à jour sans recharger.
5. Le signal n'est modifié qu'**après** la réponse du serveur : si la requête échoue, l'écran ne ment pas et un message d'erreur s'affiche.

## 4. Question centrale

**Comment Angular consomme-t-il les fonctionnalités du backend ?** Un service utilise `HttpClient` pour envoyer des requêtes HTTP (GET, POST, PUT, DELETE) aux URL du backend. Il reçoit du JSON sous forme d'Observables, auxquels les composants s'abonnent. Les composants ne connaissent ni les URL ni le protocole : ils appellent seulement le service.
