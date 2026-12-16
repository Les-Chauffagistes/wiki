# Wiki des Chauffagistes

Documentation de la pool des Chauffagistes et de son univers, construite avec [Docusaurus](https://docusaurus.io/).

## Développement

```bash
npm ci
npm start          # serveur de dev avec rechargement à chaud
npm run build      # build de production, échoue sur tout lien ou ancre cassé
npm run typecheck
```

## Organisation

| Dossier | Contenu |
|---|---|
| `docs/` | Pages du wiki. L'arborescence donne la barre latérale (`_category_.json` pour le libellé et l'ordre). |
| `blog/` | Nouveautés : annonces et évolutions techniques, servies sur `/nouveautes`. |
| `src/data/constants.ts` | Valeurs citées dans plusieurs pages (URL Stratum, adresses, difficultés, invitations Discord). |
| `static/img/` | Images. |

## Règles de rédaction

- **Pas de valeur en dur** : une URL, un port, une adresse ou une difficulté vient de `src/data/constants.ts`.
- **Invitations Discord** : chaque emplacement du wiki a sa propre invitation, pour mesurer d'où viennent les membres. Ne pas réutiliser celles des sites.
- **Points à vérifier** : laisser un commentaire `{/* TODO(...) */}` dans la page, invisible pour les lecteurs.
- **Admonitions** : le titre se met entre crochets, `:::warning[Titre]`. La forme `:::warning Titre` est rendue comme du texte brut (la CI la refuse).
- **Schémas** en Mermaid (bloc ` ```mermaid `), pour qu'ils restent modifiables dans une PR.
- Toute modification passe par une PR relue (voir `.github/CODEOWNERS`).
