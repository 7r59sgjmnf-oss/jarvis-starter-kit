# 📜 HISTORY — Journal de bord · Rayane x JARVIS
> Trace chronologique de toutes les décisions, livrables et apprentissages importants.  
> À mettre à jour après chaque session de travail significative.  
> Format : date · contexte · décision/livrable · prochaine étape.

---

## 🗓️ Format d'entrée

```
## [DATE] — [THÈME]
**Contexte :** Ce qui m'a amené à cette session
**Fait :** Ce qui a été produit / décidé / appris
**Décision technique :** Choix fait et pourquoi
**Prochaine étape :** Ce qui vient juste après
**Tags :** #projet #outil #apprentissage
```

---

## Juin 2026

---

### [06/06/2026] — Création du Jarvis Starter Kit

**Contexte :** Première session de travail structurée avec Claude Code. Besoin de centraliser tout le contexte, les projets et les outils dans un seul endroit de référence.

**Fait :**
- Création du dashboard `jarvis.html` (standalone HTML/JS) avec 5 onglets : Situation, Projets, Roadmap, Actions, Chat IA
- Création du `CLAUDE.md` global dans `~/.claude/` pour que Claude Code charge automatiquement le contexte Rayane
- Création du dossier `jarvis-starter-kit/` sur le Bureau avec :
  - `jarvis.html` — dashboard interactif
  - `CLAUDE.md` — contexte Claude Code
  - `README.md` — guide démarrage rapide
  - `INSTALL.md` — guide d'installation des modules
  - `CONTEXT.md` — contexte détaillé
  - `HISTORY.md` — ce fichier

**Décision technique :** Dashboard en HTML/JS pur (pas de framework) pour simplicité maximale, zéro dépendance, ouverture directe dans le navigateur.

**Décision clé :** Stocker la clé API Anthropic dans `localStorage` du navigateur pour le chat Jarvis. Jamais committé, jamais envoyé ailleurs qu'à l'API Anthropic.

**Prochaine étape :**
- Ouvrir `jarvis.html` dans le navigateur et tester le chat IA
- Copier `CLAUDE.md` dans `~/.claude/` pour activer le contexte global
- Commencer le formulaire intake sur Tally.so

**Tags :** #jarvis #dashboard #claude-code #setup

---

<!-- TEMPLATE — copier-coller pour chaque nouvelle entrée

### [JJ/MM/AAAA] — [TITRE]

**Contexte :** 
**Fait :** 
**Décision technique :** 
**Prochaine étape :** 
**Tags :** 

-->

---

## À venir (objectifs tracés)

### [ ] Lancement MVP Agent Juridique
- Formulaire Tally.so créé (7 champs intake client)
- Webhook Tally → n8n fonctionnel
- Création automatique fiche Notion + dossier Drive
- Email de confirmation automatique
- Résumé IA du dossier généré par OpenRouter

### [ ] Vault Obsidian créé
- Structure de dossiers 000-400 + _Inbox
- Plugins installés (Templater, Dataview, Tasks)
- Premières notes ajoutées

### [ ] Fiche positionnement cabinet rédigée
- Offre définie
- Cibles identifiées
- Tarifs indicatifs établis
- Premier prospect contacté

### [ ] Premier appel API OpenRouter depuis Python
- Compte créé
- Clé API récupérée
- Script Python de test fonctionnel

### [ ] Jarvis Phase 2
- Ollama installé avec modèle local
- LlamaIndex indexe le vault Obsidian
- Chat Jarvis répond avec sources depuis les notes

---

## 🏆 Jalons atteints

| Date | Jalon | Notes |
|------|-------|-------|
| 06/06/2026 | ✅ Jarvis v1 créé | Dashboard HTML/JS complet, chat IA branché Anthropic |
| 06/06/2026 | ✅ CLAUDE.md global configuré | Chargé automatiquement par Claude Code dans tous les projets |
| — | ⬜ MVP Agent Juridique | |
| — | ⬜ Premier client cabinet | |
| — | ⬜ Stage décroché | |

---

*Ce fichier est ton journal de bord. Note ici tout ce qui compte : décisions, blocages surmontés, apprentissages clés, jalons franchis.*
