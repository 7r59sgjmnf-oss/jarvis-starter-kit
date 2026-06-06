# 🤖 JARVIS — Starter Kit · Rayane

Dashboard IA personnel + contexte Claude Code complet.

---

## 📁 Contenu du dossier

```
jarvis-starter-kit/
├── jarvis.html       → Dashboard interactif (ouvrir dans le navigateur)
├── CLAUDE.md         → Contexte complet chargé automatiquement par Claude Code
├── README.md         → Ce fichier
└── INSTALL.md        → Instructions d'installation des modules et outils
```

---

## 🚀 Démarrage rapide

### 1. Ouvrir le dashboard Jarvis
Double-cliquer sur `jarvis.html` → s'ouvre dans ton navigateur.  
Ou via terminal :
```bash
open jarvis.html
```

### 2. Activer le Chat IA
- Aller dans l'onglet **CHAT IA**
- Coller ta clé API Anthropic (`sk-ant-api03-...`)
- La clé est sauvegardée dans `localStorage` (locale, jamais partagée)

### 3. Installer Claude Code (si pas déjà fait)
```bash
npm install -g @anthropic-ai/claude-code
```
Puis dans n'importe quel projet :
```bash
claude
```

### 4. Configurer CLAUDE.md globalement
```bash
cp CLAUDE.md ~/.claude/CLAUDE.md
```
→ Claude Code chargera ton contexte complet automatiquement dans tous tes projets.

---

## 🧭 Navigation Jarvis

| Onglet | Contenu |
|--------|---------|
| SITUATION | Profil, compétences, vue rapide projets, actions urgentes |
| PROJETS | 6 projets cliquables avec détails complets |
| ROADMAP | 4 phases sur 12 mois + contraintes |
| ACTIONS | Liste de tâches cochables avec niveau d'urgence |
| CHAT IA | Claude Sonnet avec contexte Rayane injecté |

---

## 🔑 Obtenir une clé API Anthropic

1. Aller sur https://console.anthropic.com
2. Créer un compte → **API Keys** → **Create Key**
3. Copier la clé `sk-ant-api03-...`
4. La coller dans l'onglet CHAT IA de Jarvis

---

## 📌 Ressources clés

- Claude Code : https://docs.anthropic.com/claude-code
- n8n : https://docs.n8n.io
- LlamaIndex : https://docs.llamaindex.ai
- Ollama : https://ollama.com
- OpenRouter : https://openrouter.ai
- Tally.so : https://tally.so
- Obsidian : https://obsidian.md
