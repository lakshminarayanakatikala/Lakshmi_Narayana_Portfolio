import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '../data/profile.data';

export interface SeoInput {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly titleSvc = inject(Title);
  private readonly doc = inject(DOCUMENT);

  set({ title, description, path = '/', type = 'website' }: SeoInput): void {
    const base = profile.siteUrl.replace(/\/$/, '');
    const url = `${base}${path}`;
    const image = `${base}/og-image.png`;

    this.titleSvc.setTitle(title);
    const tags: Record<string, string>[] = [
      { name: 'description', content: description },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: profile.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${profile.name}, ${profile.role}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ];
    for (const t of tags) this.meta.updateTag(t);

    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
  }

  /** JSON-LD Person schema (rendered into the prerendered HTML). */
  setPersonSchema(): void {
    const id = 'ld-person';
    this.doc.getElementById(id)?.remove();
    const s = this.doc.createElement('script');
    s.id = id;
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: 'Full-Stack Developer',
      url: profile.siteUrl,
      email: `mailto:${profile.email}`,
      description: profile.summary,
      address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
      sameAs: [profile.linkedin.href, profile.github.href],
      knowsAbout: [
        'Node.js',
        'Express.js',
        'Spring Boot',
        'React',
        'Angular',
        'PostgreSQL',
        'MongoDB',
        'Docker',
        'REST APIs',
      ],
    });
    this.doc.head.appendChild(s);
  }
}
