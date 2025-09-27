import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IProduct, IProductResponse } from '../interfaces/product.interface';
import { environment } from '../../../../environments/environment.development';
import { map, Observable, catchError, of, throwError } from 'rxjs';
import { CacheService } from '../../../core/service/cache.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  apiUrl = environment.apiUrl + '/products';
  http = inject(HttpClient);
  cacheService = inject(CacheService);

  // Cache local para respuestas offline
  private localCache = new Map<string, any>();

  getById(id: number): Observable<IProduct> {
    const cacheKey = `product-${id}`;
    
    return this.http.get<IProduct>(`${this.apiUrl}/${id}`).pipe(
      map((product: IProduct) => {
        // Guardar en cache local
        this.localCache.set(cacheKey, product);
        console.log(`Producto ${id} cacheado localmente`);
        return product;
      }),
      catchError((error) => {
        console.warn(`Error obteniendo producto ${id}, intentando cache local`, error);
        
        // Intentar obtener de cache local
        const cachedProduct = this.localCache.get(cacheKey);
        if (cachedProduct) {
          console.log(`Producto ${id} obtenido desde cache local`);
          return of(cachedProduct);
        }
        
        return throwError(() => new Error(`No se pudo obtener el producto ${id} y no está disponible en cache`));
      })
    );
  }

  getAll(): Observable<IProduct[]> {
    const cacheKey = 'products-all';
    
    return this.http.get<IProductResponse>(this.apiUrl).pipe(
      map((response: IProductResponse) => {
        // Guardar en cache local
        this.localCache.set(cacheKey, response.products);
        console.log('Productos cacheados localmente');
        return response.products;
      }),
      catchError((error) => {
        console.warn('Error obteniendo productos, intentando cache local', error);
        
        // Intentar obtener de cache local
        const cachedProducts = this.localCache.get(cacheKey);
        if (cachedProducts) {
          console.log('Productos obtenidos desde cache local');
          return of(cachedProducts);
        }
        
        return throwError(() => new Error('No se pudieron obtener los productos y no están disponibles en cache'));
      })
    );
  }

  searchProducts(query: string): Observable<IProduct[]> {
    const cacheKey = `products-search-${query}`;
    
    return this.http.get<IProductResponse>(`${this.apiUrl}/search`, {
      params: { q: query }
    }).pipe(
      map((response: IProductResponse) => {
        // Guardar en cache local
        this.localCache.set(cacheKey, response.products);
        console.log(`Búsqueda "${query}" cacheada localmente`);
        return response.products;
      }),
      catchError((error) => {
        console.warn(`Error en búsqueda "${query}", intentando cache local`, error);
        
        // Intentar obtener de cache local
        const cachedProducts = this.localCache.get(cacheKey);
        if (cachedProducts) {
          console.log(`Búsqueda "${query}" obtenida desde cache local`);
          return of(cachedProducts);
        }
        
        return throwError(() => new Error(`No se pudo realizar la búsqueda "${query}" y no está disponible en cache`));
      })
    );
  }

  //'https://dummyjson.com/products/add'
  save(product: IProduct): Observable<any> {
    return this.http.post(`${this.apiUrl}/add`, product).pipe(
      map((response) => {
        // Invalidar cache después de crear
        this.invalidateCache('products-all');
        console.log('Cache invalidado después de crear producto');
        return response;
      }),
      catchError((error) => {
        console.error('Error guardando producto', error);
        return throwError(() => new Error('No se pudo guardar el producto. Verifica tu conexión.'));
      })
    );
  }

  //'https://dummyjson.com/products/1'
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      map((response) => {
        // Invalidar cache después de eliminar
        this.invalidateCache('products-all');
        this.invalidateCache(`product-${id}`);
        console.log('Cache invalidado después de eliminar producto');
        return response;
      }),
      catchError((error) => {
        console.error('Error eliminando producto', error);
        return throwError(() => new Error('No se pudo eliminar el producto. Verifica tu conexión.'));
      })
    );
  }

  /**
   * Pre-carga productos populares para uso offline
   */
  async preloadPopularProducts(): Promise<void> {
    const popularUrls = [
      `${this.apiUrl}?limit=10&skip=0`,
      `${this.apiUrl}/search?q=phone`,
      `${this.apiUrl}/search?q=laptop`
    ];

    for (const url of popularUrls) {
      await this.cacheService.preloadUrl(url);
    }
    
    console.log('Productos populares pre-cargados en cache');
  }

  /**
   * Invalida entradas específicas del cache local
   */
  private invalidateCache(pattern: string): void {
    const keysToDelete = Array.from(this.localCache.keys()).filter(key => 
      key.includes(pattern)
    );
    
    keysToDelete.forEach(key => this.localCache.delete(key));
  }

  /**
   * Limpia todo el cache local
   */
  clearLocalCache(): void {
    this.localCache.clear();
    console.log('Cache local limpiado');
  }

  /**
   * Obtiene estadísticas del cache local
   */
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.localCache.size,
      keys: Array.from(this.localCache.keys())
    };
  }

}
