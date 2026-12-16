import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MotionService } from '../../core/motion.service';
import { experience } from '../../data/experience.data';
import { Card } from '../../shared/ui/card';
import { Chip } from '../../shared/ui/chip';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';
import { SectionHeading } from '../../shared/ui/section-heading';
import { mftWorkflow, zestbotDiagram } from '../../shared/visuals/diagrams.data';
import { FlowDiagram } from '../../shared/visuals/flow-diagram';

@Component({
  selector: 'app-experience',
  imports: [Card, Chip, Icon, Reveal, SectionHeading, FlowDiagram, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" aria-labelledby="experience-title">
      <div class="container-x">
        <app-section-heading
          eyebrow="Experience"
          title="One role, two production backends."
          lead="Node.js on one side, Spring Boot on the other: from API design to containers and deployment."
        />
        <h2 id="experience-title" class="sr-only">Experience</h2>

        @for (role of roles; track role.company) {
          <div #timeline class="relative mt-14 pl-8 sm:pl-12">
            <!-- Timeline rail + scrubbed progress line -->
            <div class="absolute top-2 bottom-0 left-[7px] w-px bg-border sm:left-[11px]" aria-hidden="true">
              <div #line class="tl-line absolute inset-0 origin-top bg-accent"></div>
            </div>

            <div class="relative" appReveal>
              <span
                class="absolute top-2 -left-8 size-[15px] rounded-full border-[3px] border-bg bg-accent shadow-[0_0_0_4px_rgb(198_255_61/0.18)] sm:-left-12 sm:size-[23px]"
                aria-hidden="true"
              ></span>
              <p class="eyebrow mb-2">{{ role.period }}</p>
              <h3 class="text-2xl font-semibold sm:text-3xl">{{ role.title }}</h3>
              <p class="mt-1 text-muted">{{ role.company }} · {{ role.location }}</p>
              <p class="mt-4 max-w-2xl text-muted">{{ role.intro }}</p>
            </div>

            <ul class="mt-8 grid gap-5">
              @for (p of role.projects; track p.slug; let i = $index) {
                <li appReveal [revealDelay]="i * 0.08">
                  <app-card [padded]="false">
                    <button
                      type="button"
                      class="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left sm:p-7"
                      [attr.aria-expanded]="isOpen(p.slug)"
                      [attr.aria-controls]="'exp-' + p.slug"
                      (click)="toggle(p.slug)"
                    >
                      <span class="min-w-0">
                        <span class="eyebrow mb-1 block">Project {{ i + 1 }}</span>
                        <span class="block text-xl font-semibold sm:text-2xl">{{ p.name }}</span>
                        <span class="mt-1.5 block text-sm text-muted">{{ p.summary }}</span>
                        <span class="mt-4 flex flex-wrap gap-2">
                          @for (t of p.stack; track t) {
                            <app-chip>{{ t }}</app-chip>
                          }
                        </span>
                      </span>
                      <span
                        class="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-border transition-transform duration-300"
                        [class.rotate-180]="isOpen(p.slug)"
                        aria-hidden="true"
                      >
                        <app-icon name="chevronDown" />
                      </span>
                    </button>

                    <div
                      [id]="'exp-' + p.slug"
                      [hidden]="!isOpen(p.slug)"
                      class="border-t border-border px-5 pt-6 pb-6 sm:px-7 sm:pb-8"
                      [style.animation]="isOpen(p.slug) ? 'fade-up .5s var(--ease) both' : null"
                    >
                      <div class="grid gap-10">
                        <div>
                          <h4 class="eyebrow mb-4 font-mono">What I did</h4>
                          <ul class="space-y-3 text-[0.95em] text-muted">
                            @for (r of p.responsibilities; track r) {
                              <li class="flex gap-3">
                                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true"></span>
                                <span>{{ r }}</span>
                              </li>
                            }
                          </ul>
                        </div>
                        <div class="min-w-0">
                          <h4 class="eyebrow mb-4 font-mono">How it fits together</h4>
                          <div class="rounded-xl border border-border bg-bg/40 p-3 sm:p-4">
                            <app-flow-diagram [diagram]="diagramFor(p.diagram)" [showCaption]="false" />
                          </div>
                        </div>
                      </div>
                      <a
                        class="group mt-7 inline-flex min-h-11 items-center gap-2 font-medium text-accent-text"
                        [routerLink]="['/projects', p.slug]"
                        >Read the case study
                        <span class="transition-transform duration-300 group-hover:translate-x-1"
                          ><app-icon name="arrowRight" [size]="18"
                        /></span>
                      </a>
                    </div>
                  </app-card>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly roles = experience;
  private readonly open = signal<Record<string, boolean>>({ [experience[0].projects[0].slug]: true });
  private readonly motion = inject(MotionService);
  private readonly timeline = viewChild<ElementRef<HTMLElement>>('timeline');
  private readonly line = viewChild<ElementRef<HTMLElement>>('line');

  constructor() {
    afterNextRender(() => {
      const t = this.timeline()?.nativeElement;
      const l = this.line()?.nativeElement;
      if (t && l) void this.motion.drawLine(l, t);
    });
  }

  protected isOpen(slug: string): boolean {
    return !!this.open()[slug];
  }

  protected toggle(slug: string): void {
    this.open.update((o) => ({ ...o, [slug]: !o[slug] }));
  }

  protected diagramFor(kind: 'zestbot' | 'mft') {
    return kind === 'zestbot' ? zestbotDiagram : mftWorkflow;
  }
}
