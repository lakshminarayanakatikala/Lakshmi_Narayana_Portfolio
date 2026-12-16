import { Directive, ElementRef, afterNextRender, inject, input, DestroyRef } from '@angular/core';

/**
 * Spotlight (pointer-following glow) and optional tilt for cards.
 * Only active for real hover pointers and when motion is allowed.
 * Writes CSS variables and `transform` only, batched in requestAnimationFrame.
 */
@Directive({
  selector: '[appPointerFx]',
  host: { '[attr.data-spot]': '""' },
})
export class PointerFx {
  readonly tilt = input(false);
  readonly tiltMax = input(6);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fine || reduced) return;

      let raf = 0;
      let x = 0;
      let y = 0;
      const apply = () => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const px = (x - r.left) / r.width;
        const py = (y - r.top) / r.height;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        if (this.tilt()) {
          const m = this.tiltMax();
          el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * m}deg) rotateY(${(px - 0.5) * m}deg) translate3d(0,-2px,0)`;
        }
      };
      const move = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        raf ||= requestAnimationFrame(apply);
      };
      const leave = () => {
        if (this.tilt()) el.style.transform = '';
      };
      el.style.transition = 'transform 0.35s cubic-bezier(0.22,1,0.36,1)';
      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', leave);
      destroyRef.onDestroy(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        if (raf) cancelAnimationFrame(raf);
      });
    });
  }
}
