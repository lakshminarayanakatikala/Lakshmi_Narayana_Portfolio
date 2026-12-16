import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Reveal } from './reveal.directive';

@Component({
  selector: 'app-section-heading',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block max-w-3xl' },
  template: `
    <p class="eyebrow mb-4 flex items-center gap-3" appReveal>
      <span class="h-px w-8 bg-accent-text/70" aria-hidden="true"></span>{{ eyebrow() }}
    </p>
    <h2 class="display-lg" appReveal [revealDelay]="0.08">{{ title() }}</h2>
    @if (lead()) {
      <p class="mt-5 max-w-2xl text-muted" appReveal [revealDelay]="0.16">{{ lead() }}</p>
    }
  `,
})
export class SectionHeading {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input('');
}
