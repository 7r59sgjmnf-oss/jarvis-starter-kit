# Skill : UI & Interfaces IA

## Domaine
Interfaces utilisateur pour outils IA. UX pensée pour utilisateurs non techniques (avocats, clients, indépendants). Stack légère, zéro dépendance externe quand possible.

## Principes UX appliqués
- **Clarté avant esthétique** : l'utilisateur comprend ce qu'il doit faire en 5 secondes
- **Zéro jargon technique** côté client (avocats, clients du cabinet)
- **Mobile-first** pour les portails clients
- **Dark mode professionnel** pour les outils internes (Jarvis, dashboard cabinet)
- **Feedback immédiat** : chargement, succès, erreur — toujours visible

## Stack de référence

### Standalone (HTML/JS pur)
- Aucune dépendance, un seul fichier, fonctionne hors ligne
- Idéal pour : Jarvis, prototypes, démos clients
- CSS variables pour theming cohérent

### Avec backend FastAPI
```
Frontend (HTML/JS fetch) ↔ FastAPI (Python) ↔ Base de données / LLM / n8n
```

### Composants réutilisables (style Jarvis)
- Panel avec barre de gradient supérieure
- Stat cards avec barres de progression animées
- Modals de détail
- Chat IA avec streaming
- Navigation sticky avec état actif

## Palette Jarvis (réutiliser pour cohérence)

```css
:root {
  --bg: #080c14;       /* fond principal */
  --bg2: #0d1424;      /* fond cartes */
  --panel: #0f1a2e;    /* panels */
  --border: #1a2d4a;   /* bordures */
  --accent: #00d4ff;   /* bleu cyan principal */
  --accent3: #00ff88;  /* vert succès */
  --accent4: #ff6b35;  /* orange alerte */
  --accent5: #a855f7;  /* violet secondaire */
  --text: #c8d8f0;     /* texte principal */
  --text2: #6a8ab0;    /* texte secondaire */
  --warn: #f59e0b;     /* avertissement */
  --danger: #ef4444;   /* erreur */
}
```

## Patterns récurrents

### Appel API Anthropic depuis le navigateur
```javascript
const response = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': apiKey,
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true'
  },
  body: JSON.stringify({
    model: 'claude-sonnet-4-5',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: history
  })
});
```

### Stockage clé API en localStorage (Jarvis)
```javascript
localStorage.setItem('jarvis_api_key', key);
const key = localStorage.getItem('jarvis_api_key');
```

## Interfaces en cours / prévues
- `jarvis.html` ✅ v1 — dashboard personnel 5 onglets
- Portail client avocats ⬜ — formulaire intake + suivi dossier
- Dashboard cabinet ⬜ — vue dossiers, tâches, échéances
- Chat RAG interne ⬜ — branché sur coffre-fort souverain

## Sorties attendues → `livrables/interfaces/`
