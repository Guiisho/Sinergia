import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent {

 items = [
  {
    titulo: 'Facu Torres',
    imagen: 'assets/Imagenes/Facu Sinergia.jpg',
    descripcion: 'Diseñador principal y modelo.',
    expanded: false
  },
  {
    titulo: 'Mare Mendieta',
    imagen: 'assets/Imagenes/Mare Sinergia.jpg',
    descripcion: 'Diseñador principal y modelo.',
    expanded: false
  },
  // Agregás los que quieras...
];

toggleExpand(index: number) {
  this.items[index].expanded = !this.items[index].expanded;
}

}
