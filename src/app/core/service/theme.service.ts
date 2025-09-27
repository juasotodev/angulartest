import { computed, effect, Injectable, signal } from '@angular/core';

export interface AppTheme {
  name: 'light' | 'dark';
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  collapsed = signal(true);
  appTheme = signal<'light' | 'dark'>('light'); // THEME
  themes: AppTheme[] = [
    { name: 'light', icon: 'light_mode' },
    { name: 'dark', icon: 'dark_mode' }
  ];
  selectedTheme = computed(() => {
    return this.themes.find(t => t.name === this.appTheme());
  });

  getThemes() {
    return this.themes;
  }

  setTheme(theme: 'light' | 'dark') {
    this.appTheme.set(theme);
  }

  setSystemTheme = effect(() => {
    const appTheme = this.appTheme();
    document.body.style.colorScheme = appTheme;
  });

}
