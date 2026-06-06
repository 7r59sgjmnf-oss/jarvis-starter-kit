#!/bin/bash
# ============================================================
# JARVIS v2.0 — Démarrage (Backend FastAPI + Frontend React)
# ============================================================

JARVIS_DIR="$(cd "$(dirname "$0")" && pwd)"
WORKSPACE_DIR="$(dirname "$JARVIS_DIR")"
FRONTEND_DIR="$JARVIS_DIR/frontend"
BACKEND_PORT=8765
FRONTEND_PORT=5173

echo ""
echo "  ┌───────────────────────────────────────────────┐"
echo "  │   J A R V I S  v2.0  —  Initialisation...   │"
echo "  └───────────────────────────────────────────────┘"
echo ""

# ── Clé API ──────────────────────────────────────────────────
if [ -f "$WORKSPACE_DIR/.env" ]; then
  export $(grep -v '^#' "$WORKSPACE_DIR/.env" | grep ANTHROPIC_API_KEY | xargs 2>/dev/null)
  echo "  ✓ Clé API Anthropic chargée"
fi
[ -z "$ANTHROPIC_API_KEY" ] && echo "  ⚠️  ANTHROPIC_API_KEY manquante dans .env"

# ── Python / venv ─────────────────────────────────────────────
command -v python3 &>/dev/null || { echo "  ❌ Python3 requis"; exit 1; }
echo "  ✓ Python $(python3 --version | cut -d' ' -f2)"

[ ! -d "$JARVIS_DIR/.venv" ] && python3 -m venv "$JARVIS_DIR/.venv"
source "$JARVIS_DIR/.venv/bin/activate"
pip install -r "$JARVIS_DIR/requirements.txt" -q --disable-pip-version-check
echo "  ✓ Dépendances Python OK"

# ── Node / npm ────────────────────────────────────────────────
if command -v node &>/dev/null; then
  echo "  ✓ Node $(node --version)"
  if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
    echo "  → Installation des packages npm..."
    cd "$FRONTEND_DIR" && npm install --silent
  fi
  FRONTEND_OK=true
else
  echo "  ⚠️  Node.js non trouvé — frontend statique uniquement"
  FRONTEND_OK=false
fi

# ── IP réseau ─────────────────────────────────────────────────
LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "inconnu")

echo ""
echo "  ┌───────────────────────────────────────────────┐"

if [ "$FRONTEND_OK" = true ]; then
  echo "  │  Interface  → http://localhost:$FRONTEND_PORT   │"
  echo "  │  Réseau LAN → http://$LOCAL_IP:$FRONTEND_PORT  │"
  echo "  │  API/WS     → http://localhost:$BACKEND_PORT   │"
else
  echo "  │  Interface  → http://localhost:$BACKEND_PORT   │"
fi

echo "  │                                               │"
echo "  │  Ctrl+C pour tout arrêter                    │"
echo "  └───────────────────────────────────────────────┘"
echo ""

# ── Lancement ────────────────────────────────────────────────
if [ "$FRONTEND_OK" = true ]; then
  # Ouvrir le navigateur sur le frontend Vite (avec HMR)
  (sleep 2.5 && open "http://localhost:$FRONTEND_PORT") &

  # Backend en arrière-plan
  cd "$JARVIS_DIR"
  python3 -m uvicorn main:app --host 0.0.0.0 --port $BACKEND_PORT \
    --reload --log-level warning &
  BACKEND_PID=$!

  # Frontend Vite au premier plan
  cd "$FRONTEND_DIR"
  npm run dev

  # Nettoyage à l'arrêt
  kill $BACKEND_PID 2>/dev/null
else
  # Sans Node : ouvrir le navigateur sur le backend directement
  (sleep 1.5 && open "http://localhost:$BACKEND_PORT") &
  cd "$JARVIS_DIR"
  python3 -m uvicorn main:app --host 0.0.0.0 --port $BACKEND_PORT --reload --log-level warning
fi
