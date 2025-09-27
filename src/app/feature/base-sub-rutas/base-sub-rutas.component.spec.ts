import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseSubRutasComponent } from './base-sub-rutas.component';

describe('BaseSubRutasComponent', () => {
  let component: BaseSubRutasComponent;
  let fixture: ComponentFixture<BaseSubRutasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseSubRutasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaseSubRutasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
