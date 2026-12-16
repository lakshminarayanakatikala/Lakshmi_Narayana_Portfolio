import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Infinite CSS marquee (transform only). Pauses on hover/focus; static + scrollable-wrap for reduced motion. */
@Component({
  selector: 'app-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'group block overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]',
    role: 'list',
    'aria-label': 'Technologies I work with',
  },
  template: `
    <div
      class="flex w-max gap-3 py-2 will-change-transform group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
      style="animation: marquee 38s linear infinite"
    >
      @for (copy of [0, 1]; track copy) {
        @for (item of items(); track item) {
          <span
            role="listitem"
            [attr.aria-hidden]="copy === 1 ? 'true' : null"
            class="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-sm text-muted"
          >
            <span class="size-1.5 rounded-full bg-accent" aria-hidden="true"></span>{{ item }}
          </span>
        }
      }
    </div>
  `,
})
export class Marquee {
  readonly items = input.required<string[]>();
}
