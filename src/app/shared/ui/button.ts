import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';
import { Icon } from './icon';

/**
 * `<a appBtn>` or `<button appBtn variant="ghost" arrow>`.
 * One lime-filled (primary) button per viewport is the design rule.
 */
@Component({
  selector: 'a[appBtn], button[appBtn]',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
  template: `
    <span class="relative z-10 inline-flex items-center gap-2"><ng-content /></span>
    @if (arrow()) {
      <span
        class="relative z-10 inline-flex transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-px group-focus-visible:translate-x-1"
      >
        <app-icon [name]="icon()" [size]="18" />
      </span>
    }
  `,
})
export class Button {
  readonly variant = input<'primary' | 'ghost' | 'soft'>('primary');
  readonly size = input<'md' | 'lg'>('md');
  readonly arrow = input(false, { transform: booleanAttribute });
  readonly icon = input('arrowUpRight');

  protected readonly classes = computed(() => {
    const base =
      'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap select-none cursor-pointer ' +
      'min-h-11 transition-[transform,box-shadow,background-color,border-color] duration-300 active:scale-[0.97] ' +
      (this.size() === 'lg' ? 'px-7 py-3.5 text-base' : 'px-5 py-2.5 text-sm');
    switch (this.variant()) {
      case 'primary':
        return `${base} bg-accent text-accent-ink hover:shadow-[var(--shadow-glow)] hover:-translate-y-0.5`;
      case 'soft':
        return `${base} bg-surface-2 text-text border border-border hover:border-border-strong`;
      default:
        return `${base} border border-border-strong text-text hover:bg-surface-2`;
    }
  });
}
