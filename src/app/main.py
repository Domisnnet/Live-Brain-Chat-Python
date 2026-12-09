import os
from pathlib import Path
from dotenv import load_dotenv
from flask import Flask, render_template
from flask_socketio import SocketIO, send
from flask import Flask, render_template

app = Flask(__name__)
@app.route("/")
def index(): return render_template("index.html")
  
BASE_DIR = Path(__file__).resolve().parent.parent
TEMPLATES_DIR = BASE_DIR / "templates"
ASSETS_DIR = BASE_DIR / "assets"

load_dotenv()

app = Flask(
  __name__, template_folder=str(TEMPLATES_DIR), static_folder=str(ASSETS_DIR), static_url_path="/assets"
)
app.config["SECRET"] = os.getenv("SECRET_KEY", "dev-fallback-change-me")
app.config["DEBUG"] = os.getenv("FLASK_DEBUG", "False").lower() == "true"

socketio = SocketIO(app, cors_allowed_origins="*")

@app.route("/")
def home(): return render_template("index.html")

@socketio.on("message")
def gerenciar_mensagens(mensagem):
  print(f"📨 Mensagem recebida: {mensagem}")
  send(mensagem, broadcast=True)

@socketio.on("connect")
def handle_connect(): print("✅ Novo cliente conectado")

@socketio.on("disconnect")
def handle_disconnect(): print("❌ Cliente desconectado")

if __name__ == "__main__":
  port = int(os.environ.get("PORT", 5000))
  socketio.run(app, host="0.0.0.0", port=port, debug=app.config["DEBUG"], allow_unsafe_werkzeug=True)
  