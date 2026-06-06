---
tags: [jarvis, tech, architecture]
created: 2026-06-06
---

# 🏗️ Architecture JARVIS

> Stack technique complète de l'assistant IA.

## Backend

- [[FastAPI]] — Serveur WebSocket + routes
- [[Claude API]] — Intelligence via tool_use
- [[Python]] — Langage principal

## Frontend

- [[React Framer Motion]] — UI animée
- Vite — Build tool
- CSS Variables — Design system

## Outils macOS connectés

- `open_application` — Ouvre n'importe quelle app
- `search_web` — Google / Perplexity / GitHub
- `get_system_info` — CPU, RAM, disque
- `run_terminal` — Commandes whitelistées
- `create_note` — Crée des fichiers
- `notify` — Notifications macOS

## Phase 2 — RAG Obsidian

```
[[Obsidian Second Cerveau]] (vault .md)
  → [[LlamaIndex]] indexation
  → [[Ollama]] + [[Nomic Embed]] embeddings
  → ChromaDB local
  → [[JARVIS-Core]] → réponses enrichies
```

## Liens

- [[JARVIS-Core]]
- [[Obsidian Second Cerveau]]
- [[Coffre-fort IA]]
