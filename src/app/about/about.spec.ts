import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  values = [
    {
      icon: '✨',
      title: 'Calidad',
      desc: 'Código limpio, bien documentado y testeado. Cada línea importa.'
    },
    {
      icon: '⚡',
      title: 'Velocidad',
      desc: 'Entregas rápidas sin sacrificar calidad. Metodología ágil en cada proyecto.'
    },
    {
      icon: '🤝',
      title: 'Transparencia',
      desc: 'Comunicación constante, presupuestos claros y sin sorpresas.'
    },
    {
      icon: '🔍',
      title: 'Innovación',
      desc: 'Siempre actualizados con las últimas tecnologías y mejores prácticas.'
    },
    {
      icon: '🎯',
      title: 'Compromiso',
      desc: 'Tu proyecto es nuestra prioridad. Nos involucramos al 100% desde el día uno.'
    },
    {
      icon: '🌱',
      title: 'Crecimiento',
      desc: 'Construimos pensando en el futuro. Soluciones escalables que crecen contigo.'
    }
  ];

  team = [
    {
      initials: 'JD',
      name: 'Junior Dev',
      role: 'Fundador & Lead Developer',
      bio: 'Estudiante de Informática apasionado por el desarrollo web. Especialista en Angular y arquitecturas frontend modernas.',
      skills: ['Angular', 'TypeScript', 'Node.js']
    },
    {
      initials: 'UX',
      name: 'Equipo UX',
      role: 'Diseño & Experiencia de Usuario',
      bio: 'Enfocados en crear interfaces intuitivas y atractivas que convierten visitantes en clientes satisfechos.',
      skills: ['Figma', 'UI/UX', 'CSS']
    },
    {
      initials: 'BE',
      name: 'Backend Team',
      role: 'Desarrollo Backend & APIs',
      bio: 'Especialistas en construir APIs robustas y bases de datos optimizadas para soportar cualquier escala.',
      skills: ['Node.js', 'MySQL', 'REST API']
    }
  ];

  technologies = [
    { icon: '🅰️', name: 'Angular' },
    { icon: '⚛️', name: 'React' },
    { icon: '💚', name: 'Node.js' },
    { icon: '🟦', name: 'TypeScript' },
    { icon: '🐬', name: 'MySQL' },
    { icon: '🍃', name: 'MongoDB' },
    { icon: '🎨', name: 'Tailwind' },
    { icon: '☁️', name: 'Firebase' },
    { icon: '🐙', name: 'GitHub' },
    { icon: '🐳', name: 'Docker' }
  ];
}