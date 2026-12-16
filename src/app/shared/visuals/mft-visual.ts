import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrowserFrame } from './frames';
import { mftRoles } from './diagrams.data';

/** MFT dashboard: role sidebar + status pipeline + application list. Skeleton rows only (no invented records). */
@Component({
  selector: 'app-mft-visual',
  imports: [BrowserFrame],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <app-browser-frame url="mft.example/dashboard" label="MFT onboarding dashboard with role-based status pipeline (illustrative)">
      <div class="grid min-h-[16rem] grid-cols-[28%_1fr] text-[max(9px,2.5cqw)]">
        <aside class="hidden border-r border-white/10 bg-black/20 p-[3cqw] min-[420px]:block">
          <p class="mb-[2cqw] font-mono text-[0.85em] tracking-widest text-[#a1a1b0] uppercase">Roles</p>
          @for (r of roles; track r; let i = $index) {
            <div
              class="mb-[1cqw] rounded-md px-[1.6cqw] py-[1.1cqw]"
              [class]="i === 3 ? 'bg-accent font-semibold text-accent-ink' : 'text-[#a1a1b0]'"
            >
              {{ r }}
            </div>
          }
        </aside>

        <div class="col-span-2 p-[3cqw] min-[420px]:col-span-1">
          <p class="mb-[2.4cqw] text-[1.4em] font-bold">Onboarding applications</p>

          <!-- Pipeline -->
          <ol class="mb-[3cqw] flex items-center gap-[1.5cqw]" aria-label="Status pipeline">
            @for (s of steps; track s.label; let i = $index) {
              <li class="flex flex-1 items-center gap-[1.5cqw]">
                <span
                  class="flex-1 rounded-full px-[2cqw] py-[1.4cqw] text-center font-medium"
                  [class]="s.on ? 'bg-accent text-accent-ink' : 'bg-white/[0.07] text-[#a1a1b0]'"
                  >{{ s.label }}</span
                >
                @if (i < steps.length - 1) {
                  <span class="text-[#a1a1b0]" aria-hidden="true">→</span>
                }
              </li>
            }
          </ol>

          <!-- Rows -->
          <div class="overflow-hidden rounded-lg border border-white/10">
            @for (row of rows; track $index) {
              <div class="flex items-center gap-[2cqw] border-b border-white/[0.06] px-[2.4cqw] py-[1.8cqw] last:border-0">
                <span class="size-[3.4cqw] rounded-full bg-white/10"></span>
                <span class="h-[1.4cqw] rounded-full bg-white/15" [style.width.%]="row.w"></span>
                <span class="ml-auto rounded-full px-[1.8cqw] py-[0.6cqw]" [class]="row.cls">{{ row.status }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </app-browser-frame>
  `,
})
export class MftVisual {
  protected readonly roles = mftRoles;
  protected readonly steps = [
    { label: 'Submitted', on: true },
    { label: 'Verified', on: true },
    { label: 'Approved', on: false },
  ];
  protected readonly rows = [
    { w: 34, status: 'Submitted', cls: 'bg-white/10 text-[#f2f2f5]' },
    { w: 26, status: 'Verified', cls: 'bg-[#2dd4bf]/20 text-[#7ee7ff]' },
    { w: 40, status: 'Correction', cls: 'bg-[#e0803a]/20 text-[#ffb08a]' },
    { w: 30, status: 'Approved', cls: 'bg-accent/20 text-accent' },
  ];
}
