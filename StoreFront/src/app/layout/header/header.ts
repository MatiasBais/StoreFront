import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriaService } from 'src/app/services/categoria.service';
import { Categoria } from 'src/app/models/categoria';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  imports: [CommonModule]
})
export class Header {

  categorias: Categoria[] = [];
  
  @Output() categoriaSeleccionada = new EventEmitter<number>();

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit() {
    this.categoriaService.getAll().subscribe(c => this.categorias = c);
  }

  get categoriasPadre() {
    return this.categorias.filter(c => c.catId === 0);
  }

  getSubcategorias(id: number) {
    return this.categorias.filter(c => c.catId === id);
  }

  seleccionarCategoria(id: number) {
    this.categoriaSeleccionada.emit(id);
  }
}
