import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavService } from '../../core/nav.service';
import { SeoService } from '../../core/seo.service';
import { getProject, projects } from '../../data/projects.data';
import { Button } from '../../shared/ui/button';
import { Card } from '../../shared/ui/card';
import { Chip } from '../../shared/ui/chip';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';
import { freshbasketDiagram, mftWorkflow, zestbotDiagram } from '../../shared/visuals/diagrams.data';
import { EarningsDonut } from '../../shared/visuals/earnings';
import { FlowDiagram } from '../../shared/visuals/flow-diagram';
import { ProjectVisual } from '../../shared/visuals/project-visual';
import { RbacDiagram } from '../../shared/visuals/rbac-diagram';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, Button, Card, Chip, Icon, Reveal, ProjectVisual, FlowDiagram, RbacDiagram, EarningsDonut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (project(); as p) {
      <article class="container-x pt-32 pb-[var(--section-y)] sm:pt-40" [attr.aria-labelledby]="'detail-title'">
        <a
          href="/#projects"
          (click)="back($event)"
          class="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-text"
          ><app-icon name="arrowLeft" [size]="18" />All projects</a
        >

        <header class="mt-6 max-w-4xl" appReveal>
          <p class="eyebrow mb-4">{{ p.kicker }}</p>
          <h1 id="detail-title" class="display-xl !text-[clamp(2.5rem,1rem+6vw,6rem)]">{{ p.title }}</h1>
          <p class="mt-5 text-xl text-muted sm:text-2xl">{{ p.pitch }}</p>
          <p class="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span class="font-medium">{{ p.role }}</span>
            <app-chip [accent]="p.context === 'Personal'">{{ p.context }}</app-chip>
            @if (p.period) {
              <app-chip>{{ p.period }}</app-chip>
            }
          </p>
          <ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            @for (t of p.tech; track t) {
              <li><app-chip>{{ t }}</app-chip></li>
            }
          </ul>
          @if (p.links.github || p.links.live) {
            <div class="mt-7 flex flex-wrap gap-3">
              @if (p.links.github) {
                <a appBtn [href]="p.links.github" target="_blank" rel="noopener noreferrer"
                  ><app-icon name="github" [size]="18" />GitHub</a
                >
              }
              @if (p.links.live) {
                <a appBtn variant="ghost" arrow [href]="p.links.live" target="_blank" rel="noopener noreferrer">Live demo</a>
              }
            </div>
          }
        </header>

        <div class="mt-12" appReveal="scale">
          <app-card [padded]="false" class="bg-gradient-to-br from-surface to-surface-2">
            <div class="p-4 sm:p-10">
              <app-project-visual [kind]="p.visual" [image]="p.image" [alt]="p.imageAlt ?? p.title + ' screenshot'" />
            </div>
          </app-card>
        </div>

        <div class="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <section appReveal aria-labelledby="d-problem">
            <h2 id="d-problem" class="eyebrow mb-3">The problem</h2>
            <p class="text-lg leading-relaxed">{{ p.problem }}</p>
          </section>
          <section appReveal [revealDelay]="0.08" aria-labelledby="d-built">
            <h2 id="d-built" class="eyebrow mb-3">What I built</h2>
            <p class="text-lg leading-relaxed">{{ p.solution }}</p>
          </section>
        </div>

        <section class="mt-16" aria-labelledby="d-features">
          <h2 id="d-features" class="display-lg mb-8 !text-[clamp(1.75rem,1.2rem+2.4vw,3rem)]" appReveal>Key features</h2>
          <ul class="grid gap-4 sm:grid-cols-2">
            @for (f of p.features; track f; let i = $index) {
              <li appReveal [revealDelay]="(i % 2) * 0.06">
                <app-card class="flex h-full gap-4">
                  <span class="mt-0.5 text-accent-text"><app-icon name="check" /></span>
                  <span>{{ f }}</span>
                </app-card>
              </li>
            }
          </ul>
        </section>

        <section class="mt-16" aria-labelledby="d-arch">
          <h2 id="d-arch" class="display-lg mb-8 !text-[clamp(1.75rem,1.2rem+2.4vw,3rem)]" appReveal>How it fits together</h2>
          <div class="grid gap-6">
            <div appReveal>
              <app-card><app-flow-diagram [diagram]="diagram()" /></app-card>
            </div>
            @if (p.visual === 'mft') {
              <div appReveal><app-card><app-rbac-diagram /></app-card></div>
            }
            @if (p.visual === 'zestbot') {
              <div appReveal>
                <app-card>
                  <h3 class="mb-5 text-xl font-semibold">The earnings engine: 7 payout components</h3>
                  <app-earnings-donut />
                </app-card>
              </div>
            }
          </div>
        </section>

        <section class="mt-16" aria-labelledby="d-decisions">
          <h2 id="d-decisions" class="display-lg mb-8 !text-[clamp(1.75rem,1.2rem+2.4vw,3rem)]" appReveal>Tech decisions</h2>
          <ul class="grid gap-4 md:grid-cols-2">
            @for (d of p.decisions; track d.title; let i = $index) {
              <li appReveal [revealDelay]="(i % 2) * 0.06">
                <app-card class="h-full">
                  <h3 class="text-xl font-semibold">{{ d.title }}</h3>
                  <p class="mt-2 text-muted">{{ d.body }}</p>
                </app-card>
              </li>
            }
          </ul>
        </section>

        <section class="mt-16 grid gap-6 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="d-result">
          <div appReveal>
            <h2 id="d-result" class="eyebrow mb-3">The result</h2>
            <p class="font-display text-2xl leading-snug font-medium sm:text-3xl">{{ p.result }}</p>
          </div>
          @if (p.metrics.length) {
            <dl class="grid grid-cols-2 gap-4" appReveal [revealDelay]="0.1">
              @for (m of p.metrics; track m.label) {
                <app-card>
                  <dt class="text-sm text-muted">{{ m.label }}</dt>
                  <dd class="mt-1 font-display text-3xl font-bold text-gradient">{{ m.value }}</dd>
                </app-card>
              }
            </dl>
          }
        </section>

        @if (next(); as n) {
          <nav class="mt-20 border-t border-border pt-10" aria-label="Next project">
            <p class="eyebrow mb-3">Next project</p>
            <a
              [routerLink]="['/projects', n.slug]"
              class="group inline-flex flex-wrap items-center gap-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl"
              >{{ n.title }}
              <span class="transition-transform duration-300 group-hover:translate-x-2"><app-icon name="arrowRight" [size]="32" /></span>
            </a>
          </nav>
        }
      </article>
    } @else {
      <section class="container-x pt-40 pb-32 text-center">
        <h1 class="display-lg">Project not found</h1>
        <p class="mt-4 text-muted">That case study doesn't exist (yet).</p>
        <a appBtn class="mt-8" href="/#projects" (click)="back($event)">Back to projects</a>
      </section>
    }
  `,
})
export class ProjectDetailPage {
  /** Bound from the route param by withComponentInputBinding(). */
  readonly slug = input<string>();

  protected readonly project = computed(() => {
    const s = this.slug();
    return s ? getProject(s) : undefined;
  });
  protected readonly next = computed(() => {
    const i = projects.findIndex((p) => p.slug === this.slug());
    return i < 0 ? undefined : projects[(i + 1) % projects.length];
  });
  protected readonly diagram = computed(() => {
    switch (this.project()?.visual) {
      case 'mft':
        return mftWorkflow;
      case 'freshbasket':
        return freshbasketDiagram;
      default:
        return zestbotDiagram;
    }
  });

  private readonly nav = inject(NavService);

  protected back(e: Event): void {
    e.preventDefault();
    this.nav.goTo('projects');
  }

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      const p = this.project();
      if (!p) return;
      seo.set({
        title: `${p.title} — case study | Lakshmi Narayana Katikala`,
        description: `${p.pitch} ${p.problem}`.slice(0, 300),
        path: `/projects/${p.slug}`,
        type: 'article',
      });
    });
  }
}
