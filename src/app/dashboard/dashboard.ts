// src/app/dashboard/dashboard.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private router      = inject(Router);

  usuario          : any    = null;
  sidebarCollapsed : boolean = false;
  activeTab        : string  = 'overview';
  today            = new Date();

  stats = [
    { icon: '📁', color: 'blue',   value: '6',   name: 'Proyectos',   trend: '12%', up: true  },
    { icon: '✅', color: 'green',  value: '4',   name: 'Completados', trend: '8%',  up: true  },
    { icon: '⏳', color: 'yellow', value: '2',   name: 'En progreso', trend: '3%',  up: false },
    { icon: '⭐', color: 'purple', value: '4.9', name: 'Valoración',  trend: '0.2', up: true  }
  ];

  proyectos = [
    {
      icon: '🅰️', color: 'rgba(220,53,69,0.3)',
      name: 'DevCraft Studio',
      tech: 'Angular + Firebase',
      techList: ['Angular', 'Firebase', 'TypeScript'],
      desc: 'Aplicación web personal para mostrar servicios de desarrollo y gestionar clientes.',
      status: 'active', statusLabel: '🟢 Activo', progress: 75
    },
    {
      icon: '🛒', color: 'rgba(56,189,248,0.3)',
      name: 'E-Commerce App',
      tech: 'React + Node.js',
      techList: ['React', 'Node.js', 'MongoDB'],
      desc: 'Tienda online completa con carrito de compras, pagos con Stripe y panel admin.',
      status: 'progress', statusLabel: '🔵 En progreso', progress: 45
    },
    {
      icon: '📱', color: 'rgba(99,102,241,0.3)',
      name: 'App Móvil Ionic',
      tech: 'Ionic + Firebase',
      techList: ['Ionic', 'Angular', 'Firebase'],
      desc: 'Aplicación móvil híbrida para gestión de tareas con sincronización en tiempo real.',
      status: 'progress', statusLabel: '🔵 En progreso', progress: 30
    },
    {
      icon: '🔗', color: 'rgba(74,222,128,0.3)',
      name: 'REST API Backend',
      tech: 'Node.js + MySQL',
      techList: ['Node.js', 'Express', 'MySQL'],
      desc: 'API RESTful robusta con autenticación JWT, documentación Swagger y tests unitarios.',
      status: 'done', statusLabel: '✅ Completado', progress: 100
    },
    {
      icon: '📊', color: 'rgba(252,211,77,0.3)',
      name: 'Dashboard Analytics',
      tech: 'React + Chart.js',
      techList: ['React', 'Chart.js', 'TailwindCSS'],
      desc: 'Panel de métricas y análisis de datos con gráficos interactivos en tiempo real.',
      status: 'done', statusLabel: '✅ Completado', progress: 100
    },
    {
      icon: '🎨', color: 'rgba(248,113,113,0.3)',
      name: 'Portfolio Personal',
      tech: 'HTML + CSS + JS',
      techList: ['HTML', 'CSS', 'JavaScript'],
      desc: 'Sitio portfolio con animaciones CSS, modo oscuro y diseño completamente responsivo.',
      status: 'done', statusLabel: '✅ Completado', progress: 100
    }
  ];

  actividades = [
    { tipo: 'success', icon: '✅', descripcion: 'Cuenta creada exitosamente en Firebase',      tiempo: 'Hoy, ahora' },
    { tipo: 'success', icon: '🔐', descripcion: 'Primer inicio de sesión completado',           tiempo: 'Hoy' },
    { tipo: 'info',    icon: '📁', descripcion: 'Perfil guardado en Firestore Database',        tiempo: 'Hoy' },
    { tipo: 'info',    icon: '🚀', descripcion: 'Proyecto DevCraft Studio actualizado al 75%',  tiempo: 'Hace 1 día' },
    { tipo: 'warning', icon: '⚠️', descripcion: 'Completa tu perfil con foto y bio',            tiempo: 'Pendiente' },
    { tipo: 'info',    icon: '📱', descripcion: 'App Móvil Ionic — nuevo sprint iniciado',      tiempo: 'Hace 2 días' },
    { tipo: 'success', icon: '🎉', descripcion: 'REST API Backend entregada al cliente',        tiempo: 'Hace 3 días' },
    { tipo: 'warning', icon: '📅', descripcion: 'Reunión con cliente pendiente de agendar',     tiempo: 'Esta semana' }
  ];

  skills = [
    { icon: '🅰️', name: 'Angular',    level: 85, color: '#e53935' },
    { icon: '⚛️', name: 'React',       level: 70, color: '#61dafb' },
    { icon: '💚', name: 'Node.js',     level: 75, color: '#4ade80' },
    { icon: '🟦', name: 'TypeScript',  level: 80, color: '#38bdf8' },
    { icon: '🔥', name: 'Firebase',    level: 65, color: '#fbbf24' },
    { icon: '🗄️', name: 'MySQL',       level: 60, color: '#a78bfa' }
  ];

  ngOnInit(): void {
    this.usuario = this.authService.getUsuario();
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.authService.usuario$.subscribe(u => {
      if (u) this.usuario = u;
    });
  }

  getInitials(): string {
    if (!this.usuario) return '?';
    const n = this.usuario.nombre?.[0] ?? '';
    const a = this.usuario.apellido?.[0] ?? '';
    return (n + a).toUpperCase();
  }

  logout(): void {
    this.authService.logout();
  }
}