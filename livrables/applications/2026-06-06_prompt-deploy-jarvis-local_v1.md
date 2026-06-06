# Prompt Déploiement — JARVIS Local & Netlify Free
> Coller dans Claude Code (terminal) ou claude.ai pour générer la config complète.

---

## PROMPT

```
Tu es un ingénieur DevOps expert en déploiement d'applications web légères.

Je veux déployer mon dashboard JARVIS (un fichier HTML standalone autonome) de deux façons :
1. En local sur mon Mac, accessible depuis mon réseau local (LAN) sans serveur cloud
2. En option : sur Netlify tier gratuit (sous-domaine .netlify.app, zéro coût)

Je ne veux PAS payer de nom de domaine. Je veux que ça reste simple, maintenable seul.

---

## CONTEXTE TECHNIQUE

**Le projet :**
- Un fichier HTML unique : `jarvis.html` (50+ Ko, tout inline, zéro dépendance externe)
- Pas de backend, pas de build step, pas de Node/npm requis
- Contient un chat IA (appel API Anthropic depuis le navigateur via fetch)
- La clé API Anthropic est stockée dans localStorage côté navigateur

**Mon environnement :**
- Mac (macOS Sonoma)
- Python 3.11+ installé
- Homebrew installé
- Git installé
- Dossier du projet : ~/Desktop/jarvis-starter-kit/
- Fichier principal : ~/Desktop/jarvis-starter-kit/jarvis.html

**Contraintes :**
- Zéro coût (pas d'abonnement, pas de domaine payant)
- Simple à lancer (idéalement une commande ou un double-clic)
- Accessible depuis mon téléphone sur le même WiFi (réseau local)
- Doit pouvoir fonctionner hors connexion internet (sauf le chat IA qui nécessite l'API)
- Ne pas exposer le fichier .env sur internet

---

## CE QUE JE VEUX QUE TU GÉNÈRES

### PARTIE 1 — Serveur local sur réseau LAN

**1.1 Script de lancement rapide**
Génère un fichier `start-jarvis.sh` qui :
- Détecte l'adresse IP locale du Mac (en-tête type 192.168.x.x)
- Lance un serveur HTTP Python sur le port 8080
- Affiche dans le terminal : l'URL localhost ET l'URL réseau local (pour y accéder depuis le téléphone)
- Ouvre automatiquement l'URL dans le navigateur par défaut
- Affiche un message propre au démarrage avec l'heure et le statut

**1.2 Fichier de configuration launchd (optionnel)**
Génère un `.plist` pour macOS LaunchAgent qui :
- Lance automatiquement le serveur JARVIS au démarrage du Mac
- Le maintient actif en arrière-plan
- Écrit les logs dans ~/Library/Logs/jarvis.log
- S'appelle : com.rayane.jarvis

**1.3 Alias shell**
Génère les lignes à ajouter dans ~/.zshrc :
- `jarvis` → lance le serveur et ouvre le navigateur
- `jarvis-stop` → arrête le serveur
- `jarvis-ip` → affiche l'URL réseau local actuelle

**1.4 QR Code terminal**
Génère une commande qui affiche le QR code de l'URL locale dans le terminal (pour scanner depuis le téléphone sans taper l'IP). Utilise qrencode si disponible, sinon curl vers une API QR.

---

### PARTIE 2 — Déploiement Netlify Free (sous-domaine gratuit)

**2.1 Fichier netlify.toml**
Génère un `netlify.toml` configuré pour :
- Servir jarvis.html comme page d'index
- Rediriger toutes les routes vers jarvis.html (SPA fallback)
- Headers de sécurité : CSP permissif (nécessaire pour l'appel API Anthropic depuis le navigateur), X-Frame-Options, X-Content-Type-Options
- Cache-Control adapté (court sur jarvis.html car on le met à jour souvent)

**2.2 Instructions CLI Netlify**
Génère les commandes exactes pour :
- Installer Netlify CLI : `npm install -g netlify-cli`
- Se connecter : `netlify login`
- Déployer manuellement depuis le dossier : `netlify deploy --dir . --prod`
- Obtenir un sous-domaine personnalisé gratuit type `jarvis-rayane.netlify.app`
- Mettre à jour après modification de jarvis.html (une seule commande)

**2.3 Script deploy-netlify.sh**
Génère un script qui :
- Vérifie que netlify-cli est installé
- Copie uniquement les fichiers publics (jarvis.html, .env.example) dans un dossier /dist temporaire
- S'assure que .env n'est JAMAIS inclus dans le déploiement
- Lance le déploiement Netlify
- Affiche l'URL finale après déploiement
- Nettoie le dossier /dist temporaire

---

### PARTIE 3 — Sécurité

**3.1 Protection de la clé API**
Explique et implémente :
- Pourquoi la clé dans localStorage est acceptable pour un usage personnel
- Comment ajouter un mot de passe d'accès simple côté client (pas de backend) pour protéger l'accès si exposé sur Netlify
- Génère une fonction JS `checkPassword()` à intégrer dans jarvis.html qui demande un mot de passe au premier chargement (stocké hashé en localStorage, pas en clair)

**3.2 Fichier _headers Netlify**
Génère un fichier `_headers` pour Netlify avec :
```
/*
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src https://api.anthropic.com; img-src 'self' data:;
```

---

### PARTIE 4 — Mise à jour et workflow Git

**4.1 Workflow de mise à jour local**
Script `update-jarvis.sh` qui :
- Git pull si le projet est sur GitHub
- Recharge le serveur local (kill + restart)
- Affiche confirmation

**4.2 Workflow de mise à jour Netlify**
Commande one-liner pour re-déployer après modif :
```bash
netlify deploy --dir . --prod
```
Et l'alias correspondant dans ~/.zshrc : `jarvis-deploy`

---

## FORMAT DE RÉPONSE ATTENDU

Pour chaque fichier généré :
1. Le nom et le chemin exact du fichier
2. Le contenu complet du fichier dans un bloc de code
3. La commande pour le rendre exécutable si nécessaire (chmod +x)
4. Une ligne expliquant ce que fait ce fichier

À la fin, génère un résumé en tableau :

| Fichier | Rôle | Commande de lancement |
|---------|------|-----------------------|

Commence par PARTIE 1 (serveur local), puis PARTIE 2 (Netlify), puis 3 et 4.
Tout en français. Adapte chaque script à macOS (zsh, open, ifconfig).
```

---

## Instructions d'utilisation

1. **Copier** le prompt ci-dessus (tout le bloc entre les triple backticks)
2. **Coller** dans Claude Code (`claude` dans le terminal, depuis le dossier `jarvis-starter-kit/`)
3. **Récupérer** chaque fichier généré et le placer au bon endroit
4. **Rendre exécutable** les scripts shell :
   ```bash
   chmod +x start-jarvis.sh deploy-netlify.sh update-jarvis.sh
   ```
5. **Tester local** en premier :
   ```bash
   ./start-jarvis.sh
   ```

## Fichiers qui seront générés

```
jarvis-starter-kit/
├── start-jarvis.sh          → lancer le serveur local
├── deploy-netlify.sh        → déployer sur Netlify
├── update-jarvis.sh         → mettre à jour
├── netlify.toml             → config Netlify
├── _headers                 → sécurité Netlify
└── com.rayane.jarvis.plist  → démarrage auto macOS
```

## Commit après génération

```bash
git add start-jarvis.sh deploy-netlify.sh update-jarvis.sh netlify.toml _headers
git commit -m "config(jarvis): ajouter scripts déploiement local et Netlify free"
```

## Comparatif des deux options

| | Local (LAN) | Netlify Free |
|--|-------------|--------------|
| Coût | 0 € | 0 € |
| Domaine | `192.168.x.x:8080` | `jarvis-rayane.netlify.app` |
| Accès extérieur | ❌ réseau local seulement | ✅ internet |
| Hors ligne | ✅ | ❌ |
| Vie privée | ✅ total | ⚠️ fichier public |
| Démarrage auto | ✅ (launchd) | ✅ (toujours en ligne) |
| Mise à jour | 1 commande | 1 commande |

**Recommandation :** Local pour usage quotidien + Netlify pour partager une démo à un prospect.
