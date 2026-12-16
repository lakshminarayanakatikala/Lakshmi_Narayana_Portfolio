import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { MotionService } from '../../core/motion.service';
import { NavService } from '../../core/nav.service';
import { ThemeService } from '../../core/theme.service';
import { navLinks, profile } from '../../data/profile.data';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';

@Component({
  selector: 'app-navbar',
  imports: [Button, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'close()' },
  template: `
    <header
      class="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 [padding-top:max(0.75rem,env(safe-area-inset-top))]"
    >
      <nav
        aria-label="Primary"
        class="glass relative flex w-full max-w-5xl items-center justify-between gap-2 rounded-full py-2 pr-2 pl-3 transition-[background-color,box-shadow] duration-300"
        [class.shadow-2xl]="scrolled()"
        [class.shadow-black/30]="scrolled()"
      >
        <a
          href="/"
          (click)="onNav($event, 'home')"
          class="flex min-h-11 items-center gap-2 rounded-full pr-2 font-display text-lg font-bold tracking-tight"
          aria-label="Narayana, home (Lakshmi Narayana Katikala)"
        >
          <span
            class="grid size-9 place-items-center rounded-full bg-accent text-sm font-extrabold text-accent-ink"
            aria-hidden="true"
            >{{ initials }}</span
          >
          <span class="hidden sm:inline">Lakshmi Narayana<span class="text-accent-text">.</span></span>
        </a>

        <!-- Desktop links with sliding indicator -->
        <ul class="relative hidden items-center lg:flex" #linkList>
          <li
            class="pointer-events-none absolute top-0 left-0 h-full w-[100px] origin-left rounded-full bg-surface-2 transition-[transform,opacity] duration-500 ease-[var(--ease)]"
            [style.transform]="indicator().transform"
            [style.opacity]="indicator().opacity"
            aria-hidden="true"
          ></li>
          @for (l of links; track l.id) {
            <li class="relative">
              <a
                #linkEl
                [href]="'/#' + l.id"
                (click)="onNav($event, l.id)"
                class="relative flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors"
                [class.text-text]="active() === l.id"
                [class.text-muted]="active() !== l.id"
                [attr.aria-current]="active() === l.id ? 'true' : null"
                >{{ l.label }}</a
              >
            </li>
          }
        </ul>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            (click)="theme.toggle()"
            class="grid size-11 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-text"
            [attr.aria-label]="theme.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          >
            <span class="theme-sun"><app-icon name="sun" /></span>
            <span class="theme-moon"><app-icon name="moon" /></span>
          </button>
          <a appBtn href="/#contact" (click)="onNav($event, 'contact')" class="hidden sm:inline-flex">Hire me</a>

          <button
            type="button"
            class="relative grid size-11 cursor-pointer place-items-center rounded-full border border-border lg:hidden"
            [attr.aria-expanded]="open()"
            aria-controls="mobile-menu"
            [attr.aria-label]="open() ? 'Close menu' : 'Open menu'"
            (click)="toggle()"
          >
            <span class="relative block h-3.5 w-5" aria-hidden="true">
              <span
                class="absolute inset-x-0 top-0 h-0.5 rounded bg-current transition-transform duration-300"
                [class.translate-y-[6px]]="open()"
                [class.rotate-45]="open()"
              ></span>
              <span
                class="absolute inset-x-0 top-[6px] h-0.5 rounded bg-current transition-opacity duration-200"
                [class.opacity-0]="open()"
              ></span>
              <span
                class="absolute inset-x-0 bottom-0 h-0.5 rounded bg-current transition-transform duration-300"
                [class.-translate-y-[6px]]="open()"
                [class.-rotate-45]="open()"
              ></span>
            </span>
          </button>
        </div>
      </nav>
    </header>

    @if (open()) {
      <div
        id="mobile-menu"
        animate.enter="menu-in"
        animate.leave="menu-out"
        class="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg/95 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <ul class="flex flex-1 flex-col justify-center gap-1 landscape:max-h-none">
          @for (l of links; track l.id; let i = $index) {
            <li class="menu-link" [style.--i]="i">
              <a
                #menuLink
                [href]="'/#' + l.id"
                (click)="onNav($event, l.id)"
                class="flex min-h-14 items-baseline gap-4 border-b border-border py-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl"
                [class.text-accent-text]="active() === l.id"
              >
                <span class="font-mono text-xs text-muted">0{{ i + 1 }}</span>{{ l.label }}
              </a>
            </li>
          }
        </ul>
        <div class="menu-link mt-8 flex flex-wrap gap-3" [style.--i]="links.length">
          <a appBtn size="lg" href="/#contact" (click)="onNav($event, 'contact')">Hire me</a>
          <a appBtn size="lg" variant="ghost" [href]="resumeHref" download>Resume</a>
        </div>
      </div>
    }
  `,
  styles: `
    .theme-sun,
    .theme-moon {
      display: inline-flex;
    }
    :host-context(:root[data-theme='dark']) .theme-moon,
    :host-context(:root[data-theme='light']) .theme-sun {
      display: none;
    }
  `,
})
export class Navbar {
  protected readonly theme = inject(ThemeService);
  private readonly nav = inject(NavService);
  private readonly motion = inject(MotionService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly links = navLinks;
  protected readonly initials = profile.initials;
  protected readonly resumeHref = profile.resumeHref;

  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly active = signal('home');

  private readonly linkEls = viewChildren<ElementRef<HTMLElement>>('linkEl');
  private readonly linkList = viewChild<ElementRef<HTMLElement>>('linkList');
  private readonly menuLinks = viewChildren<ElementRef<HTMLElement>>('menuLink');
  private readonly box = signal<{ x: number; w: number } | null>(null);

  protected readonly indicator = computed(() => {
    const b = this.box();
    const onHome = this.nav.isHome();
    if (!b || !onHome) return { transform: 'translateX(0) scaleX(0.5)', opacity: '0' };
    return { transform: `translateX(${b.x}px) scaleX(${b.w / 100})`, opacity: '1' };
  });

  constructor() {
    effect(() => {
      this.active();
      this.linkEls();
      this.measure();
    });
    effect(() => {
      if (this.open()) queueMicrotask(() => this.menuLinks()[0]?.nativeElement.focus());
    });

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      const onResize = () => {
        this.measure();
        if (window.innerWidth >= 1024) this.close();
      };
      window.addEventListener('resize', onResize, { passive: true });

      // Active-section tracking
      const visible = new Map<string, number>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
          let best = '';
          let max = 0;
          for (const [id, r] of visible) if (r > max) [best, max] = [id, r];
          if (best) this.active.set(best);
        },
        { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.01, 0.25, 0.5, 1] },
      );
      const observe = () => {
        for (const l of navLinks) {
          const el = document.getElementById(l.id);
          if (el) io.observe(el);
        }
      };
      observe();
      const retry = setTimeout(observe, 800); // sections wrapped in @defer may appear a moment later

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        io.disconnect();
        clearTimeout(retry);
        this.motion.lockScroll(false);
      });
    });
  }

  private measure(): void {
    const list = this.linkList()?.nativeElement;
    // Index-based: don't read aria-current from the DOM, which updates after this effect runs.
    const el = this.linkEls()[navLinks.findIndex((l) => l.id === this.active())];
    if (!list || !el) return this.box.set(null);
    const parent = el.nativeElement.parentElement as HTMLElement;
    this.box.set({ x: parent.offsetLeft, w: parent.offsetWidth });
  }

  protected toggle(): void {
    const next = !this.open();
    this.open.set(next);
    this.motion.lockScroll(next);
  }

  protected close(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.motion.lockScroll(false);
  }

  protected onNav(e: Event, id: string): void {
    e.preventDefault();
    const wasOpen = this.open();
    this.close();
    // Wait a frame so scroll-lock is released before Lenis scrolls.
    if (wasOpen) setTimeout(() => this.nav.goTo(id), 60);
    else this.nav.goTo(id);
  }
}
