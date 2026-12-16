import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { profile } from '../../data/profile.data';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';
import { Reveal } from '../../shared/ui/reveal.directive';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Button, Icon, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" aria-labelledby="contact-title">
      <div class="container-x">
        <!-- CTA: one dominant action, then quieter alternatives -->
        <div
          class="relative isolate overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface px-6 py-14 sm:px-12 sm:py-20"
          appReveal="scale"
        >
          <div
            class="pointer-events-none absolute -top-1/2 -right-1/4 -z-10 size-[60rem] max-w-none rounded-full opacity-25 blur-3xl"
            style="background: radial-gradient(circle, var(--grad-a), transparent 60%)"
            aria-hidden="true"
          ></div>
          <p class="eyebrow mb-5 flex items-center gap-3">
            <span class="h-px w-8 bg-accent-text/70" aria-hidden="true"></span>Contact
          </p>
          <h2 id="contact-title" class="display-xl !text-[clamp(2.5rem,1rem+6.5vw,6.5rem)]">
            Let's build<br />something <span class="text-gradient">solid.</span>
          </h2>
          <p class="mt-6 max-w-xl text-lg text-muted">
            I'm open to full-stack and backend roles. If you have a role, a project or a question, I'd like to hear
            about it.
          </p>
          <div class="mt-9 flex flex-wrap items-center gap-3">
            <a appBtn size="lg" arrow icon="arrowUpRight" [href]="'mailto:' + profile.email">Email me</a>
            <a appBtn size="lg" variant="ghost" [href]="profile.linkedin.href" target="_blank" rel="noopener noreferrer"
              ><app-icon name="linkedin" [size]="18" />LinkedIn</a
            >
            <a appBtn size="lg" variant="ghost" [href]="profile.github.href" target="_blank" rel="noopener noreferrer"
              ><app-icon name="github" [size]="18" />GitHub</a
            >
          </div>
        </div>

        <!-- Form + direct details -->
        <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div class="min-w-0" appReveal>
            <h3 class="text-2xl font-semibold">Prefer to write it down?</h3>
            <p class="mt-3 text-muted">Send a message here and I'll reply by email.</p>
            <ul class="mt-8 space-y-2">
              <li>
                <a class="group flex min-h-12 items-center gap-4 rounded-xl p-2 transition-colors hover:bg-surface-2" [href]="'mailto:' + profile.email">
                  <span class="grid size-11 place-items-center rounded-full border border-border"><app-icon name="mail" /></span>
                  <span class="min-w-0 [overflow-wrap:anywhere]">{{ profile.email }}</span>
                </a>
              </li>
              <li>
                <a class="group flex min-h-12 items-center gap-4 rounded-xl p-2 transition-colors hover:bg-surface-2" [href]="profile.phoneHref">
                  <span class="grid size-11 place-items-center rounded-full border border-border"><app-icon name="phone" /></span>
                  <span class="min-w-0">{{ profile.phone }}</span>
                </a>
              </li>
              <li>
                <a class="group flex min-h-12 items-center gap-4 rounded-xl p-2 transition-colors hover:bg-surface-2" [href]="profile.linkedin.href" target="_blank" rel="noopener noreferrer">
                  <span class="grid size-11 place-items-center rounded-full border border-border"><app-icon name="linkedin" /></span>
                  <span class="min-w-0 [overflow-wrap:anywhere]">{{ profile.linkedin.label }}</span>
                </a>
              </li>
              <li>
                <a class="group flex min-h-12 items-center gap-4 rounded-xl p-2 transition-colors hover:bg-surface-2" [href]="profile.github.href" target="_blank" rel="noopener noreferrer">
                  <span class="grid size-11 place-items-center rounded-full border border-border"><app-icon name="github" /></span>
                  <span class="min-w-0 [overflow-wrap:anywhere]">{{ profile.github.label }}</span>
                </a>
              </li>
            </ul>
          </div>

          <div class="card min-w-0 p-5 sm:p-8" appReveal [revealDelay]="0.1">
            @if (status() === 'success') {
              <div class="py-10 text-center" role="status">
                <span class="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-accent text-accent-ink"
                  ><app-icon name="check" [size]="30"
                /></span>
                <h3 class="text-2xl font-semibold">Message sent. Thank you!</h3>
                <p class="mx-auto mt-2 max-w-sm text-muted">I'll get back to you by email as soon as I can.</p>
                <button appBtn type="button" variant="ghost" class="mt-6" (click)="reset()">Send another</button>
              </div>
            } @else {
              <form [formGroup]="form" (ngSubmit)="submit()" novalidate #formEl>
                <div class="grid gap-5">
                  <div>
                    <label for="cf-name" class="mb-1.5 block text-sm font-medium">Name</label>
                    <input
                      id="cf-name"
                      type="text"
                      formControlName="name"
                      autocomplete="name"
                      class="field"
                      [attr.aria-invalid]="invalid('name')"
                      aria-describedby="cf-name-err"
                    />
                    <p id="cf-name-err" class="err" [class.hidden]="!invalid('name')">Please tell me your name (2+ characters).</p>
                  </div>

                  <div>
                    <label for="cf-email" class="mb-1.5 block text-sm font-medium">Email</label>
                    <input
                      id="cf-email"
                      type="email"
                      formControlName="email"
                      autocomplete="email"
                      inputmode="email"
                      class="field"
                      [attr.aria-invalid]="invalid('email')"
                      aria-describedby="cf-email-err"
                    />
                    <p id="cf-email-err" class="err" [class.hidden]="!invalid('email')">Please enter a valid email address.</p>
                  </div>

                  <div>
                    <label for="cf-message" class="mb-1.5 block text-sm font-medium">Message</label>
                    <textarea
                      id="cf-message"
                      rows="6"
                      formControlName="message"
                      class="field resize-y"
                      [attr.aria-invalid]="invalid('message')"
                      aria-describedby="cf-message-err"
                    ></textarea>
                    <p id="cf-message-err" class="err" [class.hidden]="!invalid('message')">
                      Please write at least 10 characters (up to 2000).
                    </p>
                  </div>

                  <!-- Honeypot: hidden from people and assistive tech; bots fill it in -->
                  <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                    <label for="cf-website">Leave this field empty</label>
                    <input id="cf-website" type="text" formControlName="website" tabindex="-1" autocomplete="off" />
                  </div>

                  <div class="flex flex-wrap items-center gap-4">
                    <button appBtn type="submit" size="lg" [disabled]="status() === 'sending'" class="disabled:opacity-60">
                      @if (status() === 'sending') {
                        Sending…
                      } @else {
                        Send message <app-icon name="send" [size]="18" />
                      }
                    </button>
                  </div>

                  <div aria-live="polite">
                    @if (status() === 'error') {
                      <p class="flex items-start gap-2 rounded-xl border border-[#e0803a]/50 bg-[#e0803a]/10 p-4 text-sm" role="alert">
                        <app-icon name="alert" [size]="18" />
                        <span>
                          Something went wrong sending that. Please try again, or email me directly at
                          <a class="underline" [href]="'mailto:' + profile.email">{{ profile.email }}</a>.
                        </span>
                      </p>
                    }
                    @if (status() === 'unconfigured') {
                      <p class="rounded-xl border border-border-strong bg-surface-2 p-4 text-sm">
                        The contact form isn't connected yet, so I've opened your email app instead. If nothing opened, write to
                        <a class="underline" [href]="'mailto:' + profile.email">{{ profile.email }}</a>.
                      </p>
                    }
                  </div>
                </div>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .field {
      width: 100%;
      min-height: 2.9rem;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-strong);
      background: var(--bg);
      color: var(--text);
      padding: 0.7rem 0.95rem;
      font: inherit;
      transition:
        border-color 0.2s,
        box-shadow 0.2s;
    }
    .field:focus-visible {
      outline: none;
      border-color: var(--accent-text);
      box-shadow: 0 0 0 3px rgb(198 255 61 / 0.25);
    }
    .field[aria-invalid='true'] {
      border-color: #e0803a;
    }
    .err {
      margin-top: 0.4rem;
      font-size: 0.85rem;
      color: #e0803a;
    }
    :host-context(:root[data-theme='light']) .err {
      color: #a24a0a;
    }
  `,
})
export class Contact {
  protected readonly profile = profile;
  protected readonly status = signal<Status>('idle');
  private readonly fb = inject(FormBuilder);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private renderedAt = 0;

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    website: [''], // honeypot
  });

  constructor() {
    afterNextRender(() => (this.renderedAt = Date.now()));
  }

  protected invalid(name: 'name' | 'email' | 'message'): 'true' | null {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty) ? 'true' : null;
  }

  protected reset(): void {
    this.form.reset();
    this.status.set('idle');
  }

  protected async submit(): Promise<void> {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.form.markAllAsDirty();
      const first = (['name', 'email', 'message'] as const).find((n) => this.form.controls[n].invalid);
      if (first) this.host.nativeElement.querySelector<HTMLElement>(`#cf-${first}`)?.focus();
      return;
    }
    const { name, email, message, website } = this.form.getRawValue();

    // Spam defences: filled honeypot, or submitted implausibly fast. Pretend success, send nothing.
    if (website || Date.now() - this.renderedAt < 2500) {
      this.status.set('success');
      return;
    }

    const cfg = environment.contact;
    const configured = cfg.provider === 'formspree' ? !!cfg.formspreeId : !!cfg.web3formsKey;
    if (!configured) {
      this.status.set('unconfigured');
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    this.status.set('sending');
    try {
      const res =
        cfg.provider === 'formspree'
          ? await fetch(`https://formspree.io/f/${cfg.formspreeId}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({ name, email, message }),
            })
          : await fetch('https://api.web3forms.com/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify({
                access_key: cfg.web3formsKey,
                subject: `Portfolio message from ${name}`,
                name,
                email,
                message,
              }),
            });
      const ok = res.ok && (cfg.provider === 'formspree' || (await res.json()).success === true);
      if (ok) {
        this.form.reset();
        this.status.set('success');
      } else {
        this.status.set('error');
      }
    } catch {
      this.status.set('error');
    }
  }
}
