import { Injectable } from '@angular/core';
import { CATEGORIAS } from '../data/categorias';
import { Categoria } from '../models/categoria';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  getAll(): Observable<Categoria[]> {
    return of(CATEGORIAS);  // Return as Observable
  }

}