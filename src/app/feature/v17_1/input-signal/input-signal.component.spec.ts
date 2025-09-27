import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputSignalComponent } from './input-signal.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('InputSignalComponent', () => {
  let component: InputSignalComponent;
  let fixture: ComponentFixture<InputSignalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputSignalComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputSignalComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput("firstName","pepe");
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
