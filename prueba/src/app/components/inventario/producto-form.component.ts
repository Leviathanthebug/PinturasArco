import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-producto-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>{{ isEdit ? '✏️ Editar Producto' : '📦 Nuevo Producto' }}</h1>
      </div>
    </div>
    <div class="card" style="max-width:640px">
      <div class="alert alert-danger" *ngIf="error">{{ error }}</div>
      <form (ngSubmit)="onSubmit()">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px">
          <div class="form-group">
            <label>Código</label>
            <input class="form-control" [(ngModel)]="form.codigo" name="codigo" placeholder="PRD-001" />
          </div>
          <div class="form-group">
            <label>Nombre *</label>
            <input class="form-control" [(ngModel)]="form.nombre" name="nombre" required placeholder="Nombre del producto" />
          </div>
          <div class="form-group">
            <label>Precio Costo</label>
            <input class="form-control" type="number" step="0.01" [(ngModel)]="form.precio_compra" name="precio_compra" placeholder="0.00" />
          </div>
          <div class="form-group">
            <label>Precio Venta *</label>
            <input class="form-control" type="number" step="0.01" [(ngModel)]="form.precio_venta" name="precio_venta" required placeholder="0.00" />
          </div>
          <div class="form-group">
            <label>Stock Actual</label>
            <input class="form-control" type="number" [(ngModel)]="form.stock" name="stock" placeholder="0" />
          </div>
          <div class="form-group">
            <label>Stock Mínimo</label>
            <input class="form-control" type="number" [(ngModel)]="form.stock_minimo" name="stock_minimo" placeholder="5" />
          </div>
          <div class="form-group" style="grid-column: span 2">
            <label>Categoría</label>
            <input class="form-control" [(ngModel)]="form.categoria" name="categoria" placeholder="Pintura, Disolventes..." />
          </div>
          <div class="form-group" style="grid-column: span 2">
            <label>Descripción</label>
            <textarea class="form-control" [(ngModel)]="form.descripcion" name="descripcion" rows="3" placeholder="Descripción del producto"></textarea>
          </div>
        </div>
        <div class="actions">
          <button class="btn btn-primary" type="submit" [disabled]="loading">{{ loading ? 'Guardando...' : (isEdit ? '💾 Actualizar' : '✅ Crear Producto') }}</button>
          <button class="btn btn-ghost" type="button" (click)="router.navigate(['/productos'])">Cancelar</button>
        </div>
      </form>
    </div>
  `,
    styles: []
})
export class ProductoFormComponent implements OnInit {
    form: any = { codigo: '', nombre: '', descripcion: '', precio_compra: 0, precio_venta: 0, stock: 0, stock_minimo: 5, categoria: '', activo: true };
    isEdit = false;
    loading = false;
    error = '';
    id: number | null = null;

    constructor(public router: Router, private route: ActivatedRoute, private supabase: SupabaseService) { }

    async ngOnInit() {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
        if (this.id) {
            this.isEdit = true;
            const { data } = await this.supabase.getProducto(this.id);
            if (data) this.form = { ...data };
        }
    }

    async onSubmit() {
        if (!this.form.nombre.trim() || !this.form.precio_venta) { this.error = 'Nombre y precio de venta son requeridos.'; return; }
        this.loading = true; this.error = '';
        const payload = { ...this.form };
        delete payload.id;
        if (this.isEdit && this.id) {
            await this.supabase.updateProducto(this.id, payload);
        } else {
            await this.supabase.insertProducto(payload);
        }
        this.loading = false;
        this.router.navigate(['/productos']);
    }
}
