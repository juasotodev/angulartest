import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticulaYComponent } from './particula-y.component';

describe('ParticulaYComponent', () => {
  let component: ParticulaYComponent;
  let fixture: ComponentFixture<ParticulaYComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticulaYComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParticulaYComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
