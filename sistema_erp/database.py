import os
from supabase import create_client, Client
from config import SUPABASE_URL, SUPABASE_KEY

# Cliente de Supabase
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Si decides seguir usando SQLAlchemy para la lógica de modelos localmente
from flask_sqlalchemy import SQLAlchemy
db = SQLAlchemy()
