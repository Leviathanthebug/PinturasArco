from flask import Blueprint, render_template
from flask_login import login_required
from models.models import Cliente, Producto, Venta, DetalleVenta
from database import db
from sqlalchemy import func
from datetime import datetime, timedelta

main = Blueprint("main", __name__)


@main.route("/")
@main.route("/dashboard")
@login_required
def dashboard():
    total_clientes = Cliente.query.count()
    total_productos = Producto.query.count()
    total_ventas = Venta.query.count()
    
    ingresos_total = db.session.query(func.sum(Venta.total)).scalar() or 0
    
    hace_30_dias = datetime.utcnow() - timedelta(days=30)
    ventas_mes = Venta.query.filter(Venta.fecha >= hace_30_dias).count()
    ingresos_mes = db.session.query(func.sum(Venta.total)).filter(
        Venta.fecha >= hace_30_dias).scalar() or 0
    
    productos_bajo_stock = Producto.query.filter(
        Producto.stock <= Producto.stock_minimo, Producto.activo == True).all()
    
    ventas_recientes = Venta.query.order_by(Venta.fecha.desc()).limit(5).all()
    
    return render_template("dashboard.html",
        total_clientes=total_clientes,
        total_productos=total_productos,
        total_ventas=total_ventas,
        ingresos_total=ingresos_total,
        ventas_mes=ventas_mes,
        ingresos_mes=ingresos_mes,
        productos_bajo_stock=productos_bajo_stock,
        ventas_recientes=ventas_recientes
    )
