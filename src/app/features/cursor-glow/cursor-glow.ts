import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

/** Soft cursor-following glow. Desktop pointers only (never on touch), skipped for reduced motion. */
@Component({
  selector: 'app-cursor-glow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div
    #glow
    aria-hidden="true"
    class="pointer-events-none fixed top-0 left-0 z-0 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-500"
    style="background: radial-gradient(circle, rgb(198 255 61 / 0.12), rgb(45 212 191 / 0.06) 40%, transparent 70%); will-change: transform"
  ></div>`,
})
export class CursorGlow {
  private readonly glow = viewChild.required<ElementRef<HTMLElement>>('glow');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const ok =
        matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!ok) return;
      const el = this.glow().nativeElement;
      let raf = 0;
      let x = 0;
      let y = 0;
      const paint = () => {
        raf = 0;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      };
      const move = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        el.style.opacity = '1';
        raf ||= requestAnimationFrame(paint);
      };
      const hide = () => (el.style.opacity = '0');
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', hide);
      destroyRef.onDestroy(() => {
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerleave', hide);
        if (raf) cancelAnimationFrame(raf);
      });
    });
  }
}
