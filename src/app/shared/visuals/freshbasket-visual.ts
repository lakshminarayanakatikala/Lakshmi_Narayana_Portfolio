import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrowserFrame, PhoneFrame } from './frames';

/** FreshBasket: seller dashboard (browser) with a customer storefront (phone) overlapping. Illustrative only. */
@Component({
  selector: 'app-freshbasket-visual',
  imports: [BrowserFrame, PhoneFrame],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="relative mx-auto max-w-3xl pr-[16%] pb-[3%]">
      <app-browser-frame url="freshbasket.example/seller" label="FreshBasket seller dashboard mockup (illustrative)">
        <div class="grid min-h-[15rem] grid-cols-[1fr] p-[3cqw] text-[max(9px,2.5cqw)]">
          <div class="mb-[2.4cqw] flex items-center gap-[2cqw]">
            <p class="text-[1.4em] font-bold">Seller dashboard</p>
            <div class="ml-auto flex gap-[1.4cqw]">
              @for (t of tabs; track t; let i = $index) {
                <span
                  class="rounded-full px-[2cqw] py-[0.9cqw]"
                  [class]="i === 0 ? 'bg-accent font-semibold text-accent-ink' : 'bg-white/[0.07] text-[#a1a1b0]'"
                  >{{ t }}</span
                >
              }
            </div>
          </div>
          <div class="overflow-hidden rounded-lg border border-white/10">
            @for (r of rows; track $index) {
              <div class="flex items-center gap-[2.4cqw] border-b border-white/[0.06] px-[2.4cqw] py-[1.8cqw] last:border-0">
                <span class="size-[4.2cqw] rounded-md" [style.background]="r.color"></span>
                <span class="h-[1.4cqw] rounded-full bg-white/15" [style.width.%]="r.w"></span>
                <span class="ml-auto h-[1.6cqw] w-[16%] rounded-full bg-white/[0.08]">
                  <span class="block h-full rounded-full bg-accent" [style.width.%]="r.stock"></span>
                </span>
                <span class="rounded-md bg-white/10 px-[1.6cqw] py-[0.6cqw]">Edit</span>
              </div>
            }
          </div>
          <p class="mt-[2cqw] text-[0.9em] text-[#a1a1b0]">Stock level shown as relative bars (illustrative).</p>
        </div>
      </app-browser-frame>

      <app-phone-frame label="FreshBasket customer storefront mockup (illustrative)" class="absolute right-0 bottom-0 w-[30%] min-w-[7.5rem]">
        <div class="flex size-full flex-col gap-[3cqw] p-[6cqw] pt-[13cqw]">
          <p class="text-[7cqw] font-bold">FreshBasket</p>
          <div class="flex gap-[1.6cqw] overflow-hidden text-[3.2cqw]">
            @for (c of cats; track c; let i = $index) {
              <span class="rounded-full px-[3cqw] py-[1.4cqw]" [class]="i === 0 ? 'bg-accent text-accent-ink' : 'bg-white/[0.08] text-[#a1a1b0]'">{{ c }}</span>
            }
          </div>
          <div class="grid grid-cols-2 gap-[2.4cqw]">
            @for (p of products; track $index) {
              <div class="rounded-[3cqw] bg-white/[0.05] p-[2.4cqw]">
                <div class="mb-[2cqw] aspect-square rounded-[2cqw]" [style.background]="p"></div>
                <div class="mb-[1.6cqw] h-[1.4cqw] w-[70%] rounded-full bg-white/20"></div>
                <div class="rounded-full bg-accent py-[1cqw] text-center text-[3cqw] font-semibold text-accent-ink">Add</div>
              </div>
            }
          </div>
          <div class="mt-auto flex gap-[1.6cqw] text-center text-[3cqw]">
            <span class="flex-1 rounded-full bg-white/[0.08] py-[1.8cqw]">Cash on Delivery</span>
            <span class="flex-1 rounded-full bg-accent py-[1.8cqw] font-semibold text-accent-ink">Pay with Stripe</span>
          </div>
        </div>
      </app-phone-frame>
    </div>
  `,
})
export class FreshbasketVisual {
  protected readonly tabs = ['Products', 'Stock', 'Orders'];
  protected readonly cats = ['Fruits', 'Veg', 'Dairy'];
  protected readonly rows = [
    { color: '#7bd36b', w: 36, stock: 80 },
    { color: '#ffb257', w: 28, stock: 45 },
    { color: '#ff7a7a', w: 42, stock: 25 },
    { color: '#9ad7ff', w: 32, stock: 65 },
  ];
  protected readonly products = [
    'linear-gradient(135deg,#7bd36b,#2f9e44)',
    'linear-gradient(135deg,#ffb257,#e8590c)',
    'linear-gradient(135deg,#ff9fb0,#d6336c)',
    'linear-gradient(135deg,#9ad7ff,#1c7ed6)',
  ];
}
