# 📦 INSTALL — Modules & Outils · Jarvis Starter Kit

Guide d'installation de tous les outils utilisés dans l'écosystème Rayane.  
Ordre conseillé : installe dans l'ordre des sections.

---

## 1. 🛠️ Prérequis système

### Homebrew (gestionnaire de paquets macOS)
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Node.js (pour Claude Code)
```bash
brew install node
node --version   # vérifier : >= 18
```

### Python 3.11+
```bash
brew install python@3.11
python3 --version   # vérifier
```

### Git
```bash
brew install git
git --version
```

---

## 2. 🤖 Claude Code (CLI officiel Anthropic)

```bash
npm install -g @anthropic-ai/claude-code
claude --version
```

**Configurer le contexte global :**
```bash
cp CLAUDE.md ~/.claude/CLAUDE.md
```

**Lancer Claude Code dans un projet :**
```bash
cd mon-projet/
claude
```

---

## 3. 🐍 Python — Modules Data & IA

### Environnement virtuel (recommandé pour chaque projet)
```bash
python3 -m venv .venv
source .venv/bin/activate      # Mac/Linux
# .venv\Scripts\activate       # Windows
```

### Modules Data science
```bash
pip install pandas numpy scikit-learn matplotlib seaborn
pip install jupyterlab          # notebooks interactifs
```

### Modules IA / LLM
```bash
pip install anthropic            # API Anthropic (Claude)
pip install openai               # compatible OpenRouter
pip install llama-index          # RAG + indexation documents
pip install llama-index-llms-ollama   # connecteur Ollama local
pip install llama-index-embeddings-ollama
```

### Modules API / Backend
```bash
pip install fastapi uvicorn      # API REST
pip install python-dotenv        # gestion des clés API (.env)
pip install httpx requests       # appels HTTP
pip install pytesseract Pillow   # OCR (extraction texte depuis images)
pip install PyMuPDF              # lecture de PDF (fitz)
```

### Fichier requirements.txt complet
```bash
# Générer après installation :
pip freeze > requirements.txt

# Réinstaller dans un nouveau projet :
pip install -r requirements.txt
```

---

## 4. 🦙 Ollama (modèles LLM en local)

```bash
# Installer Ollama
brew install ollama

# Lancer le service
ollama serve

# Télécharger un modèle (dans un autre terminal)
ollama pull mistral          # 7B, bon rapport qualité/taille
ollama pull llama3.2         # Meta, très performant
ollama pull nomic-embed-text # modèle d'embeddings pour RAG

# Tester
ollama run mistral "Bonjour, tu peux m'aider ?"
```

**Test Python :**
```python
import ollama
response = ollama.chat(model='mistral', messages=[
    {'role': 'user', 'content': 'Résume ce texte : ...'}
])
print(response['message']['content'])
```

---

## 5. ⚙️ n8n (automation de workflows)

### Installation locale
```bash
npm install -g n8n
n8n start
# → Ouvrir http://localhost:5678
```

### Avec Docker (recommandé pour la prod)
```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

**Intégrations utiles à configurer dans n8n :**
- Tally.so (webhook)
- Notion (API key)
- Google Drive (OAuth)
- Gmail / SMTP
- OpenRouter (HTTP Request node)

---

## 6. 🐳 Docker

```bash
# Installer Docker Desktop
brew install --cask docker
# → Ouvrir Docker Desktop et le lancer

# Vérifier
docker --version
docker-compose --version
```

---

## 7. 🔑 Gestion des clés API (bonnes pratiques)

### Fichier .env par projet (NE JAMAIS committer)
```bash
# Créer un .env à la racine du projet
touch .env
echo ".env" >> .gitignore
```

**Contenu type du .env :**
```env
ANTHROPIC_API_KEY=sk-ant-api03-...
OPENROUTER_API_KEY=sk-or-...
NOTION_API_KEY=secret_...
GOOGLE_DRIVE_CLIENT_ID=...
```

**Charger dans Python :**
```python
from dotenv import load_dotenv
import os

load_dotenv()
api_key = os.getenv("ANTHROPIC_API_KEY")
```

---

## 8. 📝 Obsidian (Second Cerveau)

1. Télécharger sur https://obsidian.md
2. Créer un nouveau vault dans `~/Documents/second-cerveau/`
3. Installer les plugins communautaires :
   - **Templater** → templates dynamiques
   - **Dataview** → requêtes sur les notes
   - **Tasks** → suivi des tâches

**Structure de dossiers à créer :**
```bash
mkdir -p ~/Documents/second-cerveau/{000-HOME,100-ACADEMIQUE,200-TECH,300-JURIDIQUE,400-FINANCE,900-TEMPLATES,_Inbox}
```

---

## 9. ✅ Vérification finale

```bash
# Tout vérifier d'un coup
echo "=== Versions ===" && \
node --version && \
python3 --version && \
git --version && \
claude --version && \
ollama --version && \
docker --version && \
n8n --version
```

---

## 🆘 Problèmes courants

| Problème | Solution |
|----------|----------|
| `claude: command not found` | `npm install -g @anthropic-ai/claude-code` |
| `ollama: command not found` | `brew install ollama` |
| `pip: command not found` | `python3 -m pip install ...` |
| Port 5678 déjà utilisé (n8n) | `lsof -ti:5678 \| xargs kill` |
| Clé API refusée | Vérifier que la clé commence par `sk-ant-api03-` |

---

*Mis à jour : Juin 2026*
