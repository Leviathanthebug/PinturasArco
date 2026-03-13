from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required
from models.models import Cliente, Venta
from database import db

clientes_bp = Blueprint("clientes", __name__)


@clientes_bp.route("/clientes")
@login_required
def clientes():
    query = request.args.get("q", "")
    lista = Cliente.query
    if query:
        lista = lista.filter(Cliente.nombre.ilike(f"%{query}%"))
    lista = lista.order_by(Cliente.nombre).all()
    return render_template("clientes.html", clientes=lista, query=query)


@clientes_bp.route("/clientes/nuevo", methods=["GET", "POST"])
@login_required
def nuevo_cliente():
    if request.method == "POST":
        c = Cliente(
            nombre=request.form.get("nombre"),
            telefono=request.form.get("telefono"),
            email=request.form.get("email"),
            direccion=request.form.get("direccion")
        )
        db.session.add(c)
        db.session.commit()
        flash("Cliente registrado correctamente", "success")
        return redirect(url_for("clientes.clientes"))
    return render_template("cliente_form.html", cliente=None)


@clientes_bp.route("/clientes/editar/<int:id>", methods=["GET", "POST"])
@login_required
def editar_cliente(id):
    c = Cliente.query.get_or_404(id)
    if request.method == "POST":
        c.nombre = request.form.get("nombre")
        c.telefono = request.form.get("telefono")
        c.email = request.form.get("email")
        c.direccion = request.form.get("direccion")
        db.session.commit()
        flash("Cliente actualizado", "success")
        return redirect(url_for("clientes.clientes"))
    return render_template("cliente_form.html", cliente=c)
