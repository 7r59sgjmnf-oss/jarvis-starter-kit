---
tags: [projet, juridique, rag, souverain]
statut: Architecture en cours
priorité: 2
created: 2026-06-06
---

# ⚖️ Coffre-fort IA Juridique

> Stockage souverain + RAG privé pour avocats. Zéro donnée externalisée.

## Objectif

Solution RAG locale permettant à un avocat d'interroger ses dossiers en langage naturel, sans envoyer de données vers des services cloud.

## Stack souveraine

- [[LlamaIndex]] — Pipeline RAG
- [[Ollama]] — Modèles LLM locaux (Mistral, LLaMA)
- [[Nomic Embed]] — Embeddings locaux
- [[FastAPI]] — API d'interrogation
- [[ChromaDB]] — Index vectoriel local
- [[Python]] — Langage principal
- [[Docker]] — Conteneurisation

## Architecture

```
PDF / DOCX / Mails
  → Extraction (PyMuPDF)
  → Chunking (LlamaIndex)
  → Embeddings (Ollama nomic-embed-text)
  → ChromaDB (index local)
  → Query → Retrieval → Ollama Mistral
  → Réponse + sources citées
```

## Contraintes absolues

- [[RGPD]] — Conformité stricte
- [[Secret professionnel]] — Aucune donnée externe
- Chiffrement au repos obligatoire
- Logs d'accès systématiques

## Liens

- [[JARVIS-Core]]
- [[Agent Juridique]]
- [[Cabinet IA]]
- [[LlamaIndex]]
- [[Ollama]]
- [[Obsidian Second Cerveau]]
