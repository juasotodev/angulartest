import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HatButtonComponent } from './hat-button.component';

describe('HatButtonComponent', () => {
  let component: HatButtonComponent;
  let fixture: ComponentFixture<HatButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HatButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HatButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
