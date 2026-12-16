import { Directive, ElementRef, afterNextRender, computed, inject, input } from '@angular/core';
import { MotionService, RevealKind } from '../../core/motion.service';

/**
 * `<div appReveal>` / `appReveal="left"` / `[revealDelay]="0.1"`.
 * The hidden state is set by CSS (only when JS + motion are allowed), so
 * prerendered HTML is fully visible without JS and never flashes.
 */
@Directive({
  selector: '[appReveal]',
  host: { '[attr.data-reveal]': 'kind()' },
})
export class Reveal {
  readonly appReveal = input<RevealKind | ''>('up');
  readonly revealDelay = input(0);
  protected readonly kind = computed<RevealKind>(() => this.appReveal() || 'up');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const motion = inject(MotionService);
    afterNextRender(() => void motion.reveal(el, this.kind(), this.revealDelay()));
  }
}
