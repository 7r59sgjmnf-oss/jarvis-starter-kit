---
tags: [cours, microeconometrie, tobit, mle, panel]
type: cours
matière: Microéconométrie
tuteur: Adam ZYLBERSZTEJN
année: 2024-2025
source: BELBAGRA_RETAKE_MICRO.pdf
---

# Cours — Microéconométrie · Modèle Tobit & MLE

## Contexte du retake

Application au jeu de biens publics (Bardsley & Moffatt 2007) — identifier les motivations comportementales dans un cadre expérimental avec **données censurées**.

---

## Problème central : la censure des données

Dans les expériences de biens publics, la contribution est **bornée** entre 0 et l'endowment (ex : 0-10 jetons).

**Conséquence** : utiliser les MCO standard crée un biais car :
- MCO suppose que Y peut prendre n'importe quelle valeur
- Ici Y est limité → les résidus ne sont pas normaux → estimateurs biaisés et non convergents

→ **Solution : modèle Tobit**

---

## Modèle Tobit à deux limites

### Variable latente

$$Y^*_{it} = X_{it}\beta + \varepsilon_{it}, \quad \varepsilon_{it} \sim \mathcal{N}(0, \sigma^2)$$

### Variable observée

$$Y_{it} = \begin{cases} 0 & \text{si } Y^*_{it} \leq 0 \\ Y^*_{it} & \text{si } 0 < Y^*_{it} < 10 \\ 10 & \text{si } Y^*_{it} \geq 10 \end{cases}$$

> [!tip] Intuition
> On observe la "vraie" décision seulement dans l'intérieur. Aux bornes, on sait juste que la variable latente dépasse les limites.

---

## Estimation par Maximum de Vraisemblance (MLE)

### Principe général

Maximiser la **log-vraisemblance** du modèle :

$$\hat{\theta}_{MLE} = \arg\max_\theta \sum_{i=1}^{n} \ln \mathcal{L}(\theta | Y_i, X_i)$$

### Propriétés asymptotiques du MLE

| Propriété | Description |
|-----------|-------------|
| **Consistance** | $\hat{\theta} \xrightarrow{p} \theta_0$ quand $n \to \infty$ |
| **Normalité asymptotique** | $\sqrt{n}(\hat{\theta} - \theta_0) \xrightarrow{d} \mathcal{N}(0, I(\theta_0)^{-1})$ |
| **Efficacité** | Atteint la borne de Cramér-Rao |

### Matrice Hessienne et écarts-types

$$\widehat{Var}(\hat{\theta}) = \left[-\frac{\partial^2 \ln \mathcal{L}}{\partial \theta \partial \theta'}\right]^{-1}$$

Les **écarts-types des estimateurs** sont obtenus via la racine de la diagonale de cette matrice.

---

## Modèle à mélange fini (Finite Mixture Model)

### Pourquoi ?

L'**hétérogénéité motivationnelle non observable** : un même choix (ne pas contribuer) peut venir de :
- Un égoïste pur
- Un réciprocateur déçu
- Une erreur aléatoire (tremble)

→ On ne peut pas les distinguer sans modèle dédié.

### Architecture

Le modèle de Bardsley & Moffatt (2007) identifie **4 types comportementaux** via des équations distinctes pour chaque type + une probabilité de mélange $\pi_k$ :

$$\mathcal{L} = \prod_{i} \sum_{k=1}^{K} \pi_k f_k(Y_i | X_i, \beta_k)$$

Avec $K=4$ types et $\sum_k \pi_k = 1$.

→ Voir [[Article-Bardsley-Moffatt-2007]] pour les 4 types détaillés.

---

## Terme de "tremble" (trembling hand)

Paramètre $\epsilon$ qui capture les **erreurs décisionnelles aléatoires** :
- Hypothèse : certains agents font des choix "irrationnels" avec probabilité $\epsilon$
- $\epsilon$ **décroît avec l'expérience** (les agents apprennent)
- Sans ce paramètre : sur-identification des types purs

---

## Défis méthodologiques traités

| Défi | Solution |
|------|---------|
| Censure des données (0-10) | Tobit à deux limites |
| Hétérogénéité motivationnelle non observable | Mélange fini |
| Erreurs décisionnelles (bruit expérimental) | Terme de tremble $\epsilon$ |

---

## Liens

- [[Article-Bardsley-Moffatt-2007]]
- [[Modele-MLE]]
- [[Modele-Tobit]]
- [[Concept-Heterogeneite-Non-Observable]]
- [[TER-Alea-Moral-Fraude]]
