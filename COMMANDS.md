# ⚡ COMMANDS — Conventions & Raccourcis · JARVIS Workspace

Référence complète : conventions de commit Git, commandes fréquentes par projet, et slash commands Claude Code personnalisées.

---

## 1. 📝 Convention de commit Git

Format : `type(scope): message court`

### Types de commits

| Type | Usage | Exemple |
|------|-------|---------|
| `feat` | Nouvelle fonctionnalité | `feat(jarvis): ajouter onglet actions` |
| `fix` | Correction de bug | `fix(intake): corriger webhook Tally` |
| `docs` | Documentation uniquement | `docs(cabinet): ajouter fiche positionnement` |
| `workflow` | Workflow n8n / automation | `workflow(intake): pipeline Tally→Notion v2` |
| `data` | Script data / analyse / notebook | `data(trading): backtest momentum Q1 2026` |
| `rag` | RAG, indexation, Ollama | `rag(coffre): indexer vault Obsidian` |
| `ui` | Interface, HTML/CSS/JS | `ui(jarvis): dark mode sidebar` |
| `config` | Config, .env, Docker, deps | `config: ajouter docker-compose n8n` |
| `chore` | Maintenance, renommage, ménage | `chore: réorganiser dossier livrables` |
| `wip` | Work in progress (branche dev) | `wip(trading): agent analyse fondamentale` |

### Scopes disponibles

| Scope | Projet |
|-------|--------|
| `jarvis` | Dashboard JARVIS (jarvis.html) |
| `intake` | Agent Automation Juridique (n8n + Tally) |
| `coffre` | Coffre-fort IA Juridique |
| `cabinet` | Cabinet de conseil IA |
| `obsidian` | Second Cerveau Obsidian |
| `trading` | AI Broker & Trading IA |
| `portail` | Portail client cabinet d'avocats |
| `api` | FastAPI backend |
| `global` | Workspace / config générale |

### Exemples concrets

```bash
git commit -m "feat(intake): créer formulaire Tally 7 champs intake client"
git commit -m "workflow(intake): webhook Tally → création fiche Notion automatique"
git commit -m "docs(cabinet): fiche positionnement offre + cibles + tarifs v1"
git commit -m "rag(coffre): pipeline LlamaIndex sur dossiers juridiques PDF"
git commit -m "ui(jarvis): ajouter modal détail projet avec stack complète"
git commit -m "data(trading): backtest stratégie momentum S&P500 2020-2026"
git commit -m "fix(intake): corriger encodage caractères spéciaux dans email confirmation"
git commit -m "config: ajouter variables Notion et Drive dans .env.example"
```

---

## 2. 🖥️ Commandes fréquentes par projet

### Git — Workflow quotidien

```bash
git status                          # état du dépôt
git add nom-fichier                 # stager un fichier précis
git add livrables/cabinet-ia/       # stager un dossier
git commit -m "type(scope): msg"    # committer
git log --oneline --graph           # historique visuel
git diff                            # voir les modifications non stagées
git stash                           # mettre de côté des modifs temporairement
git stash pop                       # récupérer les modifs mises de côté
```

### Jarvis — Dashboard

```bash
open jarvis.html                    # ouvrir dans le navigateur par défaut
open -a "Google Chrome" jarvis.html # ouvrir dans Chrome
python3 -m http.server 5500         # serveur local → http://localhost:5500
```

### Python — Environnement virtuel

```bash
python3 -m venv .venv               # créer l'environnement
source .venv/bin/activate           # activer (Mac/Linux)
pip install -r requirements.txt     # installer les dépendances
pip freeze > requirements.txt       # sauvegarder les dépendances
deactivate                          # désactiver l'environnement
```

### n8n — Automation juridique

```bash
n8n start                           # lancer n8n → http://localhost:5678
n8n export:workflow --all --output=livrables/legaltech/workflows/
n8n import:workflow --input=fichier.json
```

### Ollama — Modèles locaux

```bash
ollama serve                        # lancer le serveur Ollama
ollama list                         # lister les modèles installés
ollama pull mistral                 # télécharger Mistral 7B
ollama pull nomic-embed-text        # modèle d'embeddings pour RAG
ollama run mistral                  # chat interactif dans le terminal
ollama ps                           # voir les modèles en cours d'exécution
```

### FastAPI — Backend

```bash
uvicorn main:app --reload --port 8000       # lancer l'API en mode dev
uvicorn main:app --host 0.0.0.0 --port 8000 # lancer en prod
# Docs auto → http://localhost:8000/docs
```

### Docker

```bash
docker compose up -d                # lancer les services en arrière-plan
docker compose down                 # arrêter les services
docker compose logs -f              # voir les logs en temps réel
docker ps                           # lister les conteneurs actifs
```

---

## 3. 🤖 Slash Commands Claude Code (/.claude/commands/)

Commandes personnalisées disponibles dans Claude Code avec `/`.

| Commande | Description |
|----------|-------------|
| `/situation` | Résume l'état actuel de tous les projets |
| `/mvp` | Génère le plan MVP du projet en cours |
| `/intake` | Assiste sur le workflow n8n intake juridique |
| `/coffre` | Assiste sur l'architecture du coffre-fort IA |
| `/commit` | Génère un message de commit conventionnel |
| `/livrable` | Crée et range un nouveau livrable |
| `/context` | Affiche le contexte complet Rayane |

> Ces commandes sont définies dans `.claude/commands/` — voir les fichiers `.md` correspondants.

---

## 4. 🔑 Gestion des clés API

```bash
# Charger le .env dans un script Python
from dotenv import load_dotenv
import os
load_dotenv()
key = os.getenv("ANTHROPIC_API_KEY")

# Vérifier qu'une clé est bien chargée
python3 -c "from dotenv import load_dotenv; import os; load_dotenv(); print(os.getenv('ANTHROPIC_API_KEY')[:20])"

# Vérifier que .env n'est pas tracké par git
git check-ignore -v .env            # doit retourner ".gitignore:3:.env"
```

---

## 5. ✅ Checklist avant chaque commit

```
[ ] .env absent du git status
[ ] Pas de clé API dans le code source
[ ] Fichier rangé dans le bon dossier (livrables/ ou context/)
[ ] Nommage respecté : AAAA-MM-JJ_nom_v1.ext
[ ] Message de commit au format type(scope): message
```
