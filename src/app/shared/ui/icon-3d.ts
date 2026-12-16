import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Icon3dKind } from '../../data/skills.data';

let uid = 0;

const TONES: Record<Icon3dKind, { a: string; b: string }> = {
  code: { a: '#b4a9ff', b: '#5a45e6' },
  layout: { a: '#7ee7ff', b: '#1f8fd6' },
  server: { a: '#7aa2ff', b: '#2748c8' },
  database: { a: '#ffd37a', b: '#e0801a' },
  layers: { a: '#ff9fc2', b: '#d12f78' },
  tools: { a: '#8ff2d2', b: '#12957a' },
  shield: { a: '#ffb08a', b: '#e0482a' },
  messaging: { a: '#bef264', b: '#4d9a0e' },
  activity: { a: '#fb7185', b: '#be123c' },
};

/** Lucide-style glyphs on a 24-unit grid. */
const GLYPHS: Record<Icon3dKind, string[]> = {
  code: ['m16 18 6-6-6-6', 'm8 6-6 6 6 6'],
  layout: ['M3 5h18v14H3z', 'M3 9h18', 'M9 9v10'],
  server: ['M2 4h20v6H2z', 'M2 14h20v6H2z', 'M6 7h.01', 'M6 17h.01'],
  database: ['M3 5a9 3 0 1 0 18 0 9 3 0 1 0-18 0', 'M3 5v14a9 3 0 0 0 18 0V5', 'M3 12a9 3 0 0 0 18 0'],
  layers: ['m12 2 10 5-10 5L2 7z', 'm2 12 10 5 10-5', 'm2 17 10 5 10-5'],
  tools: [
    'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  ],
  shield: [
    'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    'm9 12 2 2 4-4',
  ],
  messaging: ['M22 2 11 13', 'M22 2 15 22l-4-9-9-4z'],
  activity: ['M22 12h-4l-3 9L9 3l-3 9H2'],
};

/**
 * Original 3D-style glossy icon built in SVG: gradient body, top highlight,
 * inner rim and a soft contact shadow. (Same visual idea as 3D icon sets, but drawn in code.)
 */
@Component({
  selector: 'app-icon-3d',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block shrink-0', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 96 100" [attr.width]="size()" [attr.height]="size()">
      <defs>
        <linearGradient [attr.id]="id + 'g'" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" [attr.stop-color]="tone().a" />
          <stop offset="1" [attr.stop-color]="tone().b" />
        </linearGradient>
        <linearGradient [attr.id]="id + 'h'" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".6" />
          <stop offset="1" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <filter [attr.id]="id + 's'" x="-30%" y="-100%" width="160%" height="300%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      <ellipse cx="48" cy="90" rx="28" ry="5" fill="#000" opacity=".4" [attr.filter]="'url(#' + id + 's)'" />
      <rect x="8" y="8" width="80" height="76" rx="24" [attr.fill]="'url(#' + id + 'g)'" />
      <rect x="12" y="10" width="72" height="36" rx="20" [attr.fill]="'url(#' + id + 'h)'" />
      <rect x="8.5" y="8.5" width="79" height="75" rx="23.5" fill="none" stroke="#fff" stroke-opacity=".35" />
      <g transform="translate(26 24) scale(1.9)" fill="none" stroke="#0a0a0f" stroke-opacity=".78" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        @for (d of glyph(); track $index) {
          <path [attr.d]="d" />
        }
      </g>
    </svg>
  `,
})
export class Icon3d {
  readonly kind = input.required<Icon3dKind>();
  readonly size = input(64);
  protected readonly id = `i3d${uid++}`;
  protected readonly tone = computed(() => TONES[this.kind()]);
  protected readonly glyph = computed(() => GLYPHS[this.kind()]);
}