import { ChangeDetectionStrategy, Component } from '@angular/core';
import { mftRoles } from './diagrams.data';

/** RBAC: six roles around a Spring Security + JWT hub. Role names only (no per-role permissions are claimed). */
@Component({
  selector: 'app-rbac-diagram',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <figure class="m-0">
      <svg viewBox="0 0 420 300" class="mx-auto h-auto w-full max-w-md" role="img" aria-label="Role-based access control: Executive, Team Lead, BPO, Manager, Admin and Reporter roles are authorized through Spring Security and JWT.">
        @for (r of roles; track r.name) {
          <line x1="210" y1="150" [attr.x2]="r.x" [attr.y2]="r.y" stroke="var(--border-strong)" stroke-dasharray="4 5" />
        }
        <circle cx="210" cy="150" r="54" fill="rgb(198 255 61 / 0.12)" stroke="var(--accent-text)" stroke-width="1.5" />
        <text x="210" y="146" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">Spring Security</text>
        <text x="210" y="164" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">+ JWT · RBAC</text>
        @for (r of roles; track r.name) {
          <g>
            <rect [attr.x]="r.x - 46" [attr.y]="r.y - 17" width="92" height="34" rx="17" fill="var(--surface-2)" stroke="var(--border-strong)" />
            <text [attr.x]="r.x" [attr.y]="r.y + 4.5" text-anchor="middle" fill="var(--text)" font-size="12.5" font-weight="600">{{ r.name }}</text>
          </g>
        }
      </svg>
      <figcaption class="mt-3 text-sm text-muted">Six roles, one place where permissions are enforced.</figcaption>
    </figure>
  `,
})
export class RbacDiagram {
  protected readonly roles = mftRoles.map((name, i) => {
    const angle = (-90 + i * 60) * (Math.PI / 180);
    return { name, x: 210 + Math.cos(angle) * 150 * 1.05, y: 150 + Math.sin(angle) * 118 };
  });
}
