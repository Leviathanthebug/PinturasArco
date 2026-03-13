import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-cliente-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>{{ isEdit ? '✏️ Editar Cliente' : '👤 Nuevo Cliente' }}</h1>
        <span>{{ isEdit ? 'Modifica los datos del cliente' : 'Completa los datos del cliente' }}</span>
      </div>
    </div>

    <div class="card" style="max-width:600px">
      <div class="alert alert-danger" *ngIf="error">{{ error }}</div>

      <form (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Nombre *</label>
          <input class="form-control" [(ngModel)]="form.nombre" name="nombre" required placeholder="Nombre completo" />
        </div>
        <div class="form-group">
          <label>Teléfono</label>
          <input class="form-control" [(ngModel)]="form.telefono" name="telefono" placeholder="9999-0001" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input class="form-control" [(ngModel)]="form.email" name="email" type="email" placeholder="cliente@ejemplo.com" />
        </div>
        <div class="form-group">
          <label>Dirección</label>
          <textarea class="form-control" [(ngModel)]="form.direccion" name="direccion" rows="3" placeholder="Dirección del cliente"></textarea>
        </div>
        <div class="actions">
          <button class="btn btn-primary" type="submit" [disabled]="loading">
            {{ loading ? 'Guardando...' : (isEdit ? '💾 Actualizar' : '✅ Crear Cliente') }}
          </button>
          <button class="btn btn-ghost" type="button" (click)="router.navigate(['/clientes'])">Cancelar</button>
        </div>
      </form>
    </div>
  `,
    styles: []
})
export class ClienteFormComponent implements OnInit {
    form: any = { nombre: '', telefono: '', email: '', direccion: '' };
    isEdit = false;
    loading = false;
    error = '';
    id: number | null = null;

    constructor(public router: Router, private route: ActivatedRoute, private supabase: SupabaseService) { }

    async ngOnInit() {
        this.id = Number(this.route.snapshot.paramMap.get('id'));
        if (this.id) {
            this.isEdit = true;
            const { data } = await this.supabase.getCliente(this.id);
            if (data) this.form = { nombre: data.nombre, telefono: data.telefono, email: data.email, direccion: data.direccion };
        }
    }

    async onSubmit() {
        if (!this.form.nombre.trim()) { this.error = 'El nombre es requerido.'; return; }
        this.loading = true; this.error = '';
        if (this.isEdit && this.id) {
            await this.supabase.updateCliente(this.id, this.form);
        } else {
            await this.supabase.insertCliente(this.form);
        }
        this.loading = false;
        this.router.navigate(['/clientes']);
    }
}
