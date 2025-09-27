import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { of } from 'rxjs';
import { SwPush, SwUpdate } from '@angular/service-worker';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

describe('AppComponent', () => {

  const swUpdateMock = {
      isEnabled: false,
      available: of(),
      activated: of(),
      versionUpdates: of(),
      checkForUpdate: () => Promise.resolve(false),
      activateUpdate: () => Promise.resolve(false)
    }

     const swPushMock = {
      isEnabled: false,
      requestSubscription: () => Promise.resolve(null),
      messages: of(),
      notificationClicks: of(),
      subscription: of(null)
    }

    const matSnackBarMock = {
      open: () => ({
        onAction: () => of()
      })
    };

    const activatedRouteMock = {
      params: of({}),
      queryParams: of({}),
      fragment: of(''),
      data: of({}),
      url: of([]),
      outlet: 'primary',
      routeConfig: null,
      parent: null,
      firstChild: null,
      children: [],
      pathFromRoot: [],
      paramMap: of(),
      queryParamMap: of()
    };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        { provide: SwUpdate, useValue: swUpdateMock },
        { provide: SwPush, useValue: swPushMock },
        { provide: MatSnackBar, useValue: matSnackBarMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'tecyng' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('angular-19');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('angular-19');
  });
});
