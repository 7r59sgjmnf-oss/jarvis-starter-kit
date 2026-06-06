# Skill : RAG Souverain — Coffre-fort IA Juridique

## Domaine
Retrieval-Augmented Generation entièrement local. Aucune donnée ne quitte l'infrastructure maîtrisée. Destiné aux professions soumises au secret professionnel.

## Stack
- **Ollama** : serveur de modèles locaux (Mistral, LLaMA 3.2)
- **nomic-embed-text** : modèle d'embeddings local (via Ollama)
- **LlamaIndex** : orchestration RAG (indexation, retrieval, génération)
- **ChromaDB / FAISS** : base vectorielle locale
- **FastAPI** : API REST d'interrogation
- **PyMuPDF (fitz)** : extraction texte depuis PDF
- **Python-docx** : extraction texte depuis .docx

## Architecture type

```
Documents (PDF, DOCX, TXT)
    ↓
Extraction texte (PyMuPDF / python-docx)
    ↓
Chunking (LlamaIndex SentenceSplitter)
    ↓
Embeddings (Ollama nomic-embed-text)
    ↓
Index vectoriel (ChromaDB local)
    ↓
Query → Retrieval → Génération (Ollama Mistral)
    ↓
Réponse + sources citées
```

## Code de base — Pipeline RAG local

```python
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader
from llama_index.llms.ollama import Ollama
from llama_index.embeddings.ollama import OllamaEmbedding
from llama_index.core import Settings

# Configuration modèles locaux
Settings.llm = Ollama(model="mistral", request_timeout=120.0)
Settings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")

# Indexation des documents
documents = SimpleDirectoryReader("dossiers/").load_data()
index = VectorStoreIndex.from_documents(documents)

# Interrogation
query_engine = index.as_query_engine()
response = query_engine.query("Quelles sont les pièces manquantes au dossier Dupont ?")
print(response)
```

## Règles de sécurité appliquées
- Modèle : 100% local (Ollama), aucun appel API externe
- Embeddings : locaux (nomic-embed-text via Ollama)
- Index : stocké localement (ChromaDB dans le dossier du projet)
- API FastAPI : accessible uniquement en localhost ou réseau local
- Authentification : JWT ou clé API locale obligatoire

## Sorties attendues → `livrables/legaltech/` ou `livrables/applications/`
