import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'inline-flex items-center rounded-full border border-border bg-surface-2/60 px-3 py-1 font-mono text-[0.78rem] leading-5 text-muted',
    '[class.border-accent-text]': 'accent()',
    '[class.text-accent-text]': 'accent()',
  },
  template: `<ng-content />`,
})
export class Chip {
  readonly accent = input(false);
}
