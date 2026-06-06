Génère un message de commit Git pour les modifications en cours dans ce projet.

Convention à respecter : `type(scope): message court en français`

Types disponibles : feat · fix · docs · workflow · data · rag · ui · config · chore · wip
Scopes disponibles : jarvis · intake · coffre · cabinet · obsidian · trading · portail · api · global

Règles :
- Message court : max 72 caractères, impératif présent ("ajouter", "corriger", "mettre à jour")
- Pas de majuscule après les deux-points
- Si plusieurs changements distincts, propose plusieurs commits séparés
- Propose aussi un body optionnel si les changements sont complexes

Format de ta réponse :
```
git commit -m "type(scope): message"
```

Si un body est utile :
```
git commit -m "type(scope): message

- détail 1
- détail 2"
```
