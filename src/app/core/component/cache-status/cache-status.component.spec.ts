import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CacheStatusComponent } from './cache-status.component';
import { CacheService } from '../../service/cache.service';
import { of } from 'rxjs';

describe('CacheStatusComponent', () => {
  let component: CacheStatusComponent;
  let fixture: ComponentFixture<CacheStatusComponent>;
  let mockCacheService: jasmine.SpyObj<CacheService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('CacheService', ['clearCache', 'forceUpdate', 'getCacheInfo'], {
      cacheStatus$: of({ isOnline: true, isUpdating: false, hasUpdate: false }),
      online$: of(true)
    });

    await TestBed.configureTestingModule({
      imports: [CacheStatusComponent],
      providers: [
        { provide: CacheService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CacheStatusComponent);
    component = fixture.componentInstance;
    mockCacheService = TestBed.inject(CacheService) as jasmine.SpyObj<CacheService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
