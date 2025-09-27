import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SClaseComponent } from './s-clase.component';

describe('SClaseComponent', () => {
  let component: SClaseComponent;
  let fixture: ComponentFixture<SClaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SClaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SClaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
