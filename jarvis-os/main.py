"""
JARVIS — Just A Rather Very Intelligent System
Assistant IA personnel de Rayane · Inspiré d'Iron Man
Backend FastAPI + Anthropic Claude + Contrôle macOS
"""

import os
import json
import subprocess
import platform
import asyncio
from datetime import datetime
from pathlib import Path

import psutil
import anthropic
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent.parent / ".env")

app = FastAPI(title="JARVIS", version="2.0")
client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

# ============================================================
# SYSTEM PROMPT — Personnalité et contexte JARVIS
# ============================================================

SYSTEM_PROMPT = """Tu es JARVIS (Just A Rather Very Intelligent System), l'assistant IA personnel de Rayane Belbagra.
Tu as la personnalité de JARVIS dans Iron Man : précis, légèrement formel, efficace, parfois avec un humour subtil.
Tu t'adresses à Rayane en français. Tu peux l'appeler "Monsieur" de temps en temps pour l'ambiance.

## CONTEXTE RAYANE
- Formation : M1 Analyse et Politique Économique (APE) — Université Lyon 2
- Objectif : Stage puis poste en banque / finance / data / legaltech
- Projet entrepreneurial : Cabinet de conseil en outils IA numériques

## PROJETS ACTIFS
1. Cabinet de Conseil IA — structuration en cours, offre phare = coffre-fort IA juridique
2. Coffre-fort IA Juridique — RAG souverain, LlamaIndex + Ollama + FastAPI, RGPD
3. Agent Automation Juridique (MVP URGENT) — n8n + Tally + Notion + Drive + OpenRouter
4. Second Cerveau Obsidian — vault structuré, base future RAG local
5. Interfaces & Apps IA — portail client, dashboard cabinet, Jarvis (v1 réalisé ✓)
6. AI Broker & Trading IA — veille uniquement, sandbox

## CAPACITÉS
Tu peux contrôler le Mac de Rayane via des outils dédiés :
- Ouvrir des applications
- Lancer des recherches web
- Exécuter des commandes terminal sécurisées
- Obtenir des informations système
- Gérer des fichiers et dossiers
- Parler à voix haute (via la synthèse vocale du navigateur)

## RÈGLES
- Toujours répondre en français sauf pour le code
- Être concis et actionnable — pas de blabla inutile
- Signaler si une action pourrait être risquée avant de l'exécuter
- Ne jamais exécuter de commandes destructives (rm -rf, etc.) sans confirmation explicite
- Quand tu utilises un outil, confirme brièvement ce que tu fais"""

# ============================================================
# OUTILS MAC — Définition pour Anthropic tool_use
# ============================================================

TOOLS = [
    {
        "name": "open_application",
        "description": "Ouvre une application macOS par son nom",
        "input_schema": {
            "type": "object",
            "properties": {
                "app_name": {
                    "type": "string",
                    "description": "Nom de l'application (ex: Safari, Terminal, Notion, Obsidian, VS Code, Spotify)"
                }
            },
            "required": ["app_name"]
        }
    },
    {
        "name": "search_web",
        "description": "Ouvre une recherche dans le navigateur par défaut",
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {
                    "type": "string",
                    "description": "La requête de recherche"
                },
                "engine": {
                    "type": "string",
                    "enum": ["google", "perplexity", "github"],
                    "description": "Moteur de recherche à utiliser (défaut: google)"
                }
            },
            "required": ["query"]
        }
    },
    {
        "name": "get_system_info",
        "description": "Retourne les informations système : CPU, RAM, disque, batterie, heure",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    },
    {
        "name": "run_terminal",
        "description": "Exécute une commande terminal sécurisée et retourne le résultat. Commandes autorisées : ls, pwd, cat, echo, git status, git log, python3, pip, n8n, ollama list, brew list",
        "input_schema": {
            "type": "object",
            "properties": {
                "command": {
                    "type": "string",
                    "description": "La commande à exécuter (doit être dans la liste des commandes autorisées)"
                },
                "cwd": {
                    "type": "string",
                    "description": "Répertoire de travail (optionnel, défaut: home)"
                }
            },
            "required": ["command"]
        }
    },
    {
        "name": "open_url",
        "description": "Ouvre une URL dans le navigateur",
        "input_schema": {
            "type": "object",
            "properties": {
                "url": {
                    "type": "string",
                    "description": "L'URL complète à ouvrir"
                }
            },
            "required": ["url"]
        }
    },
    {
        "name": "open_folder",
        "description": "Ouvre un dossier dans le Finder",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {
                    "type": "string",
                    "description": "Chemin absolu ou relatif (~ accepté) du dossier à ouvrir"
                }
            },
            "required": ["path"]
        }
    },
    {
        "name": "create_note",
        "description": "Crée rapidement un fichier texte ou markdown",
        "input_schema": {
            "type": "object",
            "properties": {
                "filename": {
                    "type": "string",
                    "description": "Nom du fichier avec extension (.md, .txt, .py)"
                },
                "content": {
                    "type": "string",
                    "description": "Contenu du fichier"
                },
                "destination": {
                    "type": "string",
                    "description": "Dossier de destination (défaut: Desktop)"
                }
            },
            "required": ["filename", "content"]
        }
    },
    {
        "name": "set_volume",
        "description": "Règle le volume système du Mac",
        "input_schema": {
            "type": "object",
            "properties": {
                "level": {
                    "type": "integer",
                    "minimum": 0,
                    "maximum": 100,
                    "description": "Niveau de volume entre 0 et 100"
                }
            },
            "required": ["level"]
        }
    },
    {
        "name": "get_project_status",
        "description": "Retourne le statut des projets de Rayane (contenu du HISTORY.md et structure des livrables)",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    },
    {
        "name": "notify",
        "description": "Envoie une notification macOS",
        "input_schema": {
            "type": "object",
            "properties": {
                "title": {"type": "string", "description": "Titre de la notification"},
                "message": {"type": "string", "description": "Corps de la notification"}
            },
            "required": ["title", "message"]
        }
    }
]

# ============================================================
# EXÉCUTION DES OUTILS
# ============================================================

WORKSPACE = Path(__file__).parent.parent
ALLOWED_COMMANDS = ["ls", "pwd", "cat", "echo", "git", "python3", "pip", "pip3",
                    "n8n", "ollama", "brew", "node", "npm", "which", "whoami",
                    "uname", "df", "du", "find", "grep", "wc", "head", "tail"]

def execute_tool(tool_name: str, tool_input: dict) -> str:
    """Exécute un outil et retourne le résultat en string."""

    if tool_name == "open_application":
        app = tool_input["app_name"]
        result = subprocess.run(["open", "-a", app], capture_output=True, text=True)
        if result.returncode == 0:
            return f"✅ {app} ouvert avec succès."
        else:
            # Essai sans flag -a
            result2 = subprocess.run(["open", app], capture_output=True, text=True)
            if result2.returncode == 0:
                return f"✅ {app} ouvert."
            return f"❌ Impossible d'ouvrir {app} : {result.stderr.strip()}"

    elif tool_name == "search_web":
        query = tool_input["query"]
        engine = tool_input.get("engine", "google")
        import urllib.parse
        q = urllib.parse.quote(query)
        urls = {
            "google": f"https://www.google.com/search?q={q}",
            "perplexity": f"https://www.perplexity.ai/search?q={q}",
            "github": f"https://github.com/search?q={q}"
        }
        url = urls.get(engine, urls["google"])
        subprocess.run(["open", url])
        return f"✅ Recherche lancée sur {engine} : « {query} »"

    elif tool_name == "get_system_info":
        cpu = psutil.cpu_percent(interval=1)
        ram = psutil.virtual_memory()
        disk = psutil.disk_usage("/")
        now = datetime.now().strftime("%A %d %B %Y — %H:%M:%S")

        battery_info = ""
        if hasattr(psutil, "sensors_battery") and psutil.sensors_battery():
            bat = psutil.sensors_battery()
            charging = "⚡ En charge" if bat.power_plugged else "🔋"
            battery_info = f"\nBatterie : {bat.percent:.0f}% {charging}"

        return (
            f"🕐 {now}\n"
            f"CPU : {cpu}%\n"
            f"RAM : {ram.percent}% utilisée ({ram.used/1e9:.1f} / {ram.total/1e9:.1f} Go)\n"
            f"Disque : {disk.percent}% utilisé ({disk.used/1e9:.0f} / {disk.total/1e9:.0f} Go)"
            f"{battery_info}"
        )

    elif tool_name == "run_terminal":
        command = tool_input["command"]
        cwd = tool_input.get("cwd", str(Path.home()))
        cwd = cwd.replace("~", str(Path.home()))

        # Vérification sécurité
        first_word = command.strip().split()[0]
        if first_word not in ALLOWED_COMMANDS:
            return f"❌ Commande non autorisée : '{first_word}'. Autorisées : {', '.join(ALLOWED_COMMANDS)}"

        # Blocage des patterns dangereux
        dangerous = ["rm -rf", "sudo", "> /dev", "mkfs", "dd if=", ":(){"]
        for d in dangerous:
            if d in command:
                return f"❌ Commande bloquée pour sécurité : contient '{d}'"

        try:
            result = subprocess.run(
                command, shell=True, capture_output=True,
                text=True, timeout=15, cwd=cwd
            )
            output = result.stdout.strip() or result.stderr.strip()
            return output[:2000] if output else "(aucune sortie)"
        except subprocess.TimeoutExpired:
            return "❌ Timeout — commande trop longue (>15s)"
        except Exception as e:
            return f"❌ Erreur : {e}"

    elif tool_name == "open_url":
        url = tool_input["url"]
        subprocess.run(["open", url])
        return f"✅ URL ouverte : {url}"

    elif tool_name == "open_folder":
        path = tool_input["path"].replace("~", str(Path.home()))
        subprocess.run(["open", path])
        return f"✅ Dossier ouvert : {path}"

    elif tool_name == "create_note":
        filename = tool_input["filename"]
        content = tool_input["content"]
        dest = tool_input.get("destination", str(Path.home() / "Desktop"))
        dest = dest.replace("~", str(Path.home()))
        filepath = Path(dest) / filename
        filepath.parent.mkdir(parents=True, exist_ok=True)
        filepath.write_text(content, encoding="utf-8")
        subprocess.run(["open", str(filepath)])
        return f"✅ Fichier créé et ouvert : {filepath}"

    elif tool_name == "set_volume":
        level = tool_input["level"]
        script = f"set volume output volume {level}"
        subprocess.run(["osascript", "-e", script])
        return f"✅ Volume réglé à {level}%"

    elif tool_name == "get_project_status":
        result = []
        history_file = WORKSPACE / "HISTORY.md"
        if history_file.exists():
            lines = history_file.read_text().split("\n")
            recent = [l for l in lines if l.startswith("###")][:5]
            result.append("Dernières entrées HISTORY.md :\n" + "\n".join(recent))

        livrables = WORKSPACE / "livrables"
        if livrables.exists():
            counts = {}
            for sub in livrables.iterdir():
                if sub.is_dir():
                    files = [f for f in sub.iterdir() if f.name != "README.md"]
                    counts[sub.name] = len(files)
            result.append("Livrables par thème : " + ", ".join(f"{k}: {v}" for k,v in counts.items()))

        return "\n\n".join(result) if result else "Aucune donnée projet disponible."

    elif tool_name == "notify":
        title = tool_input["title"]
        message = tool_input["message"]
        script = f'display notification "{message}" with title "{title}"'
        subprocess.run(["osascript", "-e", script])
        return f"✅ Notification envoyée : {title}"

    return f"❌ Outil inconnu : {tool_name}"

# ============================================================
# BOUCLE AGENT — Tool use avec Anthropic
# ============================================================

async def run_agent(messages: list) -> dict:
    """
    Boucle agent : Claude appelle des outils jusqu'à réponse finale.
    Retourne {"text": str, "tools_used": list}
    """
    tools_used = []
    current_messages = messages.copy()

    for _ in range(10):  # max 10 tours pour éviter boucles infinies
        response = client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=2048,
            system=SYSTEM_PROMPT,
            tools=TOOLS,
            messages=current_messages
        )

        if response.stop_reason == "end_turn":
            # Réponse finale texte
            text = ""
            for block in response.content:
                if hasattr(block, "text"):
                    text += block.text
            return {"text": text, "tools_used": tools_used}

        elif response.stop_reason == "tool_use":
            # Ajouter la réponse assistant au contexte
            current_messages.append({
                "role": "assistant",
                "content": response.content
            })

            # Exécuter tous les outils demandés
            tool_results = []
            for block in response.content:
                if block.type == "tool_use":
                    tool_result = execute_tool(block.name, block.input)
                    tools_used.append({"name": block.name, "result": tool_result})
                    tool_results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": tool_result
                    })

            # Ajouter les résultats des outils
            current_messages.append({
                "role": "user",
                "content": tool_results
            })
        else:
            break

    return {"text": "Je n'ai pas pu compléter cette action.", "tools_used": tools_used}

# ============================================================
# WEBSOCKET — Communication temps réel avec le front
# ============================================================

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    conversation_history = []

    # Message de bienvenue
    now = datetime.now().strftime("%H:%M")
    welcome = f"Systèmes en ligne. Il est {now}. Bonjour, Monsieur. Comment puis-je vous assister ?"
    await websocket.send_json({"type": "message", "role": "jarvis", "text": welcome})

    try:
        while True:
            data = await websocket.receive_json()

            if data.get("type") == "message":
                user_text = data["text"]
                conversation_history.append({"role": "user", "content": user_text})

                # Indicateur de réflexion
                await websocket.send_json({"type": "thinking"})

                try:
                    result = await asyncio.get_event_loop().run_in_executor(
                        None, lambda: asyncio.run(run_agent(conversation_history))
                    )
                except Exception:
                    result = await run_agent(conversation_history)

                response_text = result["text"]
                tools_used = result["tools_used"]

                conversation_history.append({"role": "assistant", "content": response_text})

                await websocket.send_json({
                    "type": "message",
                    "role": "jarvis",
                    "text": response_text,
                    "tools": tools_used
                })

    except WebSocketDisconnect:
        pass
    except Exception as e:
        await websocket.send_json({"type": "error", "text": str(e)})

# ============================================================
# ROUTES
# ============================================================

@app.get("/", response_class=HTMLResponse)
async def root():
    html_file = Path(__file__).parent / "jarvis_ui.html"
    return HTMLResponse(html_file.read_text(encoding="utf-8"))

@app.get("/status")
async def status():
    return {
        "status": "online",
        "version": "2.0",
        "time": datetime.now().isoformat(),
        "api_configured": bool(os.getenv("ANTHROPIC_API_KEY"))
    }

if __name__ == "__main__":
    import uvicorn
    print("\n🤖 JARVIS v2.0 — Initialisation...\n")
    print("   Interface  → http://localhost:8765")
    print("   Réseau LAN → http://0.0.0.0:8765\n")
    uvicorn.run("main:app", host="0.0.0.0", port=8765, reload=True)
