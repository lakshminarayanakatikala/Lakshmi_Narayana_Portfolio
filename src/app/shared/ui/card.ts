import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PointerFx } from './pointer-fx.directive';

/** Surface with optional spotlight/tilt hover (desktop) and a soft static glow on touch. */
@Component({
  selector: 'app-card',
  hostDirectives: [{ directive: PointerFx, inputs: ['tilt', 'tiltMax'] }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'card block', '[class.p-5]': 'padded()', '[class.sm:p-7]': 'padded()' },
  template: `<ng-content />`,
})
export class Card {
  readonly padded = input(true);
}
