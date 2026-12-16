import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { VisualKind } from '../../data/projects.data';
import { FreshbasketVisual } from './freshbasket-visual';
import { MftVisual } from './mft-visual';
import { ZestbotVisual } from './zestbot-visual';

/**
 * Shows a real screenshot when `image` is set in projects.data.ts,
 * otherwise the matching coded mockup. Switching needs no code changes.
 */
@Component({
  selector: 'app-project-visual',
  imports: [NgOptimizedImage, ZestbotVisual, MftVisual, FreshbasketVisual],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    @if (image()) {
      <div class="relative aspect-[16/10] overflow-hidden rounded-xl border border-border">
        <img
          [ngSrc]="image()!"
          fill
          [alt]="alt()"
          sizes="(min-width: 1024px) 50vw, 100vw"
          class="object-cover object-top"
        />
      </div>
    } @else {
      @switch (kind()) {
        @case ('zestbot') {
          <app-zestbot-visual />
        }
        @case ('mft') {
          <app-mft-visual />
        }
        @case ('freshbasket') {
          <app-freshbasket-visual />
        }
      }
    }
  `,
})
export class ProjectVisual {
  readonly kind = input.required<VisualKind>();
  readonly image = input<string | undefined>(undefined);
  readonly alt = input('Project screenshot');
}
