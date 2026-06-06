---
tags: [article, microeconometrie, biens-publics, experimentale, tobit]
type: article
auteurs: Bardsley, N. & Moffatt, P.
année: 2007
titre: The Experimetrics of Public Goods — Inferring Motivations from Contributions
revue: Theory and Decision
source: BELBAGRA_RETAKE_MICRO.pdf
---

# Article — Bardsley & Moffatt (2007)

## Référence complète

> Bardsley, N., & Moffatt, P. (2007). *The Experimetrics of Public Goods: Inferring Motivations from Contributions*. Theory and Decision.

## Question de recherche

**Comment identifier rigoureusement les motivations individuelles (altruisme, réciprocité, stratégie, erreur) derrière les contributions dans les jeux de biens publics, alors que les contributions observées masquent une hétérogénéité motivationnelle ?**

---

## Contexte : le jeu de biens publics

### Paramètres

| Paramètre | Valeur |
|-----------|--------|
| Dotation initiale | 10 jetons/participant |
| Mécanisme | Contributions doublées, réparties entre 7 membres |
| Structure | Décisions séquentielles avec observation |

### Problème fondamental

Un même choix de contribution peut venir de motivations **diamétralement opposées** :

> Ex : ne pas contribuer = égoïsme pur **OU** réciprocateur déçu par les autres

---

## Innovation : le protocole CIL

**Conditional Information Lottery (CIL)** — avancée expérimentale majeure.

- Permet l'**apprentissage individuel** du jeu
- **Exclut** l'apprentissage social (pas d'observation des autres)
- **Évite toute tromperie** expérimentale (protocole éthique)
- Contrôle expérimental du "comportement des autres" → identification des motivations sans biais

---

## Les 4 types comportementaux identifiés

| Type | Comportement | Équation variable latente |
|------|-------------|--------------------------|
| **Réciprocateur** | Contribue + si les autres contribuent | $Y^* = f(MED_t, TSK_t) + \varepsilon$ — dépend positivement de la médiane des contributions précédentes |
| **Stratège égoïste** | Contribue + en position précoce, - en position tardive | $Y^* = f(K_i) + \varepsilon$ — dépend du nombre d'agents suivants $K_i$ |
| **Altruiste** | Contribue de façon constante indépendamment du contexte | $Y^* = \alpha + \varepsilon$ — constante |
| **Passager clandestin** | Ne contribue jamais (free-rider pur) | $Y^* = 0 + \varepsilon$ |

---

## Modèle économétrique : Tobit à mélange fini

### Innovation par rapport aux études antérieures

| Étude | Limite |
|-------|--------|
| Palfrey & Prisbrey (1997) | Traite uniquement les erreurs aléatoires |
| Fehr & Gächter (2000) | Focus exclusif sur la réciprocité |
| **Bardsley & Moffatt (2007)** | **Identifie simultanément les 3 dimensions** |

### Architecture du modèle

$$\mathcal{L} = \prod_{i=1}^{N} \sum_{k \in \{R,S,A,F\}} \pi_k \cdot \mathcal{L}_k^{Tobit}(Y_i | X_i, \beta_k, \epsilon)$$

- **13 paramètres** estimés simultanément par MLE
- 4 équations comportementales ($\beta_R, \beta_S, \beta_A, \beta_F$)
- Probabilités de mélange ($\pi_k$) avec $\sum \pi_k = 1$
- Terme de tremble $\epsilon$ (décroissant avec l'expérience TSK)

### Traitement de la censure

Tobit à deux limites sur $[0, 10]$ :
$$Y_{it} = \max(0, \min(10, Y^*_{it}))$$

→ Évite le biais des MCO standard sur variables dépendantes limitées

---

## Contribution principale

> Premier modèle à résoudre l'*elision problem* : isoler simultanément les motivations, la censure des données et le bruit décisionnel dans **une seule estimation**.

---

## Questions d'oral potentielles

1. Pourquoi les MCO sont biaisés sur données censurées ? → voir [[Modele-Tobit]]
2. Quelle est l'intuition du terme de tremble ? → erreurs décroissantes avec l'expérience
3. Comment le protocole CIL évite-t-il l'apprentissage social ?
4. Qu'est-ce qu'un mélange fini et pourquoi c'est mieux qu'un modèle homogène ?
5. Quelle est la différence entre réciprocateur et stratège ?

---

## Liens

- [[Cours-Microeconometrie-Tobit]]
- [[Modele-MLE]]
- [[Modele-Tobit]]
- [[TER-Alea-Moral-Fraude]]
- [[Concept-Biens-Publics]]
