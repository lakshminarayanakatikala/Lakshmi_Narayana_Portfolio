import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  DestroyRef,
} from '@angular/core';

/** The 7 real payout components. Weights are ILLUSTRATIVE only (they are not real data). */
export const earningsComponents = [
  { name: 'Base pay', color: '#c6ff3d', weight: 34 },
  { name: 'Surge pricing', color: '#2dd4bf', weight: 16 },
  { name: 'Weather incentives', color: '#7ee7ff', weight: 9 },
  { name: 'Tips', color: '#b9a4ff', weight: 8 },
  { name: 'Joining bonuses', color: '#ffd37a', weight: 10 },
  { name: 'Referral rewards', color: '#ff9fc2', weight: 8 },
  { name: 'Performance incentives', color: '#ffb08a', weight: 15 },
];

const R = 70;
const C = 2 * Math.PI * R;

@Component({
  selector: 'app-earnings-donut',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <figure class="m-0 grid items-center gap-6 sm:grid-cols-[auto_1fr]">
      <svg viewBox="0 0 200 200" class="mx-auto size-44 sm:size-52" role="img" aria-label="Illustrative donut chart of the seven earnings components">
        <g transform="rotate(-90 100 100)">
          @for (s of segments; track s.name; let i = $index) {
            <circle
              cx="100"
              cy="100"
              [attr.r]="r"
              fill="none"
              [attr.stroke]="s.color"
              stroke-width="22"
              [attr.stroke-dasharray]="s.dash + ' ' + (circ - s.dash)"
              [attr.stroke-dashoffset]="-s.offset"
              class="seg"
              [class.seg-in]="seen()"
              [style.transition-delay.ms]="i * 90"
              [style.opacity]="hover() === null || hover() === i ? null : 0.25"
              style="transform-origin: 100px 100px"
            />
          }
        </g>
        <text x="100" y="97" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700" font-family="var(--font-display)">Earnings</text>
        <text x="100" y="114" text-anchor="middle" fill="var(--text-muted)" font-size="9.5" font-family="var(--font-mono)">7 components</text>
      </svg>

      <figcaption>
        <ul class="grid gap-1.5 text-sm">
          @for (s of segments; track s.name; let i = $index) {
            <li
              class="flex items-center gap-3 rounded-lg px-2 py-1 transition-colors hover:bg-surface-2 focus-within:bg-surface-2"
              (mouseenter)="hover.set(i)"
              (mouseleave)="hover.set(null)"
            >
              <span class="size-3 shrink-0 rounded-full" [style.background]="s.color"></span>{{ s.name }}
            </li>
          }
        </ul>
        <p class="mt-3 text-xs text-muted">Illustrative proportions, not real data.</p>
      </figcaption>
    </figure>
  `,
  styles: `
    :host-context(.motion) .seg {
      opacity: 0;
      transform: scale(0.9);
      transition:
        opacity 0.6s var(--ease),
        transform 0.6s var(--ease);
    }
    :host-context(.motion) .seg-in {
      opacity: 1;
      transform: none;
    }
  `,
})
export class EarningsDonut {
  protected readonly r = R;
  protected readonly circ = C;
  protected readonly seen = signal(false);
  protected readonly hover = signal<number | null>(null);

  protected readonly segments = (() => {
    const total = earningsComponents.reduce((n, c) => n + c.weight, 0);
    let acc = 0;
    return earningsComponents.map((c) => {
      const dash = (c.weight / total) * C - 2; // 2px gap
      const seg = { ...c, dash, offset: acc };
      acc += (c.weight / total) * C;
      return seg;
    });
  })();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return this.seen.set(true);
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            this.seen.set(true);
            io.disconnect();
          }
        },
        { threshold: 0.3 },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}
