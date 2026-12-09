from flask import Flask
from flask_socketio import SocketIO

socketio = SocketIO()
def create_app():
  app = Flask(__name__, template_folder="templates", static_folder="static")
  from .main import main_bp
  app.register_blueprint(main_bp)
  socketio.init_app(app, cors_allowed_origins="*")
  return app
  