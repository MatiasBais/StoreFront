import { Injectable } from '@angular/core';
import { PRODUCTOS } from '../data/productos';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  getAll() {
    return PRODUCTOS;
  }
}