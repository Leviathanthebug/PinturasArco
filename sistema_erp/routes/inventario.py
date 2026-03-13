from flask import Blueprint, render_template, request, redirect, url_for, flash, jsonify
from flask_login import login_required
from models.models import Producto
from database import db

inventario = Blueprint("inventario", __name__)


@inventario.route("/productos")
@login_required
def productos():
    query = request.args.get("q", "")
    categoria = request.args.get("categoria", "")
    productos = Producto.query.filter_by(activo=True)
    if query:
        productos = productos.filter(Producto.nombre.ilike(f"%{query}%"))
    if categoria:
        productos = productos.filter_by(categoria=categoria)
    productos = productos.all()
    categorias = db.session.query(Producto.categoria).distinct().filter(
        Producto.categoria.isnot(None)).all()
    return render_template("productos.html", productos=productos,
                           categorias=[c[0] for c in categorias], query=query)


@inventario.route("/productos/nuevo", methods=["GET", "POST"])
@login_required
def nuevo_producto():
    if request.method == "POST":
        p = Producto(
            codigo=request.form.get("codigo"),
            nombre=request.form.get("nombre"),
            descripcion=request.form.get("descripcion"),
            precio_compra=float(request.form.get("precio_compra", 0)),
            precio_venta=float(request.form.get("precio_venta")),
            stock=int(request.form.get("stock", 0)),
            stock_minimo=int(request.form.get("stock_minimo", 5)),
            categoria=request.form.get("categoria")
        )
        db.session.add(p)
        db.session.commit()
        flash("Producto agregado correctamente", "success")
        return redirect(url_for("inventario.productos"))
    return render_template("producto_form.html", producto=None)


@inventario.route("/productos/editar/<int:id>", methods=["GET", "POST"])
@login_required
def editar_producto(id):
    p = Producto.query.get_or_404(id)
    if request.method == "POST":
        p.codigo = request.form.get("codigo")
        p.nombre = request.form.get("nombre")
        p.descripcion = request.form.get("descripcion")
        p.precio_compra = float(request.form.get("precio_compra", 0))
        p.precio_venta = float(request.form.get("precio_venta"))
        p.stock = int(request.form.get("stock", 0))
        p.stock_minimo = int(request.form.get("stock_minimo", 5))
        p.categoria = request.form.get("categoria")
        db.session.commit()
        flash("Producto actualizado", "success")
        return redirect(url_for("inventario.productos"))
    return render_template("producto_form.html", producto=p)


@inventario.route("/productos/eliminar/<int:id>", methods=["POST"])
@login_required
def eliminar_producto(id):
    p = Producto.query.get_or_404(id)
    p.activo = False
    db.session.commit()
    flash("Producto eliminado", "success")
    return redirect(url_for("inventario.productos"))


@inventario.route("/api/producto/<int:id>")
@login_required
def api_producto(id):
    p = Producto.query.get_or_404(id)
    return jsonify({"id": p.id, "nombre": p.nombre, "precio": p.precio_venta, "stock": p.stock})
