import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import { NavService } from '../../core/nav.service';
import { navLinks, profile } from '../../data/profile.data';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="relative overflow-hidden border-t border-border pt-14 sm:pt-20" aria-label="Site footer">
      <div class="container-x relative z-10">
        <div class="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p class="display-lg max-w-xl">
              Have something to build?
              <a
                class="text-gradient underline decoration-transparent underline-offset-8 transition-[text-decoration-color] hover:decoration-accent-text"
                [href]="'mailto:' + profile.email"
                >Let's talk.</a
              >
            </p>
            <p class="mt-6 text-muted">{{ profile.email }}</p>
          </div>

          <nav aria-label="Footer">
            <h2 class="eyebrow mb-5 font-mono">Navigate</h2>
            <ul class="space-y-1">
              @for (l of links; track l.id) {
                <li>
                  <a
                    [href]="'/#' + l.id"
                    (click)="go($event, l.id)"
                    class="inline-flex min-h-11 items-center text-lg text-muted transition-colors hover:text-text"
                    >{{ l.label }}</a
                  >
                </li>
              }
            </ul>
          </nav>

          <div>
            <h2 class="eyebrow mb-5 font-mono">Elsewhere</h2>
            <ul class="space-y-1">
              <li>
                <a
                  [href]="profile.github.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-11 items-center gap-2 text-lg text-muted transition-colors hover:text-text"
                  ><app-icon name="github" [size]="18" />GitHub</a
                >
              </li>
              <li>
                <a
                  [href]="profile.linkedin.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex min-h-11 items-center gap-2 text-lg text-muted transition-colors hover:text-text"
                  ><app-icon name="linkedin" [size]="18" />LinkedIn</a
                >
              </li>
              <li>
                <a
                  [href]="'mailto:' + profile.email"
                  class="inline-flex min-h-11 items-center gap-2 text-lg text-muted transition-colors hover:text-text"
                  ><app-icon name="mail" [size]="18" />Email</a
                >
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-sm text-muted">
          <p>© {{ year() }} {{ profile.name }}. Built with Angular.</p>
          <button
            type="button"
            (click)="top()"
            class="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border px-5 text-text transition-[transform,border-color] hover:-translate-y-0.5 hover:border-border-strong"
          >
            Back to top <app-icon name="arrowUp" [size]="16" />
          </button>
        </div>
      </div>

      <!-- Giant wordmark that bleeds off the bottom edge -->
      <div
        aria-hidden="true"
        class="pointer-events-none -mt-2 select-none text-center font-display leading-[0.8] font-extrabold tracking-[-0.06em] whitespace-nowrap text-transparent"
        style="font-size: clamp(2rem, 9.4vw, 11rem); -webkit-text-stroke: 1px var(--border-strong); transform: translateY(14%); mask-image: linear-gradient(#000 40%, transparent 100%); -webkit-mask-image: linear-gradient(#000 40%, transparent 100%)"
      >
        LAKSHMI NARAYANA
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly profile = profile;
  protected readonly links = navLinks;
  protected readonly year = signal(2026);
  private readonly nav = inject(NavService);

  constructor() {
    afterNextRender(() => this.year.set(new Date().getFullYear()));
  }

  protected go(e: Event, id: string): void {
    e.preventDefault();
    this.nav.goTo(id);
  }

  protected top(): void {
    this.nav.goTo('home');
  }
}
