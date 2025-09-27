import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticulaZComponent } from './particula-z.component';

describe('ParticulaZComponent', () => {
  let component: ParticulaZComponent;
  let fixture: ComponentFixture<ParticulaZComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticulaZComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParticulaZComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
