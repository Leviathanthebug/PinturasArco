# ⚡ SysERP — Sistema Administrativo Profesional

Sistema ERP completo construido con Python Flask, MySQL y diseño moderno.

## 🗂️ Estructura del Proyecto

```
sistema_erp/
├── app.py              ← Servidor principal (ejecutar este)
├── config.py           ← Configuración de base de datos
├── database.py         ← Instancia SQLAlchemy
├── models/
│   └── models.py       ← Modelos: Usuario, Cliente, Producto, Venta
├── routes/
│   ├── auth.py         ← Login / Logout
│   ├── main.py         ← Dashboard
│   ├── inventario.py   ← CRUD productos
│   ├── clientes.py     ← CRUD clientes
│   └── ventas.py       ← Registro de ventas
├── templates/
│   ├── base.html       ← Layout principal con sidebar
│   ├── login.html
│   ├── dashboard.html
│   ├── productos.html
│   ├── producto_form.html
│   ├── clientes.html
│   ├── cliente_form.html
│   ├── ventas.html
│   ├── nueva_venta.html
│   └── detalle_venta.html
├── static/
│   ├── css/style.css   ← Diseño dark moderno
│   └── js/app.js
└── database/
    └── init.sql        ← Script SQL inicial
```

## ⚙️ Instalación paso a paso

### 1. Instalar herramientas requeridas
- Python 3.10+ → https://python.org
- MySQL o MariaDB → https://mysql.com
- Editor: Visual Studio Code

### 2. Crear entorno virtual
```bash
cd sistema_erp
python -m venv venv

# Windows:
venv\Scripts\activate

# Linux/Mac:
source venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install flask flask_sqlalchemy flask_login pymysql werkzeug
```

### 4. Crear la base de datos
Abrir MySQL Workbench y ejecutar el archivo `database/init.sql`

O en consola:
```bash
mysql -u root -p < database/init.sql
```

### 5. Configurar conexión
Editar `config.py`:
```python
DB_USER = "root"
DB_PASSWORD = "tu_contraseña"
DB_HOST = "localhost"
DB_NAME = "sistema_erp"
```

### 6. Ejecutar el sistema
```bash
python app.py
```

Abrir en navegador: **http://localhost:5000**

## 🔑 Acceso inicial
- **Usuario:** admin
- **Contraseña:** admin123

> ⚠️ Cambiar la contraseña del admin después del primer ingreso.

## 📦 Módulos disponibles

| Módulo | Descripción |
|--------|-------------|
| Dashboard | Estadísticas en tiempo real, alertas de stock |
| Inventario | CRUD de productos con control de stock |
| Clientes | Registro y gestión de clientes |
| Ventas | Registro de ventas con múltiples productos |

## 🔐 Seguridad
- Contraseñas encriptadas con Werkzeug (bcrypt)
- Control de sesiones con Flask-Login
- Rutas protegidas que requieren autenticación

## 🚀 Próximas funciones (avanzado)
- [ ] Generación de facturas PDF (reportlab)
- [ ] Dashboard con gráficas (Chart.js)
- [ ] Lector de código de barras
- [ ] Control de roles (admin / vendedor)
- [ ] Exportar reportes a Excel

## 📦 Convertir en ejecutable
```bash
pip install pyinstaller
pyinstaller app.py --onefile
```
Genera `app.exe` en la carpeta `dist/`
