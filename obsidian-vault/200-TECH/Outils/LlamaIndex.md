---
tags: [tech, rag, ia]
created: 2026-06-06
---
# 🦙 LlamaIndex

> Framework Python pour construire des pipelines RAG.

## Utilisé dans
- [[Coffre-fort IA]] — Pipeline RAG souverain
- [[Obsidian Second Cerveau]] — Indexation vault futur

## Stack associée
- [[Ollama]] — Modèles locaux
- [[Nomic Embed]] — Embeddings
- [[FastAPI]] — API d'exposition
- [[Python]] — Langage

## Code minimal
```python
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader
from llama_index.llms.ollama import Ollama
from llama_index.embeddings.ollama import OllamaEmbedding
```

## Ressources
- https://docs.llamaindex.ai
