import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../services/producto.service';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producto-card.html',
})
export class ProductoCardComponent {
  @Input() producto!: Producto;
  @Output() productoEliminado = new EventEmitter<number>();

  eliminar() {
    this.productoEliminado.emit(this.producto.id);
  }
}