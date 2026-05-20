import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoCardComponent } from '../producto-card/producto-card';
import { ProductoService, Producto } from '../../services/producto.service';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductoCardComponent],
  templateUrl: './producto-lista.html',
})
export class ProductoListaComponent implements OnInit {
  productos: Producto[] = [];
  nuevoNombre = '';
  nuevoPrecio = 0;
  nuevoStock = 0;

  constructor(private productoService: ProductoService) {}

  ngOnInit() {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  eliminarProducto(id: number) {
    this.productoService.eliminarProducto(id);
  }

  agregarProducto() {
    if (this.nuevoNombre && this.nuevoPrecio > 0) {
      this.productoService.agregarProducto({
        id: 0,
        nombre: this.nuevoNombre,
        precio: this.nuevoPrecio,
        stock: this.nuevoStock || 0
      });

      this.nuevoNombre = '';
      this.nuevoPrecio = 0;
      this.nuevoStock = 0;
    }
  }
}