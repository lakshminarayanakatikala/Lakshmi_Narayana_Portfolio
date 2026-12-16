import { ChangeDetectionStrategy, Component } from '@angular/core';
import { marqueeItems, skillGroups } from '../../data/skills.data';
import { Card } from '../../shared/ui/card';
import { Chip } from '../../shared/ui/chip';
import { Icon3d } from '../../shared/ui/icon-3d';
import { Marquee } from '../../shared/ui/marquee';
import { Reveal } from '../../shared/ui/reveal.directive';
import { SectionHeading } from '../../shared/ui/section-heading';

@Component({
  selector: 'app-skills',
  imports: [Card, Chip, Icon3d, Marquee, Reveal, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" aria-labelledby="skills-title">
      <div class="container-x">
        <app-section-heading
          eyebrow="Skills"
          title="A toolkit for the whole stack."
          lead="Grouped by what each tool does for a product, not ranked by percentages."
        />
        <h2 id="skills-title" class="sr-only">Skills</h2>

        <div class="mt-12 grid grid-flow-dense gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          @for (g of groups; track g.id; let i = $index) {
            <div
              [class]="g.size === 'lg' ? 'sm:col-span-2 lg:col-span-4' : 'lg:col-span-2'"
              class="group min-w-0"
              appReveal
              [revealDelay]="(i % 3) * 0.07"
            >
              <app-card class="h-full">
                <div class="mb-5 flex items-start justify-between gap-4">
                  <div
                    class="transition-transform duration-500 ease-[var(--ease)] group-hover:-translate-y-1.5 group-hover:rotate-[-4deg] group-focus-within:-translate-y-1.5"
                  >
                    <app-icon-3d [kind]="g.icon" [size]="64" />
                  </div>
                  <span class="font-mono text-xs text-muted">{{ g.items.length }} items</span>
                </div>
                <h3 class="text-2xl font-semibold">{{ g.title }}</h3>
                <p class="mt-1.5 mb-5 text-sm text-muted">{{ g.blurb }}</p>
                <ul class="flex flex-wrap gap-2">
                  @for (item of g.items; track item) {
                    <li><app-chip>{{ item }}</app-chip></li>
                  }
                </ul>
              </app-card>
            </div>
          }
        </div>

        <div class="mt-14" appReveal>
          <app-marquee [items]="marquee" />
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = skillGroups;
  protected readonly marquee = marqueeItems;
}
