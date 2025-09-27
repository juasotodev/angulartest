import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticulaXComponent } from './particula-x.component';

describe('ParticulaXComponent', () => {
  let component: ParticulaXComponent;
  let fixture: ComponentFixture<ParticulaXComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticulaXComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParticulaXComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
