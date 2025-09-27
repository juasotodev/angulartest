import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifecycleManagerComponent } from './lifecycle-manager.component';

describe('LifecycleManagerComponent', () => {
  let component: LifecycleManagerComponent;
  let fixture: ComponentFixture<LifecycleManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifecycleManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifecycleManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
