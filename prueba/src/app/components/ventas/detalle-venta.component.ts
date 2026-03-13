import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-detalle-venta',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>🧾 Venta #{{ venta?.id }}</h1>
        <span>{{ venta?.fecha | date:'dd/MM/yyyy HH:mm' }}</span>
      </div>
      <a class="btn btn-ghost" routerLink="/ventas">← Volver</a>
    </div>

    <div class="loading" *ngIf="loading">⏳ Cargando...</div>

    <div *ngIf="!loading && venta" style="display:grid; gap:20px; grid-template-columns: 1fr 300px">
      <div class="card">
        <h3 style="margin-bottom:16px">Productos</h3>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr><th>Producto</th><th>Código</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>
            </thead>
            <tbody>
              <tr *ngFor="let d of venta.detalle_ventas">
                <td>{{ d.productos?.nombre }}</td>
                <td><code>{{ d.productos?.codigo || '—' }}</code></td>
                <td>L. {{ d.precio | number:'1.2-2' }}</td>
                <td>{{ d.cantidad }}</td>
                <td><strong>L. {{ d.subtotal | number:'1.2-2' }}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <div class="card">
          <h3 style="margin-bottom:16px">Resumen</h3>
          <div class="summary-row"><span>Cliente:</span><strong>{{ venta.clientes?.nombre || 'Sin cliente' }}</strong></div>
          <div class="summary-row"><span>Estado:</span><span class="badge badge-success">{{ venta.estado }}</span></div>
          <div class="summary-row"><span>Productos:</span><strong>{{ venta.detalle_ventas.length }}</strong></div>
          <div class="summary-divider"></div>
          <div class="summary-row total"><span>Total:</span><strong>L. {{ venta.total | number:'1.2-2' }}</strong></div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .summary-row { display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border); font-size:0.9rem; }
    .summary-row:last-child { border-bottom:none; }
    .summary-divider { height:1px; background:var(--border-light); margin:8px 0; }
    .summary-row.total { font-size:1.1rem; }
    .summary-row.total strong { font-size:1.3rem; color:var(--success); }
  `]
})
export class DetalleVentaComponent implements OnInit {
    venta: any = null;
    loading = true;

    constructor(private route: ActivatedRoute, private supabase: SupabaseService) { }

    async ngOnInit() {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        const { data } = await this.supabase.getVenta(id);
        this.venta = data;
        this.loading = false;
    }
}
