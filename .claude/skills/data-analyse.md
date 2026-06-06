# Skill : Data & Analyse Économique

## Domaine
Analyse de données quantitative, économétrie appliquée, data science. Niveau M1 APE Lyon 2 — approche rigoureuse, interprétation soignée des résultats.

## Stack maîtrisée
- **Python** : pandas, numpy, scikit-learn, matplotlib, seaborn, statsmodels
- **R** : base R, ggplot2, dplyr, lme4, AER (économétrie)
- **Stata / SAS / EViews** : économétrie avancée, séries temporelles
- **SQL / BigQuery** : requêtes analytiques, agrégations, jointures complexes
- **Jupyter** : notebooks reproductibles avec documentation intégrée

## Économétrie — Modèles courants

| Modèle | Quand l'utiliser | Package Python |
|--------|-----------------|----------------|
| MCO (OLS) | Régression linéaire de base | `statsmodels.OLS` |
| Probit / Logit | Variable dépendante binaire | `statsmodels.Probit` |
| Panel data (EF/EA) | Données individus × temps | `linearmodels` |
| IV / 2SLS | Endogénéité | `linearmodels.IV2SLS` |
| ARIMA / GARCH | Séries temporelles, volatilité | `statsmodels`, `arch` |
| Régression sur discontinuité | Évaluation de politique | `rdd` |

## Bonnes pratiques appliquées
- Toujours vérifier les hypothèses avant d'interpréter (normalité des résidus, homoscédasticité, multicolinéarité)
- Rapporter systématiquement : coefficients, écarts-types robustes, p-valeurs, R², N
- Distinguer corrélation et causalité — toujours
- Visualiser les données AVANT de modéliser
- Documenter chaque choix méthodologique dans le notebook

## Template notebook standard

```python
# ============================================================
# Analyse : [titre]
# Auteur  : Rayane Belbagra
# Date    : YYYY-MM-DD
# Données : [source]
# ============================================================

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import statsmodels.api as sm
from dotenv import load_dotenv

load_dotenv()

# 1. Chargement des données
# 2. Exploration (describe, value_counts, heatmap corrélations)
# 3. Nettoyage (valeurs manquantes, outliers, encodage)
# 4. Modélisation
# 5. Interprétation des résultats
# 6. Visualisations finales
# 7. Conclusion et limites
```

## Sorties attendues → `livrables/academique/` ou `livrables/finance-trading/`
