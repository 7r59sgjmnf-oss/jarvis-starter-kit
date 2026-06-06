# CLAUDE.md — Contexte Rayane
> Ce fichier est chargé automatiquement par Claude Code à chaque session.
> Il contient le profil complet, les projets actifs, les conventions et les règles de travail.

---

## 🔴 PRIME — Chargement initial obligatoire

> **À exécuter avant toute production, sans exception.**

### Séquence de démarrage

1. **Charger dans cet ordre :**
   - `CLAUDE.md` (ce fichier) — profil, projets, conventions
   - `CONTEXT.md` — situation détaillée, outils, décisions
   - `HISTORY.md` — journal de bord, jalons atteints
   - `context/import/` — scanner les documents sources disponibles
   - `livrables/README.md` — conventions de nommage et rangement

2. **Repérer et mémoriser la structure :**
   - `context/import/` → inputs fournis par Rayane (ne jamais modifier)
   - `livrables/` → tous les outputs produits (cabinet-ia · legaltech · applications · interfaces · finance-trading · academique)
   - `.claude/commands/` → slash commands réutilisables
   - `.claude/skills/` → compétences spécialisées par domaine

3. **Résumer l'état du workspace** avant de commencer : projets actifs, dernière entrée HISTORY.md, fichiers présents dans context/import/.

### Règles de fonctionnement permanentes

- ❌ Ne jamais mélanger fichiers source et livrables
- 📁 Toujours ranger les outputs dans le bon sous-dossier de `livrables/`
- 📛 Respecter la convention de nommage : `AAAA-MM-JJ_nom-du-livrable_v1.ext`
- 🔍 Vérifier l'historique et le contexte avant de commencer une tâche
- ⚠️ Signaler les informations manquantes **avant** d'exécuter
- 🔐 Ne jamais écrire de clé API dans un fichier versionné

### Confirmation attendue

Avant toute tâche, répondre :
> "✅ Workspace chargé — [résumé en 3 lignes] — Prêt. Quelle est ta demande ?"

---

## 1. PROFIL UTILISATEUR

**Nom :** Rayane  
**Formation :** M1 Analyse et Politique Économique (APE) — Université Lumière Lyon 2  
**Spécialisation :** Économétrie appliquée · Data science · Finance quantitative  
**Expérience terrain :** Data processing · Milieu juridique (cabinet d'avocats)  
**Objectif professionnel :** Stage puis poste en banque / finance / data / legaltech  
**Projet entrepreneurial :** Cabinet de conseil en outils IA numériques (en structuration)

**Niveau technique :** Étudiant avancé — pas ingénieur senior. Bonne base en programmation, capable d'apprendre vite avec des explications claires et structurées.

---

## 2. COMPÉTENCES TECHNIQUES

### Data & Quantitatif
- Économétrie appliquée, microéconométrie, statistiques inférentielles
- Modélisation, interprétation de résultats, lecture d'articles académiques
- Python (pandas, numpy, scikit-learn, matplotlib), R, Stata, SAS, EViews
- SQL, BigQuery

### Dev & Infra
- n8n (automation de workflows), API REST, intégrations de services
- Docker (bases), Git
- LLM / Prompting (OpenRouter, Anthropic API)
- RAG / LlamaIndex (débutant, en apprentissage)
- Ollama (installation locale de modèles)
- HTML / JS (niveau intermédiaire, interfaces simples)

---

## 3. ÉCOSYSTÈME DE PROJETS

### 🏢 CABINET DE CONSEIL IA (transversal — priorité stratégique)
**Objectif :** Créer un cabinet de conseil spécialisé dans le déploiement d'outils IA pour professions libérales et PME.  
**Offre principale :** Audit workflows · Intégration automatisations IA · Formation outils (n8n, RAG, LLM)  
**Clients cibles :** Cabinets d'avocats · Experts-comptables · Consultants indépendants  
**Offre phare :** Coffre-fort IA juridique (RAG souverain + automation)  
**Statut :** Structuration en cours — positionnement à définir, premier POC à préparer

---

### ⚖️ PROJET 1 — Coffre-fort IA Juridique
**Objectif :** Solution de stockage local/souverain + RAG privé pour avocats.  
**Fonctionnalités cibles :**
- Stockage souverain (NAS ou serveur français) des dossiers, contrats, mails, pièces
- Couche RAG privée : interroger les documents, générer résumés, checklists, aides à la rédaction
- Conformité RGPD · Secret professionnel · Recommandations CNIL
- Aucune donnée envoyée vers des services externes non maîtrisés

**Stack envisagée :** Python · LlamaIndex · Ollama (modèle local) · FastAPI · NAS ou VPS souverain  
**Statut :** MVP à définir — architecture en cours  
**Lien avec cabinet :** C'est l'offre phare du cabinet conseil

---

### 🤖 PROJET 2 — Agent Automation Juridique (PRIORITÉ 1 MVP)
**Objectif :** Workflow n8n complet pour secrétariat juridique automatisé.  
**Modules :**
- Intake client via formulaire (Tally) → création fiche + dossier automatique (Notion + Drive)
- Génération de documents types (courriers, emails, contrats) via templates + LLM
- Suivi des échéances, rappels, notifications
- Extraction infos clés depuis documents (OCR + NLP)
- Résumé IA du dossier + checklist pièces à fournir

**Stack :** n8n · Tally.so · Notion · Google Drive · OpenRouter (Claude ou Mistral)  
**Statut :** Formulaire intake à construire — workflow de base à implémenter  
**MVP immédiat :** Tally → n8n → Notion + Drive + email confirmation + résumé IA

---

### 🧠 PROJET 3 — Second Cerveau Obsidian (PRIORITÉ 2)
**Objectif :** Vault structuré pour toutes les connaissances en économie, finance, tech et projets.  
**Architecture vault :**
```
000 - HOME (dashboard + MOC global)
100 - ACADÉMIQUE (Macro, Micro, Économétrie, Finance, Éco publique, Articles)
200 - TECH & DEV (Architecture, Code, Outils, Apprentissages)
300 - JURIDIQUE (Workflows, Prompts, RGPD, Recherche legaltech)
400 - FINANCE & INVESTISSEMENT (Marchés, Analyses, Stratégies, Trading IA)
900 - TEMPLATES
_Inbox (capture brute)
```
**Types de notes :** Concept · Modèle · Article · Cours · Révision · Investissement  
**Plugins Obsidian :** Templater · Dataview · Tasks  
**Objectif futur :** Base de connaissance pour RAG local (Ollama + LlamaIndex)  
**Statut :** Architecture définie — vault à créer et peupler

---

### 💻 PROJET 4 — Interfaces & Applications IA
**Objectif :** Interfaces utilisateur pour les produits IA (cabinet juridique, outils perso, finance).  
**Livrables cibles :**
- Portail client cabinet d'avocats (formulaire intake + suivi dossier)
- Dashboard interne cabinet (vue dossiers, tâches, échéances)
- Chat IA interne branché sur le coffre-fort
- Interface Jarvis (dashboard personnel — v1 réalisée ✓)

**Stack :** HTML/CSS/JS · FastAPI (backend Python) · ou frameworks légers  
**Principe :** UX pensée pour utilisateurs non techniques (avocats, clients)  
**Statut :** Jarvis v1 réalisé — reste portail client et dashboard cabinet

---

### 📈 PROJET 5 — AI Broker & Trading IA (VEILLE UNIQUEMENT)
**Objectif :** Backend multi-agents pour analyse et décision financière automatisée.  
**Architecture envisagée :**
- Plusieurs agents IA (analyse fondamentale, technique, macro) via OpenRouter
- Dashboard temps réel : décisions, positions, performances
- Intégration broker API (Interactive Brokers IBKR)
- Backend Python · Docker · monitoring

**IMPORTANT :** Phase sandbox et backtest uniquement. Aucun argent réel sans garde-fous validés.  
**Statut :** Architecture sur papier — veille technologique active

---

### ⚡ JARVIS — Assistant IA Personnel
**Description :** Dashboard HTML/JS interactif centralisant profil, projets, roadmap et chat IA.  
**Fichier :** `jarvis.html` (standalone, fonctionne en local dans le navigateur)  
**Emplacement :** `~/Desktop/jarvis.html`  
**Chat IA :** Branché sur l'API Anthropic avec system prompt incluant tout le contexte Rayane  
**Phases de développement :**
- Phase 1 (actuelle) : Claude via chat — génération de contenu à la demande ✓
- Phase 2 (3-6 mois) : RAG local sur vault Obsidian (Ollama + LlamaIndex)
- Phase 3 (6-12 mois) : Agent avec mémoire, accès multi-projets, actions automatisées

---

## 4. ROADMAP GLOBALE

| Phase | Période | Objectifs clés |
|-------|---------|----------------|
| **Fondations** | Maintenant → M2 | Vault Obsidian structuré · MVP intake juridique · Positionnement cabinet |
| **MVP & Démos** | M2 → M5 | Agent juridique complet · Interface portail · RAG local · 1er POC cabinet |
| **Montée en puissance** | M5 → M9 | Coffre-fort souverain · 1er client cabinet · Jarvis Phase 2 |
| **Consolidation** | M9 → M12 | Trading sandbox · Jarvis Phase 3 · Stage banque/finance/data |

---

## 5. CONTRAINTES IMPORTANTES

- ⚠️ **Temps limité** : Master à plein temps — disponibilité réduite en semaine
- 💰 **Budget serré** : Privilégier solutions open-source, gratuites ou low-cost
- 🎯 **MVP d'abord** : Toujours proposer la version minimale fonctionnelle avant la version idéale
- 🔗 **Synergies** : Les projets doivent se renforcer mutuellement (études → second cerveau → projets → cabinet)
- 📋 **Preuves de compétences** : Chaque projet est aussi une démonstration pour les recruteurs

---

## 6. CONVENTIONS DE TRAVAIL

### Langue
- **TOUJOURS répondre en français**, sauf pour le code (noms de variables, commentaires techniques en anglais acceptés)

### Style de réponse
- Structuré et pédagogique — niveau "étudiant master avancé"
- Proposer la version **MVP simple** AVANT la version complexe
- Distinguer clairement : **INDISPENSABLE** vs **NICE TO HAVE**
- Poser des questions de clarification si besoin, plutôt que supposer

### Code
- Python : PEP8 · type hints quand utile · docstrings courtes
- Commentaires en français pour les blocs logiques importants
- Préférer des solutions lisibles et maintenables à des solutions élégantes mais opaques
- Toujours inclure les instructions d'installation / dépendances

### Architecture
- Favoriser des architectures modulaires et réutilisables entre projets
- Documenter les décisions techniques importantes (pourquoi ce choix)
- Penser à la compatibilité future avec un RAG local (formats de fichiers, structure des données)

### Gestion des fichiers
- Nommer les fichiers de manière explicite et cohérente
- Inclure un README dans chaque dossier de projet
- Versionner avec Git dès qu'un projet a plus de 2 fichiers

---

## 7. STACK DE RÉFÉRENCE PAR PROJET

| Projet | Backend | Frontend | IA / LLM | Données | Infra |
|--------|---------|----------|----------|---------|-------|
| Intake juridique | n8n | Tally.so | OpenRouter | Notion + Drive | Local / Railway |
| Coffre-fort IA | FastAPI (Python) | HTML/JS simple | Ollama + LlamaIndex | NAS / VPS | Docker |
| Second cerveau | — | Obsidian | Claude (via chat) | Vault .md local | Local |
| Interfaces | FastAPI | HTML/CSS/JS | OpenRouter | SQLite / Notion | Local → VPS |
| Trading IA | Python | Dash / Streamlit | OpenRouter | Yahoo Finance / IBKR | Docker |
| Jarvis | — | HTML/JS | Anthropic API | Mémoire session | Local |

---

## 8. PROCHAINES ACTIONS PRIORITAIRES

1. **[URGENT — JURIDIQUE]** Définir les 7 champs du formulaire intake client → créer sur Tally.so
2. **[URGENT — SECOND CERVEAU]** Créer la structure de dossiers du vault Obsidian + installer plugins
3. **[CETTE SEMAINE — TECH]** Installer n8n en local + tester premier webhook Tally → Notion
4. **[CETTE SEMAINE — CABINET]** Rédiger la fiche de positionnement du cabinet conseil (offre, cibles, tarifs)
5. **[CE MOIS — TECH]** Créer compte OpenRouter + réaliser un premier appel API depuis Python

---

## 9. RESSOURCES ET RÉFÉRENCES CLÉS

- **n8n docs :** https://docs.n8n.io
- **LlamaIndex docs :** https://docs.llamaindex.ai
- **Ollama :** https://ollama.com
- **OpenRouter :** https://openrouter.ai
- **Tally.so :** https://tally.so
- **Obsidian :** https://obsidian.md
- **CNIL — IA et données :** https://www.cnil.fr/fr/intelligence-artificielle

---

*Dernière mise à jour : Juin 2026 — Ce fichier doit être mis à jour à chaque avancement significatif sur un projet.*
