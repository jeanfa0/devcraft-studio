import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

// Importaciones directas (Componentes principales)
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
  // 1. Redirección inicial
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  // 2. Rutas de acceso público (Estructura estándar)
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },

  // 3. Autenticación (Lazy Loading para optimizar peso)
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register').then(m => m.RegisterComponent)
  },

  // 4. Rutas Protegidas
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },

  // 5. Manejo de errores (404)
  { path: '**', redirectTo: '/home' }
];