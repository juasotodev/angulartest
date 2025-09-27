import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SAtributoComponent } from './s-atributo.component';

describe('SAtributoComponent', () => {
  let component: SAtributoComponent;
  let fixture: ComponentFixture<SAtributoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SAtributoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SAtributoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
