---
tags: [modele, econometrie, mle, estimation]
type: modele
matière: Microéconométrie
source: BELBAGRA_RETAKE_MICRO.pdf
---

# Modèle — Maximum de Vraisemblance (MLE)

## Principe

> Trouver les paramètres $\theta$ qui **maximisent la probabilité d'observer les données** effectivement observées.

$$\hat{\theta}_{MLE} = \arg\max_\theta \mathcal{L}(\theta | Y_1, \ldots, Y_n)$$

## Log-vraisemblance

En pratique, on maximise la **log-vraisemblance** (monotone, plus facile à dériver) :

$$\hat{\theta} = \arg\max_\theta \ell(\theta) = \arg\max_\theta \sum_{i=1}^n \ln f(Y_i | X_i, \theta)$$

## Propriétés asymptotiques

| Propriété | Formule | Interprétation |
|-----------|---------|----------------|
| **Consistance** | $\hat{\theta} \xrightarrow{p} \theta_0$ | Converge vers la vraie valeur quand $n \to \infty$ |
| **Normalité** | $\sqrt{n}(\hat{\theta} - \theta_0) \xrightarrow{d} \mathcal{N}(0, I^{-1}(\theta_0))$ | Distribution asymptotiquement normale |
| **Efficacité** | Atteint la borne de Cramér-Rao | Variance minimale parmi tous les estimateurs non biaisés |

## Information de Fisher & matrice Hessienne

$$I(\theta) = -\mathbb{E}\left[\frac{\partial^2 \ln \mathcal{L}}{\partial \theta \partial \theta'}\right]$$

**En pratique :**
$$\widehat{Var}(\hat{\theta}) = \left[-\frac{\partial^2 \ln \mathcal{L}}{\partial \theta \partial \theta'}\bigg|_{\hat{\theta}}\right]^{-1}$$

→ Les **écarts-types** = racine de la diagonale de cette matrice

## Conditions de régularité (Cramér)

Pour que les propriétés tiennent :
1. Le modèle est correctement spécifié
2. Le domaine de $f$ ne dépend pas de $\theta$
3. La log-vraisemblance est deux fois différentiable
4. La matrice d'information est définie positive

## Comparaison MLE vs MCO

| | MCO | MLE |
|--|-----|-----|
| **Principe** | Minimise les résidus² | Maximise la vraisemblance |
| **Hypothèse clé** | Normalité des erreurs (pour les tests) | Distribution complète spécifiée |
| **Cas particulier** | MLE = MCO si erreurs normales et modèle linéaire | — |
| **Avantage** | Simple, analytique | Général (non-linéaire, censuré, discret) |

> [!tip] Mnémonique
> MCO = "je minimise mes erreurs"
> MLE = "je maximise mes chances d'avoir observé ça"

## Application dans Bardsley-Moffatt

13 paramètres estimés simultanément :
- 4 équations comportementales ($\beta_R, \beta_S, \beta_A, \beta_F$)
- Probabilités de mélange ($\pi_k$)
- Paramètre de tremble $\epsilon$

→ Voir [[Article-Bardsley-Moffatt-2007]] et [[Cours-Microeconometrie-Tobit]]

## Liens

- [[Modele-Tobit]]
- [[Modele-Probit-Logit]]
- [[Cours-Microeconometrie-Tobit]]
