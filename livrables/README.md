# 📦 livrables/ — Organisation des outputs JARVIS

Tout ce que JARVIS produit pour toi atterrit ici.  
Les inputs (documents que tu fournis) vont dans `context/import/`.  
Les outputs (ce que JARVIS produit) vont dans `livrables/`.

---

## 🗂️ Structure

```
livrables/
├── cabinet-ia/        → Livrables pour le cabinet de conseil IA (offres, fiches, pitchs, POC)
├── legaltech/         → Coffre-fort IA + Agent juridique (specs, workflows, scripts n8n)
├── applications/      → Scripts Python, automatisations, outils CLI, APIs
├── interfaces/        → Dashboards, portail client, Jarvis, HTML/JS
├── finance-trading/   → Analyses financières, backtests, scripts trading IA
└── academique/        → Travaux M1 : mémoires, analyses éco, papers, présentations
```

---

## 📐 Convention de nommage

```
AAAA-MM-JJ_nom-du-livrable_v1.ext
```

**Exemples :**
```
2026-06-06_fiche-positionnement-cabinet_v1.md
2026-06-10_workflow-intake-juridique_v2.json
2026-07-01_backtest-momentum-strategy_v1.py
2026-06-15_portail-client-avocat_v1.html
```

**Règles :**
- Toujours en minuscules, tirets pour les espaces
- Toujours versionné (`_v1`, `_v2`…) — ne pas écraser un livrable existant
- Toujours daté en préfixe pour trier chronologiquement
- Extension explicite (`.md`, `.py`, `.html`, `.json`, `.pdf`…)

---

## 🔄 Flux de travail

```
Tu fournis un document         →   context/import/mon-document.pdf
JARVIS produit un livrable     →   livrables/cabinet-ia/2026-06-06_offre-service_v1.md
Tu valides et archives         →   garder le fichier, incrémenter la version si modifié
```

---

## ❌ Ce qui ne va PAS ici

- Clés API, tokens, mots de passe → `.env` (racine du workspace, jamais committé)
- Documents sources / inputs → `context/import/`
- Code source de projets complets → créer un dossier projet dédié avec son propre Git
