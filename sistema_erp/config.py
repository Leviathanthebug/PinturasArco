import os

DB_USER = os.getenv("DB_USER", "root")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_NAME = os.getenv("DB_NAME", "sistema_erp")
SECRET_KEY = os.getenv("SECRET_KEY", "clave_secreta_cambiar_en_produccion")
