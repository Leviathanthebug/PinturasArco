from flask import Flask, redirect, url_for
from flask_login import LoginManager
from database import db, supabase
from config import SECRET_KEY

app = Flask(__name__)
app.config["SECRET_KEY"] = SECRET_KEY
# Configuración de SQLAlchemy conectada a Supabase PostgreSQL
from config import DATABASE_URL, SUPABASE_URL, SUPABASE_KEY
app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db.init_app(app)

login_manager = LoginManager()
login_manager.login_view = "auth.login"
login_manager.login_message = "Por favor inicia sesión"
login_manager.login_message_category = "warning"
login_manager.init_app(app)

from models.models import Usuario

@login_manager.user_loader
def load_user(user_id):
    return Usuario.query.get(int(user_id))

from routes.auth import auth
from routes.main import main
from routes.inventario import inventario
from routes.clientes import clientes_bp
from routes.ventas import ventas_bp

app.register_blueprint(auth)
app.register_blueprint(main)
app.register_blueprint(inventario)
app.register_blueprint(clientes_bp)
app.register_blueprint(ventas_bp)


def crear_admin():
    with app.app_context():
        db.create_all()
        if not Usuario.query.filter_by(usuario="admin").first():
            admin = Usuario(usuario="admin", rol="admin")
            admin.set_password("admin123")
            db.session.add(admin)
            db.session.commit()
            print("✅ Usuario admin creado (usuario: admin, contraseña: admin123)")


if __name__ == "__main__":
    crear_admin()
    app.run(debug=True)
