import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
} from '@angular/core';
import { MotionService } from '../../core/motion.service';
import type { Icon3dKind } from '../../data/skills.data';
import { Icon3d } from '../../shared/ui/icon-3d';

interface Floater {
  kind: Icon3dKind;
  cls: string;
  size: number;
  rot: number;
  speed: number;
  delay: number;
}

/**
 * Hero accents: floating 3D-style icons with scroll parallax plus a glass "terminal" card.
 * Pure CSS/SVG (no WebGL), so it is light on low-end devices; loaded with @defer (on idle).
 * Static for reduced motion and low-end hardware.
 */
@Component({
  selector: 'app-hero-scene',
  imports: [Icon3d],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'pointer-events-none absolute inset-0 z-0', 'aria-hidden': 'true' },
  template: `
    @for (f of floaters; track f.kind) {
      <div [class]="f.cls" [attr.data-speed]="f.speed">
        <div
          [style.--r]="f.rot + 'deg'"
          [style.animation]="motion.lowEnd() ? 'none' : 'float ' + (6 + f.delay) + 's ease-in-out infinite'"
          [style.animation-delay.s]="-f.delay"
          style="filter: drop-shadow(0 18px 24px rgb(0 0 0 / 0.35))"
        >
          <app-icon-3d [kind]="f.kind" [size]="f.size" />
        </div>
      </div>
    }

    <div
      class="glass absolute right-[var(--gutter)] bottom-[14%] hidden w-[min(25rem,34vw)] rounded-2xl p-4 font-mono text-xs leading-6 shadow-2xl shadow-black/30 xl:block"
      data-speed="0.25"
    >
      <div class="mb-3 flex items-center gap-1.5">
        <span class="size-2.5 rounded-full bg-[#ff5f57]"></span>
        <span class="size-2.5 rounded-full bg-[#febc2e]"></span>
        <span class="size-2.5 rounded-full bg-[#28c840]"></span>
        <span class="ml-2 text-muted">api.http</span>
      </div>
      <p><span class="text-accent-text">POST</span> /api/auth/otp/verify</p>
      <p class="text-muted">Authorization: Bearer &lt;jwt&gt;</p>
      <p><span class="text-accent-text">200</span> OK <span class="text-muted">· role: manager</span></p>
      <p class="mt-2"><span class="text-accent-text">GET</span> /api/onboarding/pending</p>
      <p><span class="text-accent-text">200</span> OK</p>
    </div>
  `,
})
export class HeroScene {
  protected readonly motion = inject(MotionService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly floaters: Floater[] = [
    { kind: 'server', cls: 'absolute top-[16%] right-[6%] hidden sm:block lg:right-[30%]', size: 84, rot: -8, speed: 0.55, delay: 0 },
    { kind: 'database', cls: 'absolute top-[30%] right-[3%] lg:right-[8%]', size: 96, rot: 6, speed: 0.9, delay: 1.2 },
    { kind: 'shield', cls: 'absolute top-[58%] right-[22%] hidden md:block lg:right-[40%]', size: 64, rot: 10, speed: 0.4, delay: 2 },
    { kind: 'code', cls: 'absolute top-[12%] right-[34%] hidden lg:block', size: 70, rot: 4, speed: 0.7, delay: 0.6 },
    { kind: 'layers', cls: 'absolute bottom-[10%] right-[8%] hidden lg:block xl:hidden', size: 76, rot: -6, speed: 0.5, delay: 1.7 },
  ];

  constructor() {
    afterNextRender(() => {
      const hero = this.host.closest<HTMLElement>('#home');
      if (!hero) return;
      const targets = Array.from(this.host.querySelectorAll<HTMLElement>('[data-speed]'));
      void this.motion.parallax(hero, targets);
    });
  }
}
