import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Para usar *ngFor
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { siAngular, siNodedotjs, siPostgresql, siPython, siMaterialdesign } from 'simple-icons'

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  misProyectos = [
    {
      titulo: 'E-commerce Space',
      desc: 'Una tienda online futurista con pasarela de pagos integrada.',
      tech: [
        { name: 'Angular', color: '#' + siAngular.hex, svg: siAngular.path },
        { name: 'Node.js', color: '#' + siNodedotjs.hex, svg: siNodedotjs.path },
        { name: 'PostgreSQL', color: '#' + siPostgresql.hex, svg: siPostgresql.path }],
      link: '#',
      repo: '#'
    },
    {
      titulo: 'AI Dashboard',
      desc: 'Panel de control con analíticas en tiempo real movidas por IA.',
      tech: [
        { name: 'Python', color: '#' + siPython.hex, svg: siPython.path },
        { name: 'Angular', color: '#' + siAngular.hex, svg: siAngular.path },
        { name: 'Material Design', color: '#' + siMaterialdesign.hex, svg: siMaterialdesign.path }
      ],
      link: '#',
      repo: '#'
    },
    // ¡Añade aquí todos los que quieras!
  ];
}
