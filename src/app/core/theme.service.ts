import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';
const KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>('dark');

  constructor() {
    // Read after hydration so server and client first render match;
    // the inline script in index.html already painted the right theme.
    afterNextRender(() => {
      const t = this.read();
      this.theme.set(t);
      this.apply(t);
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.apply(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage can be blocked: the choice just won't persist */
    }
  }

  private read(): Theme {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      /* ignore */
    }
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  private apply(t: Theme): void {
    this.doc.documentElement.setAttribute('data-theme', t);
    this.doc
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', t === 'dark' ? '#0a0a0f' : '#f6f4ee');
  }
}
