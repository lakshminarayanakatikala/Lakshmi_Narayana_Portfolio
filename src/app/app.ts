import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { MotionService } from './core/motion.service';
import { CursorGlow } from './features/cursor-glow/cursor-glow';
import { Footer } from './features/footer/footer';
import { Navbar } from './features/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, CursorGlow],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-medium focus:text-accent-ink"
      >Skip to content</a
    >
    <app-cursor-glow />
    <app-navbar />
    <main id="main" tabindex="-1" class="outline-none">
      <router-outlet />
    </main>
    <app-footer />
  `,
})
export class App {
  private readonly motion = inject(MotionService);

  constructor() {
    afterNextRender(() => this.motion.start());

    // Sub-pages start at the top.
    inject(Router)
      .events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        if (e.urlAfterRedirects.startsWith('/projects/')) this.motion.scrollTop();
      });
  }
}
