import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import type Lenis from 'lenis';

type Gsap = typeof import('gsap').gsap;
type ScrollTriggerPlugin = typeof import('gsap/ScrollTrigger').ScrollTrigger;
interface Libs {
  gsap: Gsap;
  ScrollTrigger: ScrollTriggerPlugin;
}

export type RevealKind = 'up' | 'left' | 'right' | 'scale' | 'fade';

const FROM: Record<RevealKind, gsap.TweenVars> = {
  up: { opacity: 0, y: 28 },
  left: { opacity: 0, x: -32 },
  right: { opacity: 0, x: 32 },
  scale: { opacity: 0, scale: 0.94 },
  fade: { opacity: 0 },
};

/**
 * Single entry point for all heavy motion. GSAP, ScrollTrigger and Lenis are
 * loaded with dynamic import() only in the browser and only when the visitor
 * has not asked for reduced motion. If anything fails, content stays visible.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly doc = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  /** True once we know motion is allowed (client only). */
  readonly enabled = signal(false);
  /** True for low-end devices: we skip decorative loops. */
  readonly lowEnd = signal(false);

  private libs?: Promise<Libs | null>;
  private lenis?: Lenis;
  private started = false;

  get reduced(): boolean {
    return !this.browser || matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** Called once from the root component after first render. */
  start(): void {
    if (!this.browser || this.started) return;
    this.started = true;

    const nav = navigator as Navigator & { deviceMemory?: number };
    this.lowEnd.set((nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2);

    if (this.reduced) {
      this.doc.documentElement.classList.remove('motion');
      return;
    }
    this.enabled.set(true);
    void this.load().then((l) => {
      if (l) this.startLenis(l);
    });
  }

  /** Lazy-load gsap + ScrollTrigger. Resolves null when motion is off or loading failed. */
  load(): Promise<Libs | null> {
    if (!this.browser || this.reduced) return Promise.resolve(null);
    this.libs ??= (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      } catch {
        // Never leave content hidden if the animation library fails.
        this.doc.documentElement.classList.remove('motion');
        return null;
      }
    })();
    return this.libs;
  }

  private async startLenis({ gsap, ScrollTrigger }: Libs): Promise<void> {
    try {
      const { default: LenisCtor } = await import('lenis');
      this.lenis = new LenisCtor({ autoRaf: false, lerp: 0.1, anchors: false });
      this.lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => this.lenis?.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } catch {
      /* native scrolling is fine */
    }
  }

  /** Fade/slide an element in once when it scrolls into view. */
  async reveal(el: HTMLElement, kind: RevealKind, delay = 0): Promise<void> {
    const l = await this.load();
    if (!l) return;
    const { gsap } = l;
    const done = () => {
      gsap.set(el, { clearProps: 'opacity,transform' });
      el.setAttribute('data-revealed', '');
    };
    gsap.fromTo(el, FROM[kind], {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.85,
      delay,
      ease: 'power3.out',
      onComplete: done,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  }

  /** Scrub a scaleY 0→1 line as the container scrolls through the viewport. */
  async drawLine(line: HTMLElement, container: HTMLElement): Promise<void> {
    const l = await this.load();
    if (!l) return;
    l.gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: container, start: 'top 65%', end: 'bottom 70%', scrub: 0.4 },
      },
    );
  }

  /** Move elements by `data-speed` as `trigger` scrolls out of view (hero parallax). */
  async parallax(trigger: HTMLElement, targets: HTMLElement[]): Promise<void> {
    const l = await this.load();
    if (!l || this.lowEnd()) return;
    for (const t of targets) {
      const speed = Number(t.dataset['speed'] ?? 0.3);
      l.gsap.to(t, {
        y: -120 * speed,
        ease: 'none',
        scrollTrigger: { trigger, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }
  }

  /** Smooth scroll to a section id, with graceful fallback. */
  scrollToId(id: string): void {
    if (!this.browser) return;
    const el = id === 'home' ? null : this.doc.getElementById(id);
    if (this.lenis) {
      this.lenis.scrollTo(el ?? 0, { offset: el ? -72 : 0, duration: 1.3 });
    } else if (el) {
      el.scrollIntoView({ behavior: this.reduced ? 'auto' : 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: this.reduced ? 'auto' : 'smooth' });
    }
  }

  /** Jump to the top instantly (used after route changes). */
  scrollTop(): void {
    if (!this.browser) return;
    if (this.lenis) this.lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }

  /** Lock/unlock page scroll (used by the full-screen menu). */
  lockScroll(lock: boolean): void {
    if (!this.browser) return;
    if (lock) this.lenis?.stop();
    else this.lenis?.start();
    this.doc.body.style.overflow = lock ? 'hidden' : '';
  }
}
