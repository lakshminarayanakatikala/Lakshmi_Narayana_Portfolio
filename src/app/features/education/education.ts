import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../data/profile.data';
import { Card } from '../../shared/ui/card';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';

@Component({
  selector: 'app-education',
  imports: [Card, Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="pb-[var(--section-y)]" aria-labelledby="education-title">
      <div class="container-x">
        <div appReveal>
          <app-card>
            <div class="flex flex-col gap-6 sm:flex-row sm:items-center">
              <span
                class="grid size-16 shrink-0 place-items-center rounded-2xl bg-accent text-accent-ink"
                aria-hidden="true"
              >
                <app-icon name="graduation" [size]="30" />
              </span>
              <div class="min-w-0 flex-1">
                <h2 id="education-title" class="eyebrow mb-1.5">Education &amp; certifications</h2>
                <p class="font-display text-2xl font-semibold sm:text-3xl">{{ edu.degree }}</p>
                <p class="mt-1 text-muted">{{ edu.school }} · {{ edu.years }}</p>
                @if (certs.length) {
                  <ul class="mt-3 flex flex-wrap gap-2 text-sm text-muted">
                    @for (c of certs; track c) {
                      <li class="rounded-full border border-border px-3 py-1">{{ c }}</li>
                    }
                  </ul>
                }
              </div>
              <div class="sm:text-right">
                <p class="font-display text-5xl font-bold tracking-tight text-gradient">{{ edu.cgpa }}</p>
                <p class="text-sm text-muted">CGPA</p>
              </div>
            </div>
          </app-card>
        </div>
      </div>
    </section>
  `,
})
export class Education {
  protected readonly edu = profile.education;
  protected readonly certs = profile.certifications;
}
