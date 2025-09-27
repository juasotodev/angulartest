import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StylesComponentComponent } from './styles-component.component';

describe('StylesComponentComponent', () => {
  let component: StylesComponentComponent;
  let fixture: ComponentFixture<StylesComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StylesComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StylesComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
