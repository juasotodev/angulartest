import { ComponentFixture, DeferBlockFixture, DeferBlockState, TestBed } from '@angular/core/testing';

import { DeferComponent } from './defer.component';

describe('DeferComponent', () => {
  let component: DeferComponent;
  let fixture: ComponentFixture<DeferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeferComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DeferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Defered Child component', () => {
    let deferBlocks: DeferBlockFixture[];

    beforeEach(async () => {
      fixture.detectChanges();
      await fixture.whenStable();

      deferBlocks = await fixture.getDeferBlocks();
    });

    describe('Hijo defer X', () => {
      let hijo1DeferBlock: DeferBlockFixture;
      beforeEach(async () => {
        hijo1DeferBlock = deferBlocks[0];
      });

      it('Should show placeholder initially', async () => {
        expect(fixture.nativeElement.textContent).toContain('Hover to load Particula X component');
      });

      it('Should transition to loading state', async () => {
        await hijo1DeferBlock.render(DeferBlockState.Loading);
        expect(fixture.nativeElement.textContent).toContain('Loading Particula X component...');
      });

    })
  })
});
