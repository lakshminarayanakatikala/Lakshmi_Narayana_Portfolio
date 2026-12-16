import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { MotionService } from '../../core/motion.service';
import { NavService } from '../../core/nav.service';
import { profile } from '../../data/profile.data';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';
import { HeroScene } from './hero-scene';

@Component({
  selector: 'app-hero',
  imports: [Button, Icon, HeroScene],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="home"
      aria-labelledby="hero-title"
      class="relative isolate flex min-h-svh items-center overflow-clip pt-28 pb-16 landscape:max-lg:min-h-0 landscape:max-lg:pt-24"
    >
      <!-- Gradient mesh background (transform-only drift) -->
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          class="absolute -top-1/4 -left-1/4 size-[70vmax] rounded-full opacity-[0.16]"
          style="background: radial-gradient(circle, var(--grad-a), transparent 65%); animation: drift 18s ease-in-out infinite"
        ></div>
        <div
          class="absolute -right-1/4 bottom-[-20%] size-[60vmax] rounded-full opacity-[0.14]"
          style="background: radial-gradient(circle, var(--grad-b), transparent 65%); animation: drift 22s ease-in-out infinite reverse"
        ></div>
        <div
          class="absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_at_30%_30%,#000,transparent_70%)]"
          style="background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px); background-size: 64px 64px"
        ></div>
      </div>

      @defer (on idle) {
        <app-hero-scene />
      } @placeholder {
        <div class="absolute inset-0" aria-hidden="true"></div>
      }

      <div class="container-x relative z-10">
        <div class="max-w-4xl">
          <div class="rise mb-7 flex flex-wrap items-center gap-3" style="--i: 0">
            @if (profile.openToWork) {
              <span
                class="glass inline-flex min-h-9 items-center gap-2.5 rounded-full px-4 text-sm font-medium"
              >
                <span class="relative flex size-2.5" aria-hidden="true">
                  <span
                    class="absolute inline-flex size-full rounded-full bg-accent"
                    style="animation: pulse-dot 2s ease-in-out infinite"
                  ></span>
                  <span class="relative inline-flex size-2.5 rounded-full bg-accent"></span>
                </span>
                Open to work
              </span>
            }
            <span class="inline-flex items-center gap-1.5 text-sm text-muted">
              <app-icon name="pin" [size]="16" />{{ profile.location }}
            </span>
          </div>

          <h1 id="hero-title" class="display-xl">
            <span class="rise block" style="--i: 1">Lakshmi</span>
            <span class="rise block" style="--i: 2">Narayana</span>
            <span class="rise text-gradient block pb-[0.08em]" style="--i: 3">Katikala</span>
          </h1>

          <p class="rise mt-7 font-display text-xl font-medium sm:text-2xl lg:text-3xl" style="--i: 4">
            <span class="sr-only">Full-Stack Developer · MERN · Spring Boot</span>
            <span aria-hidden="true" class="inline-flex flex-wrap items-baseline gap-x-3">
              <span>Full-Stack Developer</span>
              <span class="text-muted">·</span>
              <span class="inline-grid text-accent-text">
                @for (r of rotating; track r; let i = $index) {
                  <span
                    class="col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[var(--ease)]"
                    [class.opacity-0]="i !== index()"
                    [class.translate-y-3]="i !== index()"
                    >{{ r }}</span
                  >
                }
              </span>
            </span>
          </p>

          <p class="rise mt-5 max-w-xl text-muted" style="--i: 5">{{ profile.pitch }}</p>

          <div class="rise mt-9 flex flex-wrap items-center gap-3" style="--i: 6">
            <a appBtn size="lg" arrow href="/#projects" (click)="go($event, 'projects')">View projects</a>
            <a appBtn size="lg" variant="ghost" icon="download" arrow [href]="profile.resumeHref" download
              >Download resume</a
            >
          </div>

          <ul class="rise mt-9 flex items-center gap-2" style="--i: 7" aria-label="Social links">
            <li>
              <a
                [href]="profile.github.href"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (opens in a new tab)"
                class="grid size-11 place-items-center rounded-full border border-border text-muted transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-border-strong hover:text-text"
                ><app-icon name="github"
              /></a>
            </li>
            <li>
              <a
                [href]="profile.linkedin.href"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                class="grid size-11 place-items-center rounded-full border border-border text-muted transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-border-strong hover:text-text"
                ><app-icon name="linkedin"
              /></a>
            </li>
            <li>
              <a
                [href]="'mailto:' + profile.email"
                aria-label="Email me"
                class="grid size-11 place-items-center rounded-full border border-border text-muted transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-border-strong hover:text-text"
                ><app-icon name="mail"
              /></a>
            </li>
          </ul>
        </div>
      </div>

      <a
        href="/#about"
        (click)="go($event, 'about')"
        class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase md:flex landscape:max-lg:hidden"
        aria-label="Scroll to About"
      >
        Scroll
        <span class="flex h-8 w-px overflow-hidden bg-border-strong" aria-hidden="true">
          <span class="h-3 w-px bg-accent" style="animation: float 2s ease-in-out infinite"></span>
        </span>
      </a>
    </section>
  `,
})
export class Hero {
  protected readonly profile = profile;
  protected readonly rotating = ['MERN', 'Spring Boot', 'Node.js', 'Angular + React'];
  protected readonly index = signal(0);
  private readonly nav = inject(NavService);

  constructor() {
    const motion = inject(MotionService);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (motion.reduced) return;
      const id = setInterval(() => this.index.update((i) => (i + 1) % this.rotating.length), 2600);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }

  protected go(e: Event, id: string): void {
    e.preventDefault();
    this.nav.goTo(id);
  }
}
