import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ProductoService } from 'src/app/services/producto.service';
import { Producto } from 'src/app/models/producto';

@Component({
  selector: 'app-store',
  standalone: true,
  templateUrl: './store.html',
  styleUrls: ['./store.css'],
  imports: [CommonModule]  
})


export class StoreComponent implements OnChanges {

  @Input() categoriaFiltrada: number | null = null;
  productos: Producto[] = [];

  selectedProducto: Producto | null = null;
  showModal: boolean = false;

  constructor(private productoService: ProductoService) {
    this.productos = this.productoService.getAll();
  }

  ngOnChanges(changes: SimpleChanges) {
    const lista = this.productoService.getAll();

    if (!this.categoriaFiltrada || this.categoriaFiltrada === 0) {
      this.productos = lista;
    } else {
      this.productos = lista.filter(
        p => p.catId === this.categoriaFiltrada
      );
    }
  }

  abrirModal(producto: Producto) {
    this.selectedProducto = producto;
    this.showModal = true;
  }

  cerrarModal() {
    this.showModal = false;
  }
}




