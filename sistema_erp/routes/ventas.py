from flask import Blueprint, render_template, request, redirect, url_for, flash, jsonify
from flask_login import login_required
from models.models import Venta, DetalleVenta, Cliente, Producto
from database import db
from datetime import datetime

ventas_bp = Blueprint("ventas", __name__)


@ventas_bp.route("/ventas")
@login_required
def ventas():
    lista = Venta.query.order_by(Venta.fecha.desc()).all()
    return render_template("ventas.html", ventas=lista)


@ventas_bp.route("/ventas/nueva", methods=["GET", "POST"])
@login_required
def nueva_venta():
    if request.method == "POST":
        cliente_id = request.form.get("cliente_id")
        productos_ids = request.form.getlist("producto_id[]")
        cantidades = request.form.getlist("cantidad[]")
        
        venta = Venta(cliente_id=cliente_id if cliente_id else None, fecha=datetime.utcnow())
        db.session.add(venta)
        db.session.flush()
        
        total = 0
        for pid, cant in zip(productos_ids, cantidades):
            prod = Producto.query.get(int(pid))
            cant = int(cant)
            if prod and cant > 0 and prod.stock >= cant:
                subtotal = prod.precio_venta * cant
                detalle = DetalleVenta(
                    venta_id=venta.id,
                    producto_id=prod.id,
                    cantidad=cant,
                    precio=prod.precio_venta,
                    subtotal=subtotal
                )
                prod.stock -= cant
                total += subtotal
                db.session.add(detalle)
        
        venta.total = total
        db.session.commit()
        flash(f"Venta #{venta.id} registrada. Total: L. {total:.2f}", "success")
        return redirect(url_for("ventas.ventas"))
    
    clientes = Cliente.query.order_by(Cliente.nombre).all()
    productos = Producto.query.filter_by(activo=True).filter(Producto.stock > 0).all()
    return render_template("nueva_venta.html", clientes=clientes, productos=productos)


@ventas_bp.route("/ventas/<int:id>")
@login_required
def detalle_venta(id):
    venta = Venta.query.get_or_404(id)
    return render_template("detalle_venta.html", venta=venta)
