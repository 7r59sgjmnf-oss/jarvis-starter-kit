# 🧠 CONTEXT — Contexte détaillé Rayane
> Fichier de référence complet. Mis à jour manuellement à chaque évolution importante.  
> Utilisé par JARVIS (system prompt) et Claude Code (via CLAUDE.md).

---

## 👤 Identité & Situation actuelle

| Champ | Valeur |
|-------|--------|
| Nom | Rayane Belbagra |
| Formation | M1 Analyse et Politique Économique (APE) |
| École | Université Lumière Lyon 2 |
| Année | 2025-2026 |
| Statut | Étudiant Master à plein temps |
| Ville | Lyon, France |
| Email | rayane.belbagra@gmail.com |

---

## 🎯 Objectifs

### Court terme (6 mois)
- Finaliser le MVP Agent Automation Juridique (n8n)
- Structurer le cabinet de conseil IA (offre, cibles, tarifs)
- Construire le vault Obsidian Second Cerveau
- Décrocher un stage en banque / finance / data / legaltech

### Long terme (12 mois)
- Premier client cabinet de conseil IA
- Coffre-fort IA juridique déployé chez un avocat
- Jarvis Phase 2 (RAG sur Obsidian)
- Poste en finance quantitative ou data science

---

## 🧰 Environnement de travail

| Outil | Usage |
|-------|-------|
| VS Code | Éditeur principal |
| Claude Code | Assistant IA CLI (branché CLAUDE.md) |
| Obsidian | Prise de notes + Second Cerveau |
| n8n | Automation workflows |
| Notion | Gestion de projet |
| Google Drive | Stockage documents |
| GitHub | Versioning code |
| Terminal (zsh) | Commandes, scripts Python |
| Docker Desktop | Conteneurs |

---

## 💡 Contexte décisionnel

### Philosophie de travail
- **MVP first** : toujours la version minimale fonctionnelle avant la version idéale
- **Open-source first** : solutions gratuites ou low-cost privilégiées
- **Synergies** : chaque projet alimente les autres
- **Learn by doing** : apprendre en construisant de vrais projets
- **Preuve de compétence** : chaque livrable = démonstration pour les recruteurs

### Ce qui bloque souvent
- Temps fragmenté (cours, révisions, projets en parallèle)
- Budget limité (pas de serveurs coûteux, pas d'abonnements premium inutiles)
- Tendance à vouloir la version parfaite → se forcer à shipper le MVP

### Ce qui fonctionne bien
- Travailler par blocs de 2-3h concentrés
- Partir d'un cas concret (ex : un avocat réel) pour cadrer les features
- Utiliser Claude Code pour débloquer rapidement les problèmes techniques

---

## 🔐 Données sensibles (ne jamais committer)

- Clés API Anthropic → stocker dans `.env` ou `localStorage` (Jarvis)
- Clés OpenRouter → `.env`
- Tokens Notion, Google Drive → `.env`
- Données clients avocats → jamais en cloud public, uniquement NAS/VPS souverain

---

## 📊 Contexte académique

### Cours M1 APE en cours
- Macroéconomie avancée
- Microéconométrie
- Économie publique
- Finance de marché
- Séminaires de recherche

### Compétences académiques mobilisables dans les projets
- Économétrie → analyse de données cabinet, performance trading IA
- Finance de marché → AI Broker, analyse fondamentale et technique
- Économie publique → conformité RGPD, réglementation LegalTech
- Recherche → veille articles IA, lire des papers sur les LLM

---

## 🤝 Réseau & Opportunités

| Contexte | Détail |
|----------|--------|
| Expérience cabinet d'avocats | Connaissance terrain des workflows juridiques → crédibilité pour le projet LegalTech |
| Réseau Lyon 2 | Étudiants, profs, alumni en finance et data |
| À développer | LinkedIn actif · GitHub public · premiers clients avocats |

---

## 🗂️ Structure des projets sur le Mac

```
~/Desktop/
├── jarvis-starter-kit/     ← CE DOSSIER
│   ├── jarvis.html
│   ├── CLAUDE.md
│   ├── CONTEXT.md
│   ├── HISTORY.md
│   ├── README.md
│   └── INSTALL.md
│
~/Documents/ (à organiser)
├── second-cerveau/         ← Vault Obsidian (à créer)
├── projets/
│   ├── agent-juridique/    ← n8n + Tally + Notion
│   ├── coffre-fort-ia/     ← FastAPI + LlamaIndex
│   └── trading-ia/         ← Python + Docker
│
~/.claude/
└── CLAUDE.md               ← Contexte global Claude Code
```

---

## 🔄 Mise à jour de ce fichier

Ce fichier doit être mis à jour quand :
- Un projet change de statut (ex : MVP lancé, premier client)
- Un nouvel outil est adopté dans le workflow
- Un objectif est atteint ou modifié
- Une nouvelle contrainte apparaît

*Dernière mise à jour : Juin 2026*
