import { Component } from '@angular/core';
import { StoreComponent } from './pages/store/store';

import { Header } from './layout/header/header';

import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [
    StoreComponent,
    Header,
    Footer
  ]
})
export class App {
  categoriaActual: number | null = null;

  filtrar(catId: number) {
    this.categoriaActual = catId;
  }
}