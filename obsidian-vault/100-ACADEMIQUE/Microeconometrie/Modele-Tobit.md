---
tags: [modele, microeconometrie, tobit, censure, mle]
type: modele
matière: Microéconométrie
source: BELBAGRA_RETAKE_MICRO.pdf
---

# Modèle — Tobit (Tobin 1958)

## Problème résolu

Estimer un modèle de régression quand la **variable dépendante est censurée** (bornée inférieurement, supérieurement, ou des deux côtés).

## Pourquoi pas les MCO ?

Si on applique les MCO avec $Y$ censuré :
- Les résidus ne sont **pas normaux** aux bornes
- Les estimateurs sont **biaisés** et **non convergents**
- On sous-estime l'effet des variables explicatives

## Formulation

### Variable latente (non observée)

$$Y^*_i = X_i\beta + \varepsilon_i \quad \varepsilon_i \sim \mathcal{N}(0, \sigma^2)$$

### Tobit censuré à gauche (borne inférieure $= 0$)

$$Y_i = \begin{cases} 0 & \text{si } Y^*_i \leq 0 \\ Y^*_i & \text{si } Y^*_i > 0 \end{cases}$$

### Tobit à deux limites $[a, b]$ (cas Bardsley-Moffatt)

$$Y_i = \begin{cases} a & \text{si } Y^*_i \leq a \\ Y^*_i & \text{si } a < Y^*_i < b \\ b & \text{si } Y^*_i \geq b \end{cases}$$

## Log-vraisemblance du Tobit simple

$$\ln \mathcal{L} = \sum_{Y_i = 0} \ln\Phi\!\left(\frac{-X_i\beta}{\sigma}\right) + \sum_{Y_i > 0} \left[\ln\phi\!\left(\frac{Y_i - X_i\beta}{\sigma}\right) - \ln\sigma\right]$$

Avec $\Phi$ = CDF normale, $\phi$ = PDF normale.

## Effets marginaux

> [!warning] Attention
> Les coefficients $\beta$ ne sont PAS les effets marginaux sur $E[Y_i]$.

**Effet marginal sur la variable observée :**

$$\frac{\partial E[Y_i]}{\partial X_k} = \beta_k \cdot \Phi\!\left(\frac{X_i\beta}{\sigma}\right)$$

Soit $\beta_k$ multiplié par la probabilité de ne pas être censuré.

## Comparaison des modèles

| Modèle | Cas d'usage | Borne |
|--------|------------|-------|
| Tobit simple | Dépenses (≥0) | Gauche |
| Tobit double | Contributions expérimentales [0,10] | Deux côtés |
| Probit/Logit | Variable binaire | — |
| MCO | Variable continue non bornée | — |

## Liens

- [[Cours-Microeconometrie-Tobit]]
- [[Article-Bardsley-Moffatt-2007]]
- [[Modele-MLE]]
- [[Modele-Probit-Logit]]
