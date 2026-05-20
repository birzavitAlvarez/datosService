import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private productos = new BehaviorSubject<Producto[]>([
    { id: 1, nombre: 'Laptop Gamer', precio: 1500, stock: 5 },
    { id: 2, nombre: 'Mouse RGB', precio: 50, stock: 20 },
    { id: 3, nombre: 'Teclado Mecánico', precio: 120, stock: 12 },
    { id: 4, nombre: 'Monitor 27"', precio: 350, stock: 3 },
  ]);

  getProductos(): Observable<Producto[]> {
    return this.productos.asObservable();
  }

  agregarProducto(producto: Producto) {
    const actuales = this.productos.getValue();
    this.productos.next([...actuales, { ...producto, id: Date.now() }]);
  }

  eliminarProducto(id: number) {
    const actuales = this.productos.getValue();
    this.productos.next(actuales.filter(p => p.id !== id));
  }
}