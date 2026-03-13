import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'login', loadComponent: () => import('./components/auth/login.component').then(m => m.LoginComponent) },
    {
        path: '',
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
            { path: 'clientes', loadComponent: () => import('./components/clientes/clientes.component').then(m => m.ClientesComponent) },
            { path: 'clientes/nuevo', loadComponent: () => import('./components/clientes/cliente-form.component').then(m => m.ClienteFormComponent) },
            { path: 'clientes/editar/:id', loadComponent: () => import('./components/clientes/cliente-form.component').then(m => m.ClienteFormComponent) },
            { path: 'productos', loadComponent: () => import('./components/inventario/inventario.component').then(m => m.InventarioComponent) },
            { path: 'productos/nuevo', loadComponent: () => import('./components/inventario/producto-form.component').then(m => m.ProductoFormComponent) },
            { path: 'productos/editar/:id', loadComponent: () => import('./components/inventario/producto-form.component').then(m => m.ProductoFormComponent) },
            { path: 'ventas', loadComponent: () => import('./components/ventas/ventas.component').then(m => m.VentasComponent) },
            { path: 'ventas/nueva', loadComponent: () => import('./components/ventas/nueva-venta.component').then(m => m.NuevaVentaComponent) },
            { path: 'ventas/:id', loadComponent: () => import('./components/ventas/detalle-venta.component').then(m => m.DetalleVentaComponent) },
        ]
    },
    // Cualquier ruta desconocida → login (no dashboard, para evitar bucle)
    { path: '**', redirectTo: 'login' }
];
