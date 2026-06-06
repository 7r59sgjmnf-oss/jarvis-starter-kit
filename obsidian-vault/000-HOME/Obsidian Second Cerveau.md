---
tags: [projet, knowledge, obsidian]
statut: En cours de création
priorité: 2
created: 2026-06-06
---

# 🧠 Second Cerveau Obsidian

> Vault structuré centralisant toutes les connaissances. Base future pour RAG local JARVIS.

## Structure du vault

```
000-HOME/          ← Dashboard + MOC global
100-ACADEMIQUE/    ← Cours M1 APE (Macro, Micro, Économétrie, Finance)
200-TECH/          ← Architecture, Code, Outils, Apprentissages
300-JURIDIQUE/     ← Workflows, RGPD, LegalTech, Prompts
400-FINANCE/       ← Marchés, Analyses, Trading IA
900-TEMPLATES/     ← Templates Templater
_Inbox/            ← Capture brute
JARVIS/            ← Ce vault lui-même
```

## Plugins installés

- [[Templater]] — Templates dynamiques
- [[Dataview]] — Requêtes sur les notes
- [[Tasks]] — Suivi des tâches
- (futur) Local REST API — Pour [[JARVIS-Core]]

## Connexion future avec JARVIS

```
Obsidian vault (.md)
  → LlamaIndex indexation
  → Ollama embeddings (nomic-embed-text)
  → JARVIS RAG → réponses basées sur tes notes
```

## Liens

- [[JARVIS-Core]]
- [[LlamaIndex]]
- [[Ollama]]
- [[Coffre-fort IA]]
- [[Roadmap Globale]]
