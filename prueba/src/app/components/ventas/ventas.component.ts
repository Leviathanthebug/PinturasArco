import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-ventas',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>🛒 Ventas</h1>
        <span>{{ ventas.length }} ventas registradas</span>
      </div>
      <a class="btn btn-primary" routerLink="/ventas/nueva">+ Nueva Venta</a>
    </div>

    <div class="loading" *ngIf="loading">⏳ Cargando...</div>

    <div class="table-wrapper" *ngIf="!loading">
      <table>
        <thead>
          <tr><th>#</th><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let v of ventas">
            <td>#{{ v.id }}</td>
            <td>{{ v.fecha | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ v.clientes?.nombre || 'Sin cliente' }}</td>
            <td><strong>L. {{ v.total | number:'1.2-2' }}</strong></td>
            <td><span class="badge badge-success">{{ v.estado }}</span></td>
            <td>
              <a class="btn btn-ghost btn-sm" [routerLink]="['/ventas', v.id]">👁️ Ver</a>
            </td>
          </tr>
          <tr *ngIf="ventas.length === 0">
            <td colspan="6" style="text-align:center; color:var(--text-muted); padding:32px">No hay ventas</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
    styles: []
})
export class VentasComponent implements OnInit {
    ventas: any[] = [];
    loading = true;

    constructor(private supabase: SupabaseService) { }

    async ngOnInit() {
        const { data } = await this.supabase.getVentas();
        this.ventas = data || [];
        this.loading = false;
    }
}
