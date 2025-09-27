import { computed, inject, Injectable } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class ResponsiveService {

  private readonly small = '(max-width: 599px)';
  private readonly medium = '(min-width: 600px) and (max-width: 959px)';
  private readonly large = '(min-width: 960px) and (max-width: 1279px)';
  private readonly xlarge = '(min-width: 1280px)';

  breakpointObserver = inject(BreakpointObserver);
  screenwidth = toSignal(this.breakpointObserver.observe([
    this.small,
    this.medium,
    this.large,
    this.xlarge
  ]));

  isSmall = computed(() => this.screenwidth()?.breakpoints[this.small] ?? false);
  isMedium = computed(() => this.screenwidth()?.breakpoints[this.medium] ?? false);
  isLarge = computed(() => this.screenwidth()?.breakpoints[this.large] ?? false);
  isXlarge = computed(() => this.screenwidth()?.breakpoints[this.xlarge] ?? false);

  constructor() { }
}
