#!/bin/bash
# ============================================================
# JARVIS v2.0 — Script de démarrage
# ============================================================

JARVIS_DIR="$(cd "$(dirname "$0")" && pwd)"
WORKSPACE_DIR="$(dirname "$JARVIS_DIR")"
PORT=8765

echo ""
echo "  ┌─────────────────────────────────────────┐"
echo "  │  J A R V I S  v2.0  —  Démarrage...    │"
echo "  └─────────────────────────────────────────┘"
echo ""

# Charger la clé API depuis le .env parent
if [ -f "$WORKSPACE_DIR/.env" ]; then
  export $(grep -v '^#' "$WORKSPACE_DIR/.env" | grep ANTHROPIC_API_KEY | xargs)
  echo "  ✓ Clé API Anthropic chargée"
else
  echo "  ⚠️  .env non trouvé dans $WORKSPACE_DIR"
  echo "     Crée le fichier .env avec ANTHROPIC_API_KEY=sk-ant-..."
fi

if [ -z "$ANTHROPIC_API_KEY" ]; then
  echo "  ❌ ANTHROPIC_API_KEY non définie. JARVIS ne pourra pas répondre."
fi

# Vérifier Python
if ! command -v python3 &>/dev/null; then
  echo "  ❌ Python3 non trouvé. Installe-le avec : brew install python3"
  exit 1
fi
echo "  ✓ Python $(python3 --version | cut -d' ' -f2)"

# Créer venv si inexistant
if [ ! -d "$JARVIS_DIR/.venv" ]; then
  echo ""
  echo "  → Création de l'environnement virtuel..."
  python3 -m venv "$JARVIS_DIR/.venv"
fi

# Activer venv
source "$JARVIS_DIR/.venv/bin/activate"

# Installer/vérifier les dépendances
echo "  → Vérification des dépendances..."
pip install -r "$JARVIS_DIR/requirements.txt" -q --disable-pip-version-check

# IP réseau local
LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "inconnu")

echo ""
echo "  ┌─────────────────────────────────────────┐"
echo "  │  JARVIS est en ligne                    │"
echo "  │                                         │"
echo "  │  Local  → http://localhost:$PORT        │"
echo "  │  Réseau → http://$LOCAL_IP:$PORT        │"
echo "  │                                         │"
echo "  │  Ctrl+C pour arrêter                    │"
echo "  └─────────────────────────────────────────┘"
echo ""

# Ouvrir le navigateur après 1.5s
(sleep 1.5 && open "http://localhost:$PORT") &

# Lancer JARVIS
cd "$JARVIS_DIR"
python3 -m uvicorn main:app --host 0.0.0.0 --port $PORT --reload --log-level warning
