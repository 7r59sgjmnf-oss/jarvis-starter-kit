# Prompt Design — JARVIS v2
> À coller directement dans Claude (claude.ai ou Claude Code) pour générer la maquette HTML en local.

---

## PROMPT

```
Tu es un designer front-end expert en interfaces IA dark-mode, spécialisé dans les dashboards pour développeurs et knowledge workers.

Je veux que tu génères un fichier HTML unique, autonome (zéro dépendance externe, tout en inline CSS + JS vanille), qui constitue la maquette complète de JARVIS v2 — mon assistant IA personnel de nouvelle génération.

---

## CONTEXTE UTILISATEUR

Je m'appelle Rayane. Je suis étudiant en M1 Économie à Lyon 2, en train de construire un écosystème de projets IA autour de la LegalTech, data finance et automatisation. JARVIS est mon dashboard personnel IA.

**JARVIS v1 (existant) :**
- Dashboard HTML/JS avec 5 onglets : Situation, Projets, Roadmap, Actions, Chat IA
- Chat branché sur l'API Anthropic (Claude Sonnet)
- Design dark-mode : fond #080c14, accent cyan #00d4ff, vert #00ff88, texte #c8d8f0
- Police monospace (SF Mono / Fira Code / Consolas)
- Effet scan-lines, panneaux avec bordure dégradée, barres de progression animées

**JARVIS v2 (à maquetter) :**
Évolution majeure avec 3 nouvelles capacités : mémoire persistante, RAG sur vault Obsidian, et actions automatisées sur les projets.

---

## DESIGN SYSTEM À RESPECTER (cohérence avec v1)

```css
:root {
  --bg: #080c14;
  --bg2: #0d1424;
  --bg3: #111c2e;
  --panel: #0f1a2e;
  --border: #1a2d4a;
  --accent: #00d4ff;
  --accent2: #0088cc;
  --accent3: #00ff88;
  --accent4: #ff6b35;
  --accent5: #a855f7;
  --text: #c8d8f0;
  --text2: #6a8ab0;
  --text3: #3a5a80;
  --warn: #f59e0b;
  --danger: #ef4444;
}
```

Garder : police monospace, scan-lines subtiles, panneaux avec barre dégradée supérieure, stat cards, badges de statut, progress bars animées.

---

## NOUVELLES SECTIONS À INTÉGRER DANS JARVIS v2

### Onglet 1 — SITUATION (existant, à enrichir)
Garder le layout actuel. Ajouter :
- **Indicateur de mémoire active** : bulle en haut à droite indiquant "🧠 Mémoire : 12 entrées · Dernière sync : il y a 2h"
- **Bloc "Dernière session"** : résumé en 3 bullets de ce qui a été fait lors de la dernière session JARVIS (simulé avec du faux contenu)
- **Score de progression hebdomadaire** : mini graphe en barres (7 jours) montrant l'activité sur les projets

### Onglet 2 — PROJETS (existant, à enrichir)
Ajouter sur chaque carte projet :
- Bouton "▶ Lancer" qui simule l'ouverture d'un mode focus sur le projet
- Compteur de notes liées dans le vault Obsidian (ex: "📝 8 notes liées")
- Dernière activité IA sur ce projet (ex: "Dernière action : résumé généré il y a 3j")

### Onglet 3 — MÉMOIRE (nouveau)
Interface de gestion de la mémoire persistante de JARVIS.

Layout : deux colonnes
- **Colonne gauche — Timeline mémoire**
  - Liste chronologique d'entrées de mémoire (faux contenu)
  - Chaque entrée : date · type (décision / apprentissage / contexte / action) · contenu court · tag projet
  - Types avec couleurs : décision (cyan), apprentissage (vert), contexte (violet), action (orange)
  - Bouton "Supprimer" sur hover (icône ✕ discret)
  - Barre de recherche en haut pour filtrer les entrées
  
- **Colonne droite — Panneau de contrôle mémoire**
  - Stat : nombre total d'entrées par type (4 mini stat-cards)
  - Bouton "Ajouter une entrée manuelle" → ouvre un mini formulaire inline (type + contenu + tag projet)
  - Bouton "Purger les entrées > 90 jours"
  - Bouton "Exporter la mémoire (.json)"
  - Section "Mémoire contexte actif" : affiche les 3 dernières entrées injectées dans le prompt système

Faux contenu à afficher (réaliste pour Rayane) :
```
[06/06/2026] [décision] Stack RAG choisie : LlamaIndex + Ollama + nomic-embed-text · #coffre
[05/06/2026] [apprentissage] n8n : les webhooks Tally nécessitent un header Content-Type json · #intake
[04/06/2026] [contexte] Premier contact avocat Lyon intéressé par le coffre-fort IA · #cabinet
[03/06/2026] [action] Vault Obsidian structure créée (000 à 400) · #obsidian
[02/06/2026] [décision] Priorité MVP : intake juridique avant coffre-fort · #global
```

### Onglet 4 — RAG OBSIDIAN (nouveau)
Interface d'interrogation du vault Obsidian via RAG local.

Layout : split vertical 60/40
- **Zone gauche — Chat RAG**
  - Header : "🧠 Vault Obsidian · 247 notes indexées · Ollama mistral · nomic-embed-text"
  - Indicateur de statut Ollama : pastille verte "En ligne" ou rouge "Hors ligne"
  - Historique de conversation (style chat, comme dans Jarvis v1)
  - Faux échanges pré-remplis :
    ```
    Rayane : "Résume ce que j'ai appris sur LlamaIndex ce mois-ci"
    JARVIS : "D'après tes notes du 200-TECH/LlamaIndex/ : [3 bullets réalistes] · Sources : 3 notes · Confiance : 87%"
    
    Rayane : "Quelles sont mes décisions sur le coffre-fort ?"
    JARVIS : "J'ai trouvé 5 notes pertinentes dans 300-JURIDIQUE/ : [contenu] · Sources citées : décision-stack-rag.md, architecture-coffre.md"
    ```
  - Input de chat en bas avec bouton envoi

- **Zone droite — Panneau vault**
  - Arborescence simulée du vault Obsidian (style explorateur de fichiers minimaliste)
  - 000-HOME / 100-ACADEMIQUE / 200-TECH / 300-JURIDIQUE / 400-FINANCE / 900-TEMPLATES / _Inbox
  - Nombre de notes par dossier entre parenthèses
  - Clic sur un dossier = affiche les 3 dernières notes modifiées dans ce dossier
  - Section "Sources citées dans cette session" : liste des notes utilisées dans les réponses RAG

### Onglet 5 — ACTIONS (existant, à enrichir)
Garder la liste cochable. Ajouter :
- Section "Actions suggérées par JARVIS" (séparée des actions manuelles) : 2-3 actions générées par l'IA basées sur la mémoire et le contexte, avec bouton "Accepter" ou "Ignorer"
- Bouton "Générer nouvelles suggestions" avec animation de chargement

### Onglet 6 — CHAT IA (existant, à enrichir)
Garder le chat. Ajouter :
- Toggle "Mode mémoire" : ON/OFF — quand ON, injecte automatiquement les dernières entrées mémoire dans le prompt
- Toggle "Mode RAG" : ON/OFF — quand ON, enrichit chaque réponse avec des extraits du vault Obsidian
- Indicateur des tokens utilisés dans la session (ex: "2 847 / 200 000 tokens")
- Chips de contexte actif sous le header : tags cliquables montrant ce qui est injecté (#mémoire #rag-obsidian #projet-intake)

---

## NOUVEAUX ÉLÉMENTS UI À CRÉER

### Barre de statut système (header enrichi)
Ajouter dans le header, à côté de l'horloge :
- Pastille Ollama : 🟢 Ollama · mistral ou 🔴 Ollama offline
- Pastille mémoire : 🧠 12 entrées
- Pastille vault : 📚 247 notes

### Mode focus projet (overlay)
Quand on clique "▶ Lancer" sur une carte projet :
- Overlay plein écran avec le nom du projet en grand
- Zone de notes rapides (textarea)
- Chronomètre de session (affiché en haut)
- Bouton "Terminer la session" → enregistre une entrée mémoire automatiquement
- Shortcuts : Échap pour fermer

### Notifications JARVIS (coin bas-droit)
Stack de toasts apparaissant en bas à droite :
- Style : fond dark, bordure accent colorée selon le type
- Exemples : "✓ Mémoire sauvegardée", "🔄 Vault re-indexé (247 notes)", "💡 3 nouvelles suggestions disponibles"
- Auto-disparition après 4 secondes

---

## CONTRAINTES TECHNIQUES

- Un seul fichier HTML (tout inline)
- Zéro CDN, zéro framework, zéro import externe
- CSS variables pour le theming (cohérence v1)
- JavaScript vanilla uniquement
- Tous les éléments interactifs doivent fonctionner (onglets, modals, toasts, toggles, cases cochables, explorateur vault)
- Les champs de saisie et boutons doivent avoir des retours visuels (hover, focus, active)
- Responsive : au minimum utilisable sur écran 1200px+
- Le faux contenu doit être réaliste pour Rayane (projets, noms de fichiers, contexte LegalTech/Finance/IA)

---

## LIVRABLE ATTENDU

Un seul bloc de code HTML complet, prêt à être copié dans un fichier `jarvis-v2-mockup.html` et ouvert directement dans le navigateur.

Le fichier doit s'appeler mentalement "JARVIS v2 — Mockup" et afficher dans le titre du navigateur : "JARVIS v2 — Rayane".

Commence directement par le code, sans explication préalable.
```

---

## Instructions d'utilisation

1. **Copier** tout le contenu du bloc de code ci-dessus
2. **Coller** dans [claude.ai](https://claude.ai) (nouveau chat) ou dans Claude Code
3. **Attendre** la génération complète (le fichier fait ~1000-1500 lignes)
4. **Copier** le HTML généré dans un nouveau fichier
5. **Sauvegarder** sous : `livrables/interfaces/2026-06-06_jarvis-v2-mockup_v1.html`
6. **Ouvrir** dans le navigateur

## Commit après génération

```bash
git add livrables/interfaces/2026-06-06_jarvis-v2-mockup_v1.html
git commit -m "ui(jarvis): ajouter maquette Jarvis v2 (mémoire, RAG Obsidian, focus mode)"
```
