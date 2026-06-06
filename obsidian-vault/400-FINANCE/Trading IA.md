---
tags: [projet, finance, trading, sandbox]
statut: Veille · Sandbox uniquement
priorité: 4
created: 2026-06-06
---

# 📈 AI Broker & Trading IA

> Backend multi-agents pour analyse financière. Phase sandbox uniquement.

> [!warning] RÈGLE ABSOLUE
> Sandbox et backtest uniquement. Aucun argent réel sans validation complète des garde-fous.

## Architecture envisagée

```
Données marché (Yahoo Finance / IBKR)
  → Agent Analyse Technique  (Claude API)
  → Agent Analyse Fondamentale (Claude API)
  → Agent Analyse Macro (Claude API)
  → Agent Synthèse → Signal (BUY/SELL/HOLD)
  → [SANDBOX] Simulation
  → Dashboard performance (Dash/Streamlit)
```

## Stack

- [[Python]] — Langage principal
- [[Claude API]] via [[OpenRouter]] — Agents IA
- Pandas, yfinance, vectorbt — Data & backtest
- [[FastAPI]] — Backend API
- [[Docker]] — Isolation environnements
- IBKR API — Broker (paper trading)

## Compétences mobilisables

- Économétrie → modèles de prévision
- Finance de marché (cours M1 APE)
- Statistiques inférentielles

## Liens

- [[JARVIS-Core]]
- [[Python]]
- [[FastAPI]]
- [[Docker]]
- [[Roadmap Globale]]
