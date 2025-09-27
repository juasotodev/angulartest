import { Injectable, inject } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';
import { BehaviorSubject, fromEvent, merge, of } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

export interface CacheStatus {
  isOnline: boolean;
  isUpdating: boolean;
  hasUpdate: boolean;
  cacheVersion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CacheService {
  private swUpdate = inject(SwUpdate);
  
  private cacheStatusSubject = new BehaviorSubject<CacheStatus>({
    isOnline: navigator.onLine,
    isUpdating: false,
    hasUpdate: false
  });

  public cacheStatus$ = this.cacheStatusSubject.asObservable();

  // Observable para detectar cambios en la conectividad
  public online$ = merge(
    of(navigator.onLine),
    fromEvent(window, 'online').pipe(map(() => true)),
    fromEvent(window, 'offline').pipe(map(() => false))
  ).pipe(startWith(navigator.onLine));

  constructor() {
    this.initializeCacheMonitoring();
    this.setupConnectivityMonitoring();
  }

  private initializeCacheMonitoring() {
    if (this.swUpdate.isEnabled) {
      // Monitorear actualizaciones del service worker
      this.swUpdate.versionUpdates.subscribe(evt => {
        switch (evt.type) {
          case 'VERSION_DETECTED':
            this.updateCacheStatus({ isUpdating: true });
            break;
          case 'VERSION_READY':
            this.updateCacheStatus({ 
              isUpdating: false, 
              hasUpdate: true,
              cacheVersion: evt.latestVersion.hash 
            });
            break;
          case 'VERSION_INSTALLATION_FAILED':
            this.updateCacheStatus({ isUpdating: false });
            break;
        }
      });

      // Verificar actualizaciones cada 30 segundos
      setInterval(() => {
        this.swUpdate.checkForUpdate();
      }, 30000);
    }
  }

  private setupConnectivityMonitoring() {
    this.online$.subscribe(isOnline => {
      this.updateCacheStatus({ isOnline });
    });
  }

  private updateCacheStatus(updates: Partial<CacheStatus>) {
    const currentStatus = this.cacheStatusSubject.value;
    this.cacheStatusSubject.next({ ...currentStatus, ...updates });
  }

  /**
   * Fuerza la actualización de la aplicación
   */
  public async forceUpdate(): Promise<void> {
    if (this.swUpdate.isEnabled && this.cacheStatusSubject.value.hasUpdate) {
      await this.swUpdate.activateUpdate();
      window.location.reload();
    }
  }

  /**
   * Limpia el cache del service worker
   */
  public async clearCache(): Promise<void> {
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
      );
      console.log('Cache limpiado exitosamente');
    }
  }

  /**
   * Obtiene información detallada del cache
   */
  public async getCacheInfo(): Promise<any> {
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      const cacheInfo = [];

      for (const cacheName of cacheNames) {
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        cacheInfo.push({
          name: cacheName,
          size: keys.length,
          urls: keys.map(request => request.url)
        });
      }

      return cacheInfo;
    }
    return [];
  }

  /**
   * Verifica si una URL específica está en cache
   */
  public async isUrlCached(url: string): Promise<boolean> {
    if ('caches' in window) {
      const response = await caches.match(url);
      return !!response;
    }
    return false;
  }

  /**
   * Pre-carga una URL específica en el cache
   */
  public async preloadUrl(url: string): Promise<void> {
    try {
      await fetch(url);
      console.log(`URL pre-cargada: ${url}`);
    } catch (error) {
      console.error(`Error al pre-cargar URL ${url}:`, error);
    }
  }
}
