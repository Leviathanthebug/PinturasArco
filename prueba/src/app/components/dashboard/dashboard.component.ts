import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="page-header">
      <div class="page-title">
        <h1>📊 Dashboard</h1>
        <span>Resumen general del sistema</span>
      </div>
    </div>

    <div class="stats-grid" *ngIf="!loading">
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(108,99,255,0.15)">👥</div>
        <div class="stat-info">
          <p>Clientes</p>
          <h3>{{ stats.totalClientes }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(59,130,246,0.15)">📦</div>
        <div class="stat-info">
          <p>Productos Activos</p>
          <h3>{{ stats.totalProductos }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(16,185,129,0.15)">🛒</div>
        <div class="stat-info">
          <p>Ventas Totales</p>
          <h3>{{ stats.totalVentas }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(245,158,11,0.15)">💰</div>
        <div class="stat-info">
          <p>Ingresos Totales</p>
          <h3>L. {{ stats.totalIngresos | number:'1.2-2' }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(16,185,129,0.15)">📅</div>
        <div class="stat-info">
          <p>Ventas (30 días)</p>
          <h3>{{ stats.ventasMes }}</h3>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: rgba(239,68,68,0.15)">📈</div>
        <div class="stat-info">
          <p>Ingresos (30 días)</p>
          <h3>L. {{ stats.ingresosMes | number:'1.2-2' }}</h3>
        </div>
      </div>
    </div>

    <div class="loading" *ngIf="loading">⏳ Cargando estadísticas...</div>

    <div class="quick-actions card">
      <h3 style="margin-bottom:16px">⚡ Acciones Rápidas</h3>
      <div class="actions-grid">
        <a class="action-btn" routerLink="/ventas/nueva">
          <span>🛒</span>
          <div>
            <strong>Nueva Venta</strong>
            <p>Registrar una venta</p>
          </div>
        </a>
        <a class="action-btn" routerLink="/clientes/nuevo">
          <span>👤</span>
          <div>
            <strong>Nuevo Cliente</strong>
            <p>Agregar cliente</p>
          </div>
        </a>
        <a class="action-btn" routerLink="/productos/nuevo">
          <span>📦</span>
          <div>
            <strong>Nuevo Producto</strong>
            <p>Agregar al inventario</p>
          </div>
        </a>
        <a class="action-btn" routerLink="/ventas">
          <span>📋</span>
          <div>
            <strong>Ver Ventas</strong>
            <p>Historial completo</p>
          </div>
        </a>
      </div>
    </div>
  `,
    styles: [`
    .actions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
    .action-btn { display: flex; align-items: center; gap: 14px; padding: 16px; border-radius: var(--radius-sm); background: var(--bg-secondary); border: 1px solid var(--border); text-decoration: none; color: var(--text-primary); transition: all var(--transition); }
    .action-btn:hover { border-color: var(--accent); background: var(--bg-card-hover); transform: translateY(-2px); }
    .action-btn span { font-size: 1.8rem; }
    .action-btn strong { display: block; font-size: 0.9rem; }
    .action-btn p { font-size: 0.8rem; color: var(--text-muted); margin-top: 2px; }
  `]
})
export class DashboardComponent implements OnInit {
    stats: any = { totalClientes: 0, totalProductos: 0, totalVentas: 0, totalIngresos: 0, ventasMes: 0, ingresosMes: 0 };
    loading = true;

    constructor(private supabase: SupabaseService) { }

    async ngOnInit() {
        this.stats = await this.supabase.getDashboardStats();
        this.loading = false;
    }
}
