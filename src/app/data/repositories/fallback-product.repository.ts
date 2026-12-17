import { Observable, catchError } from 'rxjs';
import { Producto, ProductoId } from '../../core/models/producto.model';
import { ProductRepository } from './product.repository';

/**
 * Usa `primary` (Supabase) y, si falla (proyecto pausado/eliminado, sin red, error de RLS…),
 * responde con `fallback` (catálogo estático assets/data/productos.json) en lugar de dejar la tienda vacía.
 */
export class FallbackProductRepository extends ProductRepository {
  constructor(
    private readonly primary: ProductRepository,
    private readonly fallback: ProductRepository
  ) {
    super();
  }

  getAll(): Observable<Producto[]> {
    return this.primary.getAll().pipe(catchError(() => this.fallback.getAll()));
  }

  getBySlug(slug: string): Observable<Producto | null> {
    return this.primary.getBySlug(slug).pipe(catchError(() => this.fallback.getBySlug(slug)));
  }

  getById(id: ProductoId): Observable<Producto | null> {
    return this.primary.getById(id).pipe(catchError(() => this.fallback.getById(id)));
  }

  getFeatured(limit?: number): Observable<Producto[]> {
    return this.primary.getFeatured(limit).pipe(catchError(() => this.fallback.getFeatured(limit)));
  }

  getRelated(producto: Producto, limit?: number): Observable<Producto[]> {
    return this.primary.getRelated(producto, limit).pipe(catchError(() => this.fallback.getRelated(producto, limit)));
  }
}
