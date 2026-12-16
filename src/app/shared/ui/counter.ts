import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
  DestroyRef,
} from '@angular/core';

/** Animated number. Renders the final value on the server and for reduced motion. */
@Component({
  selector: 'app-counter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'tabular-nums' },
  template: `{{ display() ?? format(value()) }}{{ suffix() }}`,
})
export class Counter {
  readonly value = input.required<number>();
  readonly decimals = input(0);
  readonly suffix = input('');
  protected readonly display = signal<string | null>(null);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let raf = 0;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          const target = this.value();
          const start = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 4);
            this.display.set(this.format(target * eased));
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          this.display.set(this.format(0));
          raf = requestAnimationFrame(tick);
        },
        { threshold: 0.6 },
      );
      io.observe(el);
      destroyRef.onDestroy(() => {
        io.disconnect();
        cancelAnimationFrame(raf);
      });
    });
  }

  protected format(n: number): string {
    return n.toFixed(this.decimals());
  }
}
