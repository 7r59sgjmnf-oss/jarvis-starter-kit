---
tags: [projet, juridique, mvp]
statut: MVP URGENT
priorité: 1
created: 2026-06-06
---

# 🤖 Agent Automation Juridique

> Workflow n8n complet pour secrétariat juridique automatisé.

## Objectif

Automatiser l'intake client, la génération de documents et le suivi des dossiers pour un cabinet d'avocats.

## Stack

- [[n8n]] — Orchestration workflow
- [[Tally]] — Formulaire intake client
- [[Notion]] — Création fiche + base dossiers
- [[Google Drive]] — Stockage documents
- [[Claude API]] — Résumé IA + génération docs
- [[Python]] — Scripts d'extraction OCR

## MVP immédiat

```
Tally (formulaire 7 champs)
  → n8n webhook
    → Notion (fiche client)
    → Google Drive (dossier)
    → Email confirmation
    → Résumé IA dossier
```

## Modules complets

1. Intake client → fiche automatique
2. Génération documents types (courriers, contrats)
3. Suivi échéances + rappels
4. Extraction infos depuis PDF ([[OCR NLP]])
5. Résumé IA + checklist pièces

## Contraintes

- [[RGPD]] — Données clients sensibles
- [[Secret professionnel]] — Aucune fuite externe

## Liens

- [[JARVIS-Core]]
- [[Cabinet IA]]
- [[Coffre-fort IA]]
- [[Roadmap Globale]]
