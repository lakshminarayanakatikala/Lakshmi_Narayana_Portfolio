import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../../data/projects.data';
import { Button } from '../../shared/ui/button';
import { Card } from '../../shared/ui/card';
import { Chip } from '../../shared/ui/chip';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';
import { SectionHeading } from '../../shared/ui/section-heading';
import { ProjectVisual } from '../../shared/visuals/project-visual';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, Button, Card, Chip, Icon, Reveal, SectionHeading, ProjectVisual],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" aria-labelledby="projects-title">
      <div class="container-x">
        <app-section-heading
          eyebrow="Projects"
          title="Things I've built, and why."
          lead="Each one starts with a real problem. Open a case study for the full story."
        />
        <h2 id="projects-title" class="sr-only">Projects</h2>

        <div class="mt-14 space-y-20 sm:space-y-28">
          @for (p of projects; track p.slug; let i = $index) {
            <article class="grid items-start gap-8 lg:grid-cols-2 lg:gap-14" [attr.aria-labelledby]="'proj-' + p.slug">
              <!-- Visual -->
              <div
                class="group min-w-0 lg:sticky lg:top-28"
                [class.lg:order-2]="i % 2 === 1"
                [appReveal]="i % 2 === 1 ? 'right' : 'left'"
              >
                <app-card [padded]="false" [tilt]="true" class="bg-gradient-to-br from-surface to-surface-2">
                  <div
                    class="p-4 transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.035] sm:p-7"
                  >
                    <app-project-visual [kind]="p.visual" [image]="p.image" [alt]="p.imageAlt ?? p.title + ' screenshot'" />
                  </div>
                </app-card>
              </div>

              <!-- Story -->
              <div class="min-w-0" appReveal [revealDelay]="0.1">
                <p class="eyebrow mb-3">{{ p.kicker }}</p>
                <h3 id="proj-{{ p.slug }}" class="display-lg !text-[clamp(1.75rem,1.2rem+2.4vw,3rem)]">{{ p.title }}</h3>
                <p class="mt-3 text-lg text-muted">{{ p.pitch }}</p>
                <p class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span class="font-medium">{{ p.role }}</span>
                  <app-chip [accent]="p.context === 'Personal'">{{ p.context }}</app-chip>
                </p>

                <ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  @for (t of p.tech; track t) {
                    <li><app-chip>{{ t }}</app-chip></li>
                  }
                </ul>

                <dl class="mt-7 grid gap-5 text-[0.95em] sm:grid-cols-2">
                  <div>
                    <dt class="eyebrow mb-1.5">Problem</dt>
                    <dd class="text-muted">{{ p.problem }}</dd>
                  </div>
                  <div>
                    <dt class="eyebrow mb-1.5">What I built</dt>
                    <dd class="text-muted">{{ p.solution }}</dd>
                  </div>
                </dl>

                <div class="mt-6">
                  <p class="eyebrow mb-2.5">Key features</p>
                  <ul class="space-y-2 text-[0.95em] text-muted">
                    @for (f of p.features.slice(0, 4); track f) {
                      <li class="flex gap-3">
                        <span class="mt-0.5 text-accent-text"><app-icon name="check" [size]="16" /></span>{{ f }}
                      </li>
                    }
                  </ul>
                </div>

                <p class="mt-6 text-sm text-muted">
                  <span class="eyebrow mr-2">Tech decisions</span>
                  @for (d of p.decisions; track d.title; let last = $last) {
                    {{ d.title }}@if (!last) {
                      <span aria-hidden="true"> · </span>
                    }
                  }
                </p>

                <div class="mt-8 flex flex-wrap items-center gap-3">
                  <a appBtn arrow icon="arrowRight" [routerLink]="['/projects', p.slug]">Read case study</a>
                  @if (p.links.github) {
                    <a appBtn variant="ghost" [href]="p.links.github" target="_blank" rel="noopener noreferrer"
                      ><app-icon name="github" [size]="18" />GitHub</a
                    >
                  }
                  @if (p.links.live) {
                    <a appBtn variant="ghost" arrow [href]="p.links.live" target="_blank" rel="noopener noreferrer"
                      >Live demo</a
                    >
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly projects = projects;
}
