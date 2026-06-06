# Skill : Finance & Trading IA

## Domaine
Analyse financière quantitative et systèmes de trading algorithmique. Phase sandbox et backtest uniquement — aucune exécution réelle sans validation complète.

## Stack
- **Python** : pandas, numpy, yfinance, vectorbt, backtrader
- **OpenRouter** : agents IA (analyse fondamentale, technique, macro)
- **Dash / Streamlit** : dashboards de visualisation
- **IBKR API** : Interactive Brokers (sandbox uniquement pour l'instant)
- **Docker** : isolation des environnements de backtest

## Types d'analyses

### Analyse technique
- Moyennes mobiles (SMA, EMA), RSI, MACD, Bollinger Bands
- Détection de patterns (supports/résistances, figures chartistes)
- Backtesting sur données historiques (Yahoo Finance)

### Analyse fondamentale (via LLM)
- Synthèse de rapports financiers (10-K, résultats trimestriels)
- Scoring de valorisation (P/E, P/B, EV/EBITDA)
- Analyse sectorielle et macro

### Analyse macro
- Corrélation taux / marchés actions
- Impact des décisions de banques centrales
- Indicateurs avancés (ISM, PMI, courbe des taux)

## Architecture agent trading (sur papier)

```
Données marché (Yahoo Finance / IBKR)
    ↓
Agent Analyse Technique (OpenRouter)
Agent Analyse Fondamentale (OpenRouter)
Agent Analyse Macro (OpenRouter)
    ↓
Agent Synthèse → Signal (BUY / SELL / HOLD + conviction %)
    ↓
[SANDBOX] Simulation de l'ordre
    ↓
Dashboard performance (Dash)
```

## Règles absolues
- ⚠️ Sandbox et backtest UNIQUEMENT jusqu'à validation complète
- Jamais d'argent réel sans : backtesting > 2 ans, drawdown max défini, stop-loss systématique
- Logger toutes les décisions des agents avec justification
- Séparer clairement les environnements sandbox / paper / live

## Template backtest minimal

```python
import yfinance as yf
import pandas as pd

# Télécharger les données
data = yf.download("SPY", start="2020-01-01", end="2026-01-01")

# Stratégie simple : croisement de moyennes mobiles
data["SMA20"] = data["Close"].rolling(20).mean()
data["SMA50"] = data["Close"].rolling(50).mean()
data["signal"] = (data["SMA20"] > data["SMA50"]).astype(int)

# Calcul des rendements
data["returns"] = data["Close"].pct_change()
data["strategy_returns"] = data["signal"].shift(1) * data["returns"]

# Métriques
sharpe = data["strategy_returns"].mean() / data["strategy_returns"].std() * (252 ** 0.5)
print(f"Sharpe ratio : {sharpe:.2f}")
print(f"Rendement total : {data['strategy_returns'].sum():.2%}")
```

## Sorties attendues → `livrables/finance-trading/`
