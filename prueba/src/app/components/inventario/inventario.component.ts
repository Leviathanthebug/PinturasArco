import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-inventario',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>📦 Inventario</h1>
        <span>{{ productos.length }} productos activos</span>
      </div>
      <a class="btn btn-primary" routerLink="/productos/nuevo">+ Nuevo Producto</a>
    </div>

    <div class="search-bar">
      <input class="form-control" type="text" [(ngModel)]="query" (ngModelChange)="load()" placeholder="🔍 Buscar producto..." />
      <select class="form-control" style="max-width:200px" [(ngModel)]="categoria" (ngModelChange)="load()">
        <option value="">Todas las categorías</option>
        <option *ngFor="let c of categorias" [value]="c">{{ c }}</option>
      </select>
    </div>

    <div class="loading" *ngIf="loading">⏳ Cargando...</div>

    <div class="table-wrapper" *ngIf="!loading">
      <table>
        <thead>
          <tr><th>Código</th><th>Nombre</th><th>Categoría</th><th>Costo</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let p of productos">
            <td><code>{{ p.codigo || '—' }}</code></td>
            <td><strong>{{ p.nombre }}</strong></td>
            <td>{{ p.categoria || '—' }}</td>
            <td>L. {{ p.precio_compra | number:'1.2-2' }}</td>
            <td>L. {{ p.precio_venta | number:'1.2-2' }}</td>
            <td>
              <span class="badge" [class.badge-success]="p.stock > p.stock_minimo" [class.badge-warning]="p.stock > 0 && p.stock <= p.stock_minimo" [class.badge-danger]="p.stock === 0">
                {{ p.stock }}
              </span>
            </td>
            <td>
              <div class="actions">
                <a class="btn btn-ghost btn-sm" [routerLink]="['/productos/editar', p.id]">✏️</a>
                <button class="btn btn-danger btn-sm" (click)="eliminar(p.id)">🗑️</button>
              </div>
            </td>
          </tr>
          <tr *ngIf="productos.length === 0">
            <td colspan="7" style="text-align:center; color:var(--text-muted); padding:32px">No hay productos</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
    styles: []
})
export class InventarioComponent implements OnInit {
    productos: any[] = [];
    categorias: string[] = [];
    loading = true;
    query = '';
    categoria = '';

    constructor(private supabase: SupabaseService) { }

    async ngOnInit() { await this.load(); }

    async load() {
        this.loading = true;
        const { data } = await this.supabase.getProductos(this.query, this.categoria);
        this.productos = data || [];
        const cats = [...new Set(this.productos.map((p: any) => p.categoria).filter(Boolean))];
        this.categorias = cats as string[];
        this.loading = false;
    }

    async eliminar(id: number) {
        if (!confirm('¿Eliminar este producto?')) return;
        await this.supabase.softDeleteProducto(id);
        await this.load();
    }
}
