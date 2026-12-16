import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo.service';
import { profile } from '../../data/profile.data';
import { About } from '../../features/about/about';
import { Contact } from '../../features/contact/contact';
import { Education } from '../../features/education/education';
import { Experience } from '../../features/experience/experience';
import { Hero } from '../../features/hero/hero';
import { Projects } from '../../features/projects/projects';
import { Skills } from '../../features/skills/skills';

/**
 * Below-the-fold sections use `@defer (hydrate on viewport)`: the full HTML is
 * prerendered (great for SEO and no-JS), but each section's JavaScript only
 * hydrates when it nears the viewport. `on viewport` covers client-only rendering (ng serve).
 * Anchor wrappers live outside the blocks so nav links always find their target.
 */
@Component({
  selector: 'app-home',
  imports: [Hero, About, Skills, Experience, Projects, Education, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />

    <div id="about">
      @defer (on viewport; hydrate on viewport) {
        <app-about />
      } @placeholder {
        <div class="min-h-[80vh]"></div>
      }
    </div>

    <div id="skills">
      @defer (on viewport; hydrate on viewport) {
        <app-skills />
      } @placeholder {
        <div class="min-h-[80vh]"></div>
      }
    </div>

    <div id="experience">
      @defer (on viewport; hydrate on viewport) {
        <app-experience />
      } @placeholder {
        <div class="min-h-[80vh]"></div>
      }
    </div>

    <div id="projects">
      @defer (on viewport; hydrate on viewport) {
        <app-projects />
      } @placeholder {
        <div class="min-h-[100vh]"></div>
      }
    </div>

    @defer (on viewport; hydrate on viewport) {
      <app-education />
    } @placeholder {
      <div class="min-h-[16rem]"></div>
    }

    <div id="contact">
      @defer (on viewport; hydrate on viewport) {
        <app-contact />
      } @placeholder {
        <div class="min-h-[100vh]"></div>
      }
    </div>
  `,
})
export class HomePage {
  constructor() {
    const seo = inject(SeoService);
    seo.set({
      title: `${profile.name} — Full-Stack Developer (MERN · Spring Boot)`,
      description:
        'Full-stack developer in Hyderabad building scalable REST APIs and clean web apps with Node.js, Spring Boot, React and Angular. JWT auth, RBAC, Stripe, Docker.',
      path: '/',
    });
    seo.setPersonSchema();
  }
}
