import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { experience } from './data/experience.data';
import { profile } from './data/profile.data';
import { getProject, projects } from './data/projects.data';
import { skillGroups, technologyCount } from './data/skills.data';

describe('App shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the skip link, navbar and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('a[href="#main"]')?.textContent).toContain('Skip to content');
    expect(el.querySelector('nav[aria-label="Primary"]')).toBeTruthy();
    expect(el.querySelector('footer')).toBeTruthy();
  });
});

describe('Content data integrity', () => {
  it('has unique project slugs and each experience project links to a real project', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const role of experience) {
      for (const p of role.projects) expect(getProject(p.slug)).toBeDefined();
    }
  });

  it('only exposes link buttons when a link is a non-empty URL', () => {
    for (const p of projects) {
      for (const url of Object.values(p.links)) expect(url).toMatch(/^https?:\/\//);
    }
  });

  it('derives the technology count from the skill data', () => {
    const expected = skillGroups.filter((g) => g.countAsTech).reduce((n, g) => n + g.items.length, 0);
    expect(technologyCount).toBe(expected);
  });

  it('uses the supplied profile facts', () => {
    expect(profile.email).toBe('lakshminarayanakatikala@gmail.com');
    expect(profile.education.cgpa).toBe('8.76');
    expect(profile.experienceYears).toBe(1.1);
  });
});
