import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Phone frame. Children size in `cqw` so the UI scales with the frame at any width. */
@Component({
  selector: 'app-phone-frame',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div
      class="relative aspect-[9/18.5] w-full overflow-hidden rounded-[13%/6.5%] border-[3px] border-[#2b2b38] bg-[#0b0b12] p-[3%] shadow-2xl shadow-black/40"
      role="img"
      [attr.aria-label]="label()"
    >
      <div class="absolute top-[2.4%] left-1/2 z-10 h-[2.6%] w-[28%] -translate-x-1/2 rounded-full bg-black"></div>
      <div class="@container relative size-full overflow-hidden rounded-[11%/5.4%] bg-[#12121a] text-[#f2f2f5]">
        <ng-content />
      </div>
    </div>
  `,
})
export class PhoneFrame {
  readonly label = input('App screen mockup');
}

/** Browser window frame. */
@Component({
  selector: 'app-browser-frame',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div
      class="overflow-hidden rounded-xl border border-border-strong bg-[#12121a] shadow-2xl shadow-black/30"
      role="img"
      [attr.aria-label]="label()"
    >
      <div class="flex items-center gap-2 border-b border-white/10 bg-[#1a1a25] px-3 py-2">
        <span class="size-2.5 rounded-full bg-[#ff5f57]"></span>
        <span class="size-2.5 rounded-full bg-[#febc2e]"></span>
        <span class="size-2.5 rounded-full bg-[#28c840]"></span>
        <span class="mx-auto max-w-[60%] flex-1 truncate rounded-md bg-black/30 px-3 py-0.5 text-center font-mono text-[10px] text-[#a1a1b0]">{{ url() }}</span>
      </div>
      <div class="@container text-[#f2f2f5]">
        <ng-content />
      </div>
    </div>
  `,
})
export class BrowserFrame {
  readonly url = input('localhost');
  readonly label = input('Application window mockup');
}
