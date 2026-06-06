---
tags: [concept, micro, contrats, principal-agent]
type: concept
matière: Microéconomie — Théorie des contrats
source: TER Rayane Belbagra 2024-2025
---

# Concept — Théorie des contrats

## Objet

> Analyse comment concevoir des **mécanismes incitatifs** adaptés pour limiter les comportements déviants et assurer un équilibre entre **partage du risque** et **incitation à l'effort** en présence d'asymétrie d'information.

## Deux grandes branches

### 1. Sélection adverse (information cachée sur le type)
- Se produit **avant** le contrat
- Le principal ne connaît pas le type de l'agent
- Solution : **menu de contrats** (screening, révélation du type)

### 2. Aléa moral (information cachée sur l'action)
- Se produit **après** le contrat
- Le principal ne peut pas observer l'effort de l'agent
- Solution : **contrat incitatif** (lier la récompense aux résultats)

→ Voir [[Concept-Alea-Moral]]

## Structure du problème principal-agent

```
Principal (firme, assureur, État)
    ↓ propose un contrat
Agent (employé, assuré, prestataire)
    ↓ accepte ou refuse (PC)
    ↓ choisit son niveau d'effort (IC)
```

## Contraintes fondamentales

### Contrainte de participation (PC)
$$U_{agent}(contrat) \geq \bar{U}$$
L'agent doit obtenir au moins son utilité de réserve (outside option).
→ [[Concept-Contrainte-Participation]]

### Contrainte d'incitation (IC)
$$U(effort\ élevé) \geq U(effort\ faible)$$
L'agent doit préférer fournir l'effort demandé plutôt que de dévier.
→ [[Concept-Contrainte-Incitation]]

## Schémas de rémunération (TER)

| Schéma | Description | Avantage | Limite |
|--------|-------------|----------|--------|
| Salaire fixe | Rémunération indépendante de l'effort | Partage total du risque | Aucune incitation |
| Salaire variable | Lié aux résultats observables | Incitation forte | L'agent supporte le risque |
| Bonus-malus | Prime si bons résultats, pénalité sinon | Équilibre risque/incitation | Coût de mesure |
| Franchise | Agent paie une partie du sinistre | Réduit l'aléa moral | Peut décourager la participation |

## Partage du risque optimal

Trade-off fondamental :
- **Aversion au risque de l'agent** → préfère salaire fixe
- **Nécessité d'incitation** → nécessite part variable

Le contrat optimal = **compromis** entre ces deux forces.

## Liens

- [[Concept-Alea-Moral]]
- [[Concept-Asymetrie-Information]]
- [[Modele-Principal-Agent]]
- [[TER-Alea-Moral-Fraude]]
