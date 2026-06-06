# Skill : LegalTech — Automatisation juridique

## Domaine
Workflows d'automatisation pour cabinets d'avocats. Secrétariat juridique IA, gestion de dossiers, génération de documents.

## Stack maîtrisée
- **n8n** : workflows visuels, webhooks, nœuds HTTP, Notion, Google Drive
- **Tally.so** : formulaires avec logique conditionnelle, webhooks natifs
- **OpenRouter** : appels LLM (Claude, Mistral) pour génération et résumé
- **Notion API** : création de pages, bases de données, propriétés
- **Google Drive API** : création de dossiers, upload de fichiers

## Patterns récurrents

### Intake client (MVP)
```
Tally (formulaire) → n8n webhook → Notion (fiche client) + Drive (dossier) + Email (confirmation) + LLM (résumé IA)
```

### Génération de document
```
Template .docx + variables → LLM (complétion) → PDF final → Drive (archivage)
```

### Extraction d'information
```
PDF/image → OCR (pytesseract / PyMuPDF) → LLM (extraction structurée JSON) → Notion (mise à jour fiche)
```

## Contraintes RGPD à appliquer systématiquement
- Données clients : jamais en cloud public non maîtrisé
- Logs d'accès : toujours actifs
- Durée de conservation : à documenter dans chaque workflow
- Chiffrement au repos : obligatoire pour données sensibles
- Base légale de traitement : à identifier pour chaque type de donnée

## Vocabulaire juridique utile
- **Intake** : prise en charge initiale d'un nouveau client/dossier
- **Pièces justificatives** : documents requis pour constituer un dossier
- **Échéance procédurale** : date limite d'une action dans une procédure
- **Acte de procédure** : document officiel déposé dans une procédure
- **Diligences** : ensemble des actions à accomplir pour un dossier

## Sorties attendues → `livrables/legaltech/`
