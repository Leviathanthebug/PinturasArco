import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

interface VentaItem { productoId: number; nombre: string; cantidad: number; precio: number; stock: number; }

@Component({
    selector: 'app-nueva-venta',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>🛒 Nueva Venta</h1>
      </div>
    </div>
    <div class="card" style="max-width:840px">
      <div class="alert alert-danger" *ngIf="error">{{ error }}</div>
      <div class="alert alert-success" *ngIf="success">{{ success }}</div>

      <div class="form-group">
        <label>Cliente (opcional)</label>
        <select class="form-control" [(ngModel)]="clienteId">
          <option value="">— Sin cliente —</option>
          <option *ngFor="let c of clientes" [value]="c.id">{{ c.nombre }}</option>
        </select>
      </div>

      <h3 style="margin:24px 0 12px">Productos</h3>
      <div class="add-product-row">
        <select class="form-control" [(ngModel)]="productoSeleccionado">
          <option value="">— Seleccionar producto —</option>
          <option *ngFor="let p of productos" [value]="p.id">{{ p.nombre }} — L.{{ p.precio_venta }} (stock: {{ p.stock }})</option>
        </select>
        <button class="btn btn-ghost" type="button" (click)="agregarItem()">+ Agregar</button>
      </div>

      <div class="table-wrapper" style="margin-top:16px" *ngIf="items.length > 0">
        <table>
          <thead>
            <tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of items; let i = index">
              <td>{{ item.nombre }}</td>
              <td>L. {{ item.precio | number:'1.2-2' }}</td>
              <td>
                <input type="number" class="form-control" style="width:80px" [max]="item.stock"
                  [(ngModel)]="item.cantidad" (ngModelChange)="calcTotal()" min="1" />
              </td>
              <td>L. {{ item.precio * item.cantidad | number:'1.2-2' }}</td>
              <td><button class="btn btn-danger btn-sm" (click)="removeItem(i)">🗑️</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="total-row" *ngIf="items.length > 0">
        <span>Total:</span>
        <strong>L. {{ total | number:'1.2-2' }}</strong>
      </div>

      <div class="actions" style="margin-top:24px">
        <button class="btn btn-success" [disabled]="items.length === 0 || loading" (click)="registrarVenta()">
          {{ loading ? 'Registrando...' : '✅ Registrar Venta' }}
        </button>
        <button class="btn btn-ghost" (click)="router.navigate(['/ventas'])">Cancelar</button>
      </div>
    </div>
  `,
    styles: [`
    .add-product-row { display:flex; gap:12px; align-items:center; }
    .add-product-row select { flex:1; }
    .total-row { display:flex; justify-content:flex-end; align-items:center; gap:16px; padding:16px; background:var(--bg-secondary); border-radius:var(--radius-sm); margin-top:12px; font-size:1.1rem; }
    .total-row strong { font-size:1.4rem; color:var(--success); }
  `]
})
export class NuevaVentaComponent implements OnInit {
    clientes: any[] = [];
    productos: any[] = [];
    items: VentaItem[] = [];
    clienteId: any = '';
    productoSeleccionado: any = '';
    total = 0;
    loading = false;
    error = '';
    success = '';

    constructor(public router: Router, private supabase: SupabaseService) { }

    async ngOnInit() {
        const [cls, prods] = await Promise.all([
            this.supabase.getClientes(),
            this.supabase.getProductos(),
        ]);
        this.clientes = cls.data || [];
        this.productos = (prods.data || []).filter((p: any) => p.stock > 0);
    }

    agregarItem() {
        if (!this.productoSeleccionado) return;
        const prod = this.productos.find((p: any) => p.id == this.productoSeleccionado);
        if (!prod) return;
        const exists = this.items.find(i => i.productoId === prod.id);
        if (exists) { exists.cantidad++; this.calcTotal(); return; }
        this.items.push({ productoId: prod.id, nombre: prod.nombre, precio: prod.precio_venta, cantidad: 1, stock: prod.stock });
        this.calcTotal();
        this.productoSeleccionado = '';
    }

    removeItem(i: number) { this.items.splice(i, 1); this.calcTotal(); }
    calcTotal() { this.total = this.items.reduce((s, i) => s + i.precio * i.cantidad, 0); }

    async registrarVenta() {
        this.loading = true; this.error = '';
        const { error } = await this.supabase.insertVenta(
            this.clienteId ? Number(this.clienteId) : null,
            this.items.map(i => ({ productoId: i.productoId, cantidad: i.cantidad, precio: i.precio }))
        );
        this.loading = false;
        if (error) { this.error = 'Error al registrar la venta. Inténtalo de nuevo.'; return; }
        this.router.navigate(['/ventas']);
    }
}
