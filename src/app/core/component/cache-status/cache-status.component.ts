import { Component, inject } from '@angular/core';
import { CacheService } from '../../service/cache.service';
import { AsyncPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-cache-status',
  imports: [
    AsyncPipe,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatBadgeModule,
    MatTooltipModule
  ],
  templateUrl: './cache-status.component.html',
  styleUrl: './cache-status.component.scss'
})
export class CacheStatusComponent {
  cacheService = inject(CacheService);
  
  cacheStatus$ = this.cacheService.cacheStatus$;
  isOnline$ = this.cacheService.online$;

  async onClearCache() {
    await this.cacheService.clearCache();
  }

  async onForceUpdate() {
    await this.cacheService.forceUpdate();
  }

  async showCacheInfo() {
    const info = await this.cacheService.getCacheInfo();
    console.log('Cache Info:', info);
  }
}
