import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DemoService } from './core/service/demo.service';
import { InputSignalComponent } from './feature/v17_1/input-signal/input-signal.component';
import { InputModelComponent } from './feature/v17_2/input-model/input-model.component';
import { provideImgixLoader } from '@angular/common';
import { ViewChildComponent } from './feature/v17_2/view-child/view-child.component';
import { HatButtonComponent } from './feature/v17_3/hat-button/hat-button.component';
import { OutputComponent } from './feature/v17_3/output/output.component';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon'; 
import { HeaderComponent } from './core/component/theme/header/header.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ResponsiveService } from './core/service/responsive.service';
import { ThemeService } from './core/service/theme.service';
import { AxiosService } from './core/service/axios.service';
import { FetchService } from './core/service/fetch.service';
import { SwPush, SwUpdate } from '@angular/service-worker';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { CacheService } from './core/service/cache.service';
import { ProductService } from './feature/products/services/product.service';
import { environment } from '../environments/environment.development';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    // InputSignalComponent,
    // InputModelComponent,
    // ViewChildComponent,
    // HatButtonComponent,
    // OutputComponent,
    MatButtonModule, MatDividerModule, MatIconModule,
    MatSidenavModule,
    HeaderComponent,
    RouterLink
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [
    DemoService,
    provideImgixLoader("https://www.imgix.com/laquino")
  ]
})
export class AppComponent {
  axiosService = inject(AxiosService);
  fetchService = inject(FetchService);

  cacheService = inject(CacheService);
  productService = inject(ProductService);
  cacheStatus$ = this.cacheService.cacheStatus$;
  isOnline$ = this.cacheService.online$;


  title = 'angular-19';
  demoService = inject(DemoService);
  counter = signal(10); // numeric
  dobleCounter = computed(() => this.counter() * 2);

  nombre = signal('Leonardo');
  saludo = computed(() => `Hola, ${this.nombre()}`);
  id: number = 1;

  themingResponsiveService = inject(ResponsiveService);
  themeService = inject(ThemeService);

  themeSelectorMode = computed(() => {
    if (this.themingResponsiveService.isLarge() ||
      this.themingResponsiveService.isXlarge()
    ) {
      return 'side';
    }
    return 'over';
  })

  constructor(
    swUpdate: SwUpdate,
    swPush: SwPush,
    http: HttpClient,
    snackBar: MatSnackBar
  ) {
 
    swUpdate.versionUpdates.subscribe((evt) => {
      switch (evt.type) {
        case 'VERSION_DETECTED':
          console.log(`Se ha detectado una nueva versión: ${evt.version.hash}`);
          break;
        case 'VERSION_READY':
          console.log(`La nueva versión está lista para ser activada: ${evt.currentVersion.hash}`);
          const snack = snackBar.open('Nueva versión disponible', 'Actualizar');
          snack.onAction().subscribe(() => {
            window.location.reload();
          });
          break;
        case 'VERSION_INSTALLATION_FAILED':
          console.error(`La instalación de la nueva versión ha fallado: ${evt.error}`);
          break;
      }
    });

    swPush.messages.subscribe((message) => {
      console.log('Mensaje push recibido:', message);
    });

    const serverPublicKey = 'BJ3PpDLh57V1-GOfXezXi-8MWu1QuQxGwat_JHDphG0XmUcvPwD7fS5ZsmoDdf0Jd8qF_sDKkN30w9TiW51R1Z8';
    swPush.requestSubscription({
      serverPublicKey
    }).then((sub) => {
      console.log('Suscripción exitosa:', sub);
      http.post('http://localhost:3000/subscription', sub).subscribe(
        (response) => {
          console.log('Suscripción enviada al servidor:', response)
        },
      );
    })


    this.cacheStatus$.subscribe(status => {
      console.log('Cache status:', status);
      
      if (!status.isOnline) {
        snackBar.open('Sin conexión - usando datos en cache', '', {
          duration: 3000,
          panelClass: ['offline-snackbar']
        });
      }
      
      if (status.hasUpdate && !status.isUpdating) {
        const updateSnackBar = snackBar.open(
          'Nueva versión del cache disponible', 
          'Actualizar',
          { duration: 10000 }
        );
        
        updateSnackBar.onAction().subscribe(() => {
          this.cacheService.forceUpdate();
        });
      }
    });


  }

  ngOnInit() {
    console.log(this.demoService.valor);
    this.demoService.increment();
    this.demoService.increment();
    this.demoService.increment();

    this.init();
    this.initializeCacheFeatures();
  }

  init() {
    this.counter.set(20); // reset counter to 0
    this.counter.update(value => value + 1); // increment counter by 1
    this.fetchService.getData();
    this.axiosService.getData();

  }

  incrementId(){
    this.id++;
  }

  reciboInformacion(numberRandom: number) {
    console.log('El numero random es: ', numberRandom);
  }

  async initializeCacheFeatures() {
    try {
      // Pre-cargar productos populares para uso offline
      await this.productService.preloadPopularProducts();
      console.log('Cache de productos inicializado');

      // Mostrar información del cache en desarrollo
      if (!environment.production) {
        const cacheInfo = await this.cacheService.getCacheInfo();
        const productCacheStats = this.productService.getCacheStats();
        
        console.log('Cache del service worker:', cacheInfo);
        console.log('Cache local de productos:', productCacheStats);
      }
    } catch (error) {
      console.warn('Error inicializando cache:', error);
    }
  }

}
