import { Component, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    template: `
    <nav class="sidebar">
      <div class="sidebar-brand">
        <span class="brand-icon">🎨</span>
        <div class="brand-text">
          <span class="brand-name">Pinturas Arco</span>
          <span class="brand-sub">Sistema ERP</span>
        </div>
      </div>

      <div class="nav-section">
        <span class="nav-label">Principal</span>
        <a class="nav-item" routerLink="/dashboard" routerLinkActive="active">
          <span class="nav-icon">📊</span>
          <span>Dashboard</span>
        </a>
      </div>

      <div class="nav-section">
        <span class="nav-label">Gestión</span>
        <a class="nav-item" routerLink="/clientes" routerLinkActive="active">
          <span class="nav-icon">👥</span>
          <span>Clientes</span>
        </a>
        <a class="nav-item" routerLink="/productos" routerLinkActive="active">
          <span class="nav-icon">📦</span>
          <span>Inventario</span>
        </a>
        <a class="nav-item" routerLink="/ventas" routerLinkActive="active">
          <span class="nav-icon">🛒</span>
          <span>Ventas</span>
        </a>
      </div>

      <div class="sidebar-footer">
        <button class="nav-item logout-btn" (click)="logout.emit()">
          <span class="nav-icon">🚪</span>
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </nav>
  `,
    styles: [`
    .sidebar {
      width: 250px; min-height: 100vh; background: var(--sidebar-bg);
      border-right: 1px solid var(--border); display: flex; flex-direction: column;
      position: fixed; top: 0; left: 0; z-index: 100; padding: 0 0 20px;
    }
    .sidebar-brand {
      display: flex; align-items: center; gap: 12px; padding: 24px 20px;
      border-bottom: 1px solid var(--border);
    }
    .brand-icon { font-size: 1.8rem; }
    .brand-text { display: flex; flex-direction: column; }
    .brand-name { font-weight: 700; font-size: 1rem; color: var(--text-primary); }
    .brand-sub { font-size: 0.72rem; color: var(--text-muted); }
    .nav-section { padding: 16px 12px 8px; }
    .nav-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); font-weight: 600; padding: 0 8px; display: block; margin-bottom: 6px; }
    .nav-item {
      display: flex; align-items: center; gap: 12px; padding: 10px 12px;
      border-radius: var(--radius-sm); color: var(--text-secondary); text-decoration: none;
      font-size: 0.9rem; font-weight: 500; transition: all var(--transition); cursor: pointer;
      border: none; background: none; width: 100%; font-family: inherit;
    }
    .nav-item:hover { background: var(--bg-card); color: var(--text-primary); }
    .nav-item.active { background: rgba(108,99,255,0.15); color: var(--accent-light); }
    .nav-icon { font-size: 1.1rem; width: 22px; text-align: center; flex-shrink: 0; }
    .sidebar-footer { margin-top: auto; padding: 0 12px; }
    .logout-btn { color: var(--danger) !important; }
    .logout-btn:hover { background: rgba(239,68,68,0.1) !important; }
  `]
})
export class SidebarComponent {
    @Output() logout = new EventEmitter<void>();
}
