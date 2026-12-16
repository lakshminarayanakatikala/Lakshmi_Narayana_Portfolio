// import { NgOptimizedImage } from '@angular/common';
// import { ChangeDetectionStrategy, Component } from '@angular/core';
// import { profile } from '../../data/profile.data';
// import { projects } from '../../data/projects.data';
// import { technologyCount } from '../../data/skills.data';
// import { Card } from '../../shared/ui/card';
// import { Counter } from '../../shared/ui/counter';
// import { Icon } from '../../shared/ui/icon';
// import { Reveal } from '../../shared/ui/reveal.directive';
// import { SectionHeading } from '../../shared/ui/section-heading';

// @Component({
//   selector: 'app-about',
//   imports: [NgOptimizedImage, Card, Counter, Icon, Reveal, SectionHeading],
//   changeDetection: ChangeDetectionStrategy.OnPush,
//   template: `
//     <section class="section" aria-labelledby="about-title">
//       <div class="container-x">
//         <app-section-heading
//           eyebrow="About"
//           title="Backend-minded, product-aware."
//           lead="A year in, I already work across two stacks and ship things people use."
//         />
//         <h2 id="about-title" class="sr-only">About me</h2>

//         <div class="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-12">
//           <!-- Story -->
//           <app-card class="lg:col-span-7" appReveal>
//             <div class="space-y-5 text-pretty">
//               @for (p of profile.about; track $index) {
//                 <p [class]="$first ? 'text-xl leading-relaxed text-text sm:text-2xl' : 'text-muted'">{{ p }}</p>
//               }
//             </div>
//             <dl class="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 text-sm">
//               <div>
//                 <dt class="eyebrow mb-1">Based in</dt>
//                 <dd class="flex items-center gap-2 text-base"><app-icon name="pin" [size]="16" />{{ profile.location }}</dd>
//               </div>
//               <div>
//                 <dt class="eyebrow mb-1">Experience</dt>
//                 <dd class="text-base">{{ profile.experienceYears }} years</dd>
//               </div>
//               <div>
//                 <dt class="eyebrow mb-1">Education</dt>
//                 <dd class="text-base">{{ profile.education.degree }}</dd>
//               </div>
//               <div>
//                 <dt class="eyebrow mb-1">CGPA</dt>
//                 <dd class="text-base">{{ profile.education.cgpa }}</dd>
//               </div>
//             </dl>
//           </app-card>

//           <!-- Photo / avatar -->
//           <app-card class="!flex items-center justify-center lg:col-span-5" [padded]="false" appReveal="scale" [revealDelay]="0.1">
//             <div class="relative w-full p-6 sm:p-8">
//               <div
//                 class="absolute inset-0 opacity-60"
//                 style="background: radial-gradient(circle at 50% 35%, rgb(198 255 61 / 0.18), transparent 60%)"
//                 aria-hidden="true"
//               ></div>
//               <div class="relative mx-auto aspect-square w-full max-w-72 overflow-hidden rounded-full border border-border-strong">
//                 @if (profile.photo) {
//                   <img [ngSrc]="profile.photo" fill priority [alt]="profile.photoAlt" class="object-cover" sizes="288px" />
//                 } @else {
//                   <!-- Placeholder avatar. TODO(you): set profile.photo in profile.data.ts -->
//                   <svg viewBox="0 0 240 240" class="size-full" role="img" [attr.aria-label]="profile.photoAlt + ' (placeholder illustration)'">
//                     <defs>
//                       <linearGradient id="av-bg" x1="0" y1="0" x2="1" y2="1">
//                         <stop offset="0" stop-color="#c6ff3d" />
//                         <stop offset="1" stop-color="#2dd4bf" />
//                       </linearGradient>
//                     </defs>
//                     <rect width="240" height="240" fill="url(#av-bg)" />
//                     <circle cx="190" cy="48" r="46" fill="#fff" opacity=".18" />
//                     <path d="M28 240c0-52 40-78 92-78s92 26 92 78z" fill="#0a0a0f" />
//                     <rect x="104" y="128" width="32" height="40" rx="14" fill="#0a0a0f" />
//                     <ellipse cx="120" cy="98" rx="42" ry="48" fill="#0a0a0f" />
//                     <rect x="82" y="88" width="32" height="22" rx="10" fill="#c6ff3d" />
//                     <rect x="126" y="88" width="32" height="22" rx="10" fill="#c6ff3d" />
//                     <rect x="112" y="96" width="16" height="4" rx="2" fill="#c6ff3d" />
//                     <text x="120" y="212" text-anchor="middle" fill="#c6ff3d" font-family="monospace" font-size="15" font-weight="700">&lt;LN /&gt;</text>
//                   </svg>
//                 }
//               </div>
//             </div>
//           </app-card>

//           <!-- Counters (real numbers only) -->
//           @for (s of stats; track s.label; let i = $index) {
//             <app-card class="lg:col-span-3" appReveal [revealDelay]="i * 0.07">
//               <p class="font-display text-5xl font-bold tracking-tight text-gradient sm:text-6xl">
//                 <app-counter [value]="s.value" [decimals]="s.decimals" />
//               </p>
//               <p class="mt-2 text-sm text-muted">{{ s.label }}</p>
//             </app-card>
//           }
//         </div>
//       </div>
//     </section>
//   `,
// })
// export class About {
//   protected readonly profile = profile;
//   protected readonly stats = [
//     { value: profile.experienceYears, decimals: 1, label: 'years of professional experience' },
//     { value: projects.length, decimals: 0, label: 'projects: two at work, one of my own' },
//     { value: technologyCount, decimals: 0, label: 'technologies and tools used' },
//     { value: 2, decimals: 0, label: 'backend stacks: Node.js and Spring Boot' },
//   ];
// }


import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { profile } from '../../data/profile.data';
import { projects } from '../../data/projects.data';
import { technologyCount } from '../../data/skills.data';
import { Card } from '../../shared/ui/card';
import { Counter } from '../../shared/ui/counter';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';
import { SectionHeading } from '../../shared/ui/section-heading';

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, Card, Counter, Icon, Reveal, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" aria-labelledby="about-title">
      <div class="container-x">
        <app-section-heading
          eyebrow="About"
          title="Backend-minded, product-aware."
          lead="A year in, I already work across two stacks and ship things people use."
        />
        <h2 id="about-title" class="sr-only">About me</h2>

        <div class="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-12">
          <!-- Story -->
          <app-card class="lg:col-span-7" appReveal>
            <div class="space-y-5 text-pretty">
              @for (p of profile.about; track $index) {
                <p [class]="$first ? 'text-xl leading-relaxed text-text sm:text-2xl' : 'text-muted'">{{ p }}</p>
              }
            </div>
            <dl class="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-6 text-sm">
              <div>
                <dt class="eyebrow mb-1">Based in</dt>
                <dd class="flex items-center gap-2 text-base"><app-icon name="pin" [size]="16" />{{ profile.location }}</dd>
              </div>
              <div>
                <dt class="eyebrow mb-1">Experience</dt>
                <dd class="text-base">{{ profile.experienceYears }} years</dd>
              </div>
              <div>
                <dt class="eyebrow mb-1">Education</dt>
                <dd class="text-base">{{ profile.education.degree }}</dd>
              </div>
              <div>
                <dt class="eyebrow mb-1">CGPA</dt>
                <dd class="text-base">{{ profile.education.cgpa }}</dd>
              </div>
            </dl>
          </app-card>

          <!-- Photo / avatar -->
          <app-card class="!flex items-center justify-center lg:col-span-5" [padded]="false" appReveal="scale" [revealDelay]="0.1">
            <div class="relative w-full p-6 sm:p-8">
              <div
                class="absolute inset-0 opacity-60"
                style="background: radial-gradient(circle at 50% 35%, rgb(139 124 255 / 0.2), transparent 60%)"
                aria-hidden="true"
              ></div>
              <div class="relative mx-auto aspect-square w-full max-w-72 overflow-hidden rounded-full border border-border-strong">
                @if (profile.photo) {
                  <img [ngSrc]="profile.photo" fill priority [alt]="profile.photoAlt" class="object-cover" sizes="(min-width: 1024px) 30vw, 80vw" />
                } @else {
                  <!-- Placeholder avatar. TODO(you): set profile.photo in profile.data.ts -->
                  <svg viewBox="0 0 240 240" class="size-full" role="img" [attr.aria-label]="profile.photoAlt + ' (placeholder illustration)'">
                    <defs>
                      <linearGradient id="av-bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stop-color="#8b7cff" />
                        <stop offset="1" stop-color="#38bdf8" />
                      </linearGradient>
                    </defs>
                    <rect width="240" height="240" fill="url(#av-bg)" />
                    <circle cx="190" cy="48" r="46" fill="#fff" opacity=".18" />
                    <path d="M28 240c0-52 40-78 92-78s92 26 92 78z" fill="#0a0a0f" />
                    <rect x="104" y="128" width="32" height="40" rx="14" fill="#0a0a0f" />
                    <ellipse cx="120" cy="98" rx="42" ry="48" fill="#0a0a0f" />
                    <rect x="82" y="88" width="32" height="22" rx="10" fill="#8b7cff" />
                    <rect x="126" y="88" width="32" height="22" rx="10" fill="#8b7cff" />
                    <rect x="112" y="96" width="16" height="4" rx="2" fill="#8b7cff" />
                    <text x="120" y="212" text-anchor="middle" fill="#8b7cff" font-family="monospace" font-size="15" font-weight="700">&lt;LN /&gt;</text>
                  </svg>
                }
              </div>
            </div>
          </app-card>

          <!-- Counters (real numbers only) -->
          @for (s of stats; track s.label; let i = $index) {
            <app-card class="lg:col-span-3" appReveal [revealDelay]="i * 0.07">
              <p class="font-display text-5xl font-bold tracking-tight text-gradient sm:text-6xl">
                <app-counter [value]="s.value" [decimals]="s.decimals" />
              </p>
              <p class="mt-2 text-sm text-muted">{{ s.label }}</p>
            </app-card>
          }
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly profile = profile;
  protected readonly stats = [
    { value: profile.experienceYears, decimals: 1, label: 'years of professional experience' },
    { value: projects.length, decimals: 0, label: 'projects: two at work, one of my own' },
    { value: technologyCount, decimals: 0, label: 'technologies and tools used' },
    { value: 2, decimals: 0, label: 'backend stacks: Node.js and Spring Boot' },
  ];
}
