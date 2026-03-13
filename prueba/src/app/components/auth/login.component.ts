import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">
      <div class="login-bg">
        <div class="bg-orb orb1"></div>
        <div class="bg-orb orb2"></div>
      </div>
      <div class="login-card">
        <div class="login-logo">🎨</div>
        <h1>Pinturas Arco</h1>
        <p class="login-sub">Sistema ERP — Inicia sesión para continuar</p>

        <div class="alert alert-danger" *ngIf="error">{{ error }}</div>

        <form (ngSubmit)="onLogin()" #f="ngForm">
          <div class="form-group">
            <label>Correo electrónico</label>
            <input class="form-control" type="email" [(ngModel)]="email" name="email" placeholder="admin@pinturas.com" required />
          </div>
          <div class="form-group">
            <label>Contraseña</label>
            <input class="form-control" type="password" [(ngModel)]="password" name="password" placeholder="••••••••" required />
          </div>
          <button class="btn btn-primary w-full" type="submit" [disabled]="loading">
            <span *ngIf="loading">Iniciando...</span>
            <span *ngIf="!loading">🔐 Iniciar Sesión</span>
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; background: var(--bg-primary); }
    .login-bg { position: absolute; inset: 0; pointer-events: none; }
    .bg-orb { position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.15; }
    .orb1 { width: 400px; height: 400px; background: var(--accent); top: -100px; left: -100px; animation: float 8s ease-in-out infinite; }
    .orb2 { width: 300px; height: 300px; background: var(--info); bottom: -80px; right: -80px; animation: float 10s ease-in-out infinite reverse; }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
    .login-card { width: 100%; max-width: 400px; background: var(--bg-card); border: 1px solid var(--border); border-radius: 20px; padding: 40px; position: relative; z-index: 1; box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
    .login-logo { font-size: 3rem; text-align: center; margin-bottom: 8px; }
    h1 { text-align: center; font-size: 1.6rem; margin-bottom: 4px; }
    .login-sub { text-align: center; color: var(--text-secondary); font-size: 0.85rem; margin-bottom: 28px; }
    .w-full { width: 100%; justify-content: center; margin-top: 8px; padding: 12px; font-size: 1rem; }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private supabase: SupabaseService, private router: Router) { }

  async onLogin() {
    this.error = '';
    this.loading = true;
    const { error } = await this.supabase.signIn(this.email, this.password);
    this.loading = false;
    if (error) {
      this.error = 'Correo o contraseña incorrectos.';
    } else {
      this.router.navigate(['/dashboard']);
    }
  }
}
