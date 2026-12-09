import os
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv
from flask import Flask, render_template, request
from flask_socketio import SocketIO, emit

APP_DIR = Path(__file__).resolve().parent
SRC_DIR = APP_DIR.parent
ROOT_DIR = SRC_DIR.parent

TEMPLATES_DIR = SRC_DIR / "templates"
STATIC_DIR = APP_DIR / "static"
if not STATIC_DIR.exists(): STATIC_DIR = SRC_DIR / "static"
if not TEMPLATES_DIR.exists(): TEMPLATES_DIR = ROOT_DIR / "templates"

print(f"[Live Brain Chat] templates: {TEMPLATES_DIR} exists={TEMPLATES_DIR.exists()}")
print(f"[Live Brain Chat] static: {STATIC_DIR} exists={STATIC_DIR.exists()}")

load_dotenv(ROOT_DIR / ".env")

app = Flask(__name__, template_folder=str(TEMPLATES_DIR), static_folder=str(STATIC_DIR))
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-only-change-me")
socketio = SocketIO(app, cors_allowed_origins="*", async_mode="threading")
usuarios_online = {}

def agora(): return datetime.now().strftime("%H:%M")

@app.route("/")
def home(): return render_template("index.html")

@app.route("/health")
def health(): return {"status": "ok", "online": len(usuarios_online)}

@socketio.on("connect")
def handle_connect(): print(f"✅ Conectado: {request.sid}")

@socketio.on("disconnect")
def handle_disconnect():
  nome = usuarios_online.pop(request.sid, None)
  if nome:
    emit(
      "message", {"autor": "Sistema", "conteudo": f"{nome} saiu do chat.", 
      "hora": agora(), "tipo": "system"}, broadcast=True
    )
    emit("online_count", {"total": len(usuarios_online)}, broadcast=True)
  print(f"❌ Desconectado: {request.sid} ({nome})")

@socketio.on("join")
def handle_join(data):
  nome = str(data.get("usuario", "")).strip()[:30]
  if not nome: return
  usuarios_online[request.sid] = nome
  emit(
    "message", {"autor": "Sistema", "conteudo": f"{nome} entrou no chat.", 
    "hora": agora(), "tipo": "system"}, broadcast=True
  )
  emit("online_count", {"total": len(usuarios_online)}, broadcast=True)

@socketio.on("message")
def handle_message(data):
  nome = usuarios_online.get(request.sid, "").strip()
  conteudo = str(data.get("conteudo", "")).strip()
  if not nome or not conteudo: return
  conteudo = conteudo[:1000]
  emit("message", {"autor": nome, "conteudo": conteudo, "hora": agora(), "tipo": "user"}, broadcast=True)

@socketio.on("typing")
def handle_typing(data):
  nome = usuarios_online.get(request.sid, "")
  if nome: emit("typing", {"autor": nome}, broadcast=True, include_self=False)

if __name__ == "__main__":
  port = int(os.environ.get("PORT", 5000))
  socketio.run(
    app, host="0.0.0.0", port=port, debug=os.getenv("FLASK_DEBUG", "False")
    .lower() == "true",allow_unsafe_werkzeug=True
  )
    