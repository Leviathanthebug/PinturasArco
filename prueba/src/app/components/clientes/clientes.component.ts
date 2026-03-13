import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-clientes',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>👥 Clientes</h1>
        <span>{{ clientes.length }} clientes registrados</span>
      </div>
      <a class="btn btn-primary" routerLink="/clientes/nuevo">+ Nuevo Cliente</a>
    </div>

    <div class="search-bar">
      <input class="form-control" type="text" [(ngModel)]="query" (ngModelChange)="loadClientes()" placeholder="🔍 Buscar cliente..." />
    </div>

    <div class="loading" *ngIf="loading">⏳ Cargando...</div>

    <div class="table-wrapper" *ngIf="!loading">
      <table>
        <thead>
          <tr>
            <th>#</th><th>Nombre</th><th>Teléfono</th><th>Email</th><th>Dirección</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let c of clientes">
            <td>{{ c.id }}</td>
            <td><strong>{{ c.nombre }}</strong></td>
            <td>{{ c.telefono || '—' }}</td>
            <td>{{ c.email || '—' }}</td>
            <td>{{ c.direccion || '—' }}</td>
            <td>
              <div class="actions">
                <a class="btn btn-ghost btn-sm" [routerLink]="['/clientes/editar', c.id]">✏️ Editar</a>
                <button class="btn btn-danger btn-sm" (click)="eliminar(c.id)">🗑️</button>
              </div>
            </td>
          </tr>
          <tr *ngIf="clientes.length === 0">
            <td colspan="6" style="text-align:center; color:var(--text-muted); padding:32px">No hay clientes</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
    styles: []
})
export class ClientesComponent implements OnInit {
    clientes: any[] = [];
    loading = true;
    query = '';

    constructor(private supabase: SupabaseService) { }

    async ngOnInit() { await this.loadClientes(); }

    async loadClientes() {
        this.loading = true;
        const { data } = await this.supabase.getClientes(this.query);
        this.clientes = data || [];
        this.loading = false;
    }

    async eliminar(id: number) {
        if (!confirm('¿Eliminar este cliente?')) return;
        await this.supabase.deleteCliente(id);
        await this.loadClientes();
    }
}
