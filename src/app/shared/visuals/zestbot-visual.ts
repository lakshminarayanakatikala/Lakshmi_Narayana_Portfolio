import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PhoneFrame } from './frames';
import { earningsComponents } from './earnings';

/** ZestBot mobile UI: OTP login, slot picker, earnings breakdown. All illustrative: no real names or amounts. */
@Component({
  selector: 'app-zestbot-visual',
  imports: [PhoneFrame],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="mx-auto grid max-w-3xl grid-cols-3 items-center gap-[3%] px-[2%]">
      <!-- OTP login -->
      <app-phone-frame label="ZestBot OTP login screen (illustrative)" class="translate-y-[4%]">
        <div class="flex size-full flex-col gap-[5cqw] p-[8cqw] pt-[16cqw]">
          <div class="grid size-[16cqw] place-items-center rounded-[5cqw] bg-accent text-[8cqw] font-extrabold text-accent-ink">Z</div>
          <p class="text-[8cqw] leading-tight font-bold">Verify your number</p>
          <p class="text-[4.4cqw] text-[#a1a1b0]">Enter the code we sent by SMS.</p>
          <div class="mt-[2cqw] grid grid-cols-6 gap-[2cqw]">
            @for (d of [0, 1, 2, 3, 4, 5]; track d) {
              <div
                class="grid aspect-[3/4] place-items-center rounded-[2cqw] border text-[6cqw]"
                [class]="d < 4 ? 'border-accent bg-accent/10' : 'border-white/15'"
              >
                {{ d < 4 ? '•' : '' }}
              </div>
            }
          </div>
          <div class="mt-auto rounded-full bg-accent py-[3.4cqw] text-center text-[4.6cqw] font-semibold text-accent-ink">Verify</div>
        </div>
      </app-phone-frame>

      <!-- Slots -->
      <app-phone-frame label="ZestBot slot selection screen (illustrative)">
        <div class="flex size-full flex-col gap-[4cqw] p-[7cqw] pt-[14cqw]">
          <p class="text-[7cqw] font-bold">Choose your slots</p>
          @for (day of days; track day; let i = $index) {
            <div class="rounded-[3cqw] border border-white/10 bg-white/[0.04] p-[3cqw]">
              <p class="mb-[2cqw] text-[3.8cqw] font-semibold text-[#a1a1b0]">{{ day }}</p>
              <div class="flex gap-[1.8cqw]">
                @for (s of slots; track s; let j = $index) {
                  <span
                    class="flex-1 rounded-full py-[1.8cqw] text-center text-[3.2cqw]"
                    [class]="(i + j) % 3 === 0 ? 'bg-accent font-semibold text-accent-ink' : 'bg-white/[0.07] text-[#a1a1b0]'"
                    >{{ s }}</span
                  >
                }
              </div>
            </div>
          }
        </div>
      </app-phone-frame>

      <!-- Earnings -->
      <app-phone-frame label="ZestBot earnings breakdown screen with seven components (illustrative)" class="translate-y-[4%]">
        <div class="flex size-full flex-col gap-[3.4cqw] p-[7cqw] pt-[14cqw]">
          <p class="text-[7cqw] font-bold">Earnings</p>
          <div class="flex gap-[1.5cqw] rounded-full bg-white/[0.07] p-[1cqw] text-center text-[3.6cqw]">
            <span class="flex-1 rounded-full bg-accent py-[1.6cqw] font-semibold text-accent-ink">Weekly</span>
            <span class="flex-1 py-[1.6cqw] text-[#a1a1b0]">Monthly</span>
          </div>
          @for (c of components; track c.name) {
            <div>
              <div class="mb-[1cqw] flex items-center gap-[2cqw] text-[3.3cqw]">
                <span class="size-[2.4cqw] rounded-full" [style.background]="c.color"></span>
                <span class="truncate">{{ c.name }}</span>
              </div>
              <div class="h-[1.8cqw] rounded-full bg-white/[0.07]">
                <div class="h-full rounded-full" [style.background]="c.color" [style.width.%]="c.weight * 2.6"></div>
              </div>
            </div>
          }
        </div>
      </app-phone-frame>
    </div>
  `,
})
export class ZestbotVisual {
  protected readonly days = ['Mon', 'Tue', 'Wed', 'Thu'];
  protected readonly slots = ['Morning', 'Noon', 'Evening'];
  protected readonly components = earningsComponents;
}
