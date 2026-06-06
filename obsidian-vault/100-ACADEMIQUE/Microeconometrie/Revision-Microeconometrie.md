---
tags: [revision, microeconometrie, tobit, mle, biens-publics]
type: revision
matière: Microéconométrie
année: 2024-2025
---

# Révision — Microéconométrie (Retake)

## Questions clés à maîtriser

### Sur le modèle Tobit

- [ ] **Pourquoi les MCO sont biaisés sur données censurées ?**
  → Les résidus ne suivent plus une loi normale aux bornes → estimateurs biaisés et non convergents
  → [[Modele-Tobit]]

- [ ] **Écrire le modèle Tobit à deux limites**
  → Variable latente $Y^* = X\beta + \varepsilon$, observée sur $[a,b]$
  → [[Modele-Tobit]]

- [ ] **Calculer l'effet marginal dans un Tobit**
  → $\partial E[Y]/\partial X_k = \beta_k \cdot \Phi(X\beta/\sigma)$
  → Multiplier par $\Phi$ = probabilité de ne pas être censuré

### Sur le MLE

- [ ] **3 propriétés asymptotiques du MLE**
  → Consistance, normalité asymptotique, efficacité
  → [[Modele-MLE]]

- [ ] **Comment obtenir les écarts-types en MLE ?**
  → Inverser la matrice hessienne de la log-vraisemblance évaluée à $\hat{\theta}$
  → [[Modele-MLE]]

- [ ] **Quand MLE = MCO ?**
  → Quand les erreurs sont normales et le modèle est linéaire

### Sur Bardsley-Moffatt (2007)

- [ ] **Les 4 types comportementaux et leurs patterns**
  → Réciprocateur / Stratège / Altruiste / Passager clandestin
  → [[Article-Bardsley-Moffatt-2007]]

- [ ] **Rôle du terme de tremble $\epsilon$**
  → Capture les erreurs aléatoires, décroît avec l'expérience

- [ ] **Qu'est-ce que le protocole CIL ?**
  → Conditional Information Lottery : apprentissage individuel sans observation des autres

- [ ] **Innovation de Bardsley-Moffatt vs Palfrey & Prisbrey, Fehr & Gächter**
  → Résout simultanément les 3 problèmes : censure + hétérogénéité + bruit

### Sur l'aléa moral (TER)

- [ ] **Définition et conditions d'existence**
  → Post-contractuel + non-observable + intérêts divergents
  → [[Concept-Alea-Moral]]

- [ ] **Différence aléa moral / sélection adverse**
  → Timing (avant/après contrat) + nature (type/action caché)
  → [[Concept-Asymetrie-Information]]

- [ ] **IC et PC — à quoi servent-elles ?**
  → IC : l'agent préfère l'effort. PC : l'agent préfère le contrat à l'outside option
  → [[Concept-Theorie-Contrats]]

---

## Formules à réviser

$$Y^*_i = X_i\beta + \varepsilon_i \quad \text{(variable latente Tobit)}$$

$$\hat{\theta}_{MLE} = \arg\max \sum_i \ln f(Y_i|X_i,\theta)$$

$$\widehat{Var}(\hat{\theta}) = \left[-\frac{\partial^2 \ln\mathcal{L}}{\partial\theta\partial\theta'}\right]^{-1}$$

$$\frac{\partial E[Y_i]}{\partial X_k} = \beta_k \cdot \Phi\!\left(\frac{X_i\beta}{\sigma}\right) \quad \text{(effet marginal Tobit)}$$

---

## Liens

- [[Modele-Tobit]]
- [[Modele-MLE]]
- [[Article-Bardsley-Moffatt-2007]]
- [[Cours-Microeconometrie-Tobit]]
- [[TER-Alea-Moral-Fraude]]
- [[Concept-Alea-Moral]]
