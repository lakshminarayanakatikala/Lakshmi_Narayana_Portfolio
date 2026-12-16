import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  DestroyRef,
} from '@angular/core';
import { Diagram, FlowEdge, FlowNode, Side, Tone } from './diagrams.data';

interface RenderEdge {
  d: string;
  dashed: boolean;
  label?: string;
  lx: number;
  ly: number;
  delay: number;
}

const TONE: Record<Tone, { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'rgb(198 255 61 / 0.14)', stroke: 'var(--accent-text)', text: 'var(--text)' },
  neutral: { fill: 'var(--surface-2)', stroke: 'var(--border-strong)', text: 'var(--text)' },
  muted: { fill: 'var(--surface)', stroke: 'var(--border)', text: 'var(--text)' },
  warn: { fill: 'rgb(255 176 138 / 0.12)', stroke: '#e0803a', text: 'var(--text)' },
};

/**
 * Generic animated SVG flow diagram. Nodes fade/scale in, edges fade in in sequence,
 * and (when motion is allowed) small packets travel along the edges.
 */
@Component({
  selector: 'app-flow-diagram',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <figure class="m-0">
      <div
        class="overflow-x-auto rounded-lg focus-visible:outline-2"
        tabindex="0"
        role="region"
        [attr.aria-label]="diagram().title + ' (scrollable diagram)'"
      >
      <svg
        [attr.viewBox]="'0 0 ' + diagram().width + ' ' + diagram().height"
        class="h-auto w-full min-w-[600px]"
        role="img"
        [attr.aria-label]="diagram().title + '. ' + diagram().caption"
      >
        <defs>
          <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="var(--text-muted)" />
          </marker>
        </defs>

        @for (g of diagram().groups ?? []; track g.label) {
          <g class="fd-fade" [class.fd-in]="seen()" style="transition-delay: 0s">
            <rect [attr.x]="g.x" [attr.y]="g.y" [attr.width]="g.w" [attr.height]="g.h" rx="22" fill="none" stroke="var(--border-strong)" stroke-dasharray="5 6" />
            <text [attr.x]="g.x + 18" [attr.y]="g.y + 22" fill="var(--text-muted)" font-size="12" font-family="var(--font-mono)">{{ g.label }}</text>
          </g>
        }

        @for (e of edges(); track $index) {
          <g class="fd-fade" [class.fd-in]="seen()" [style.transition-delay.ms]="e.delay">
            <path
              [attr.d]="e.d"
              fill="none"
              stroke="var(--text-muted)"
              stroke-opacity="0.7"
              stroke-width="1.6"
              [attr.stroke-dasharray]="e.dashed ? '5 5' : null"
              marker-end="url(#arrowhead)"
            />
            @if (e.label) {
              <text [attr.x]="e.lx" [attr.y]="e.ly - 7" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">{{ e.label }}</text>
            }
          </g>
          @if (packets()) {
            <circle r="3.5" fill="var(--accent)" opacity="0.9">
              <animateMotion [attr.path]="e.d" dur="3.2s" [attr.begin]="e.delay / 1000 + 0.6 + 's'" repeatCount="indefinite" />
            </circle>
          }
        }

        @for (n of diagram().nodes; track n.id; let i = $index) {
          <g
            class="fd-node"
            [class.fd-in]="seen()"
            [style.transition-delay.ms]="i * 70"
            [style.transform-origin]="n.x + n.w / 2 + 'px ' + (n.y + n.h / 2) + 'px'"
          >
            <rect [attr.x]="n.x" [attr.y]="n.y" [attr.width]="n.w" [attr.height]="n.h" rx="14" [attr.fill]="tone(n).fill" [attr.stroke]="tone(n).stroke" stroke-width="1.4" />
            <text [attr.x]="n.x + n.w / 2" [attr.y]="n.y + n.h / 2 + (n.sub ? -3 : 5)" text-anchor="middle" [attr.fill]="tone(n).text" font-size="14" font-weight="600" font-family="var(--font-sans)">{{ n.label }}</text>
            @if (n.sub) {
              <text [attr.x]="n.x + n.w / 2" [attr.y]="n.y + n.h / 2 + 15" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">{{ n.sub }}</text>
            }
          </g>
        }
      </svg>
      </div>
      <p class="mt-2 text-xs text-muted md:hidden" aria-hidden="true">Swipe sideways to see the whole diagram →</p>
      @if (showCaption()) {
        <figcaption class="mt-3 text-sm text-muted">{{ diagram().caption }}</figcaption>
      }
    </figure>
  `,
  styles: `
    /* Node/edge entrance: opacity + transform only. Without JS/motion the diagram is simply visible. */
    :host-context(.motion) .fd-fade,
    :host-context(.motion) .fd-node {
      opacity: 0;
      transition:
        opacity 0.6s var(--ease),
        transform 0.6s var(--ease);
    }
    :host-context(.motion) .fd-node {
      transform: scale(0.9);
    }
    :host-context(.motion) .fd-in {
      opacity: 1;
      transform: none;
    }
  `,
})
export class FlowDiagram {
  readonly diagram = input.required<Diagram>();
  readonly showCaption = input(true);

  protected readonly seen = signal(false);
  protected readonly packets = signal(false);

  protected readonly edges = computed<RenderEdge[]>(() => {
    const d = this.diagram();
    const byId = new Map(d.nodes.map((n) => [n.id, n]));
    return d.edges.map((e, i) => this.route(e, byId, i));
  });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        this.seen.set(true);
        return;
      }
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          this.seen.set(true);
          io.disconnect();
          setTimeout(() => this.packets.set(true), 900);
        },
        { threshold: 0.25 },
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }

  protected tone(n: FlowNode) {
    return TONE[n.tone];
  }

  private route(e: FlowEdge, byId: Map<string, FlowNode>, i: number): RenderEdge {
    const a = byId.get(e.from)!;
    const b = byId.get(e.to)!;
    const [sa, sb]: [Side, Side] = e.sides ?? this.autoSides(a, b);
    const s = anchor(a, sa);
    const t = anchor(b, sb);
    const k = Math.min(120, Math.max(40, Math.hypot(t.x - s.x, t.y - s.y) * 0.45));
    const ds = DIR[sa];
    const dt = DIR[sb];
    const tip = { x: t.x + dt.x * 3, y: t.y + dt.y * 3 }; // stop just short so the arrowhead touches the node
    const d = `M${s.x} ${s.y} C${s.x + ds.x * k} ${s.y + ds.y * k} ${tip.x + dt.x * k} ${tip.y + dt.y * k} ${tip.x} ${tip.y}`;
    return { d, dashed: !!e.dashed, label: e.label, lx: (s.x + t.x) / 2, ly: (s.y + t.y) / 2, delay: 350 + i * 110 };
  }

  private autoSides(a: FlowNode, b: FlowNode): [Side, Side] {
    const dx = b.x + b.w / 2 - (a.x + a.w / 2);
    const dy = b.y + b.h / 2 - (a.y + a.h / 2);
    if (Math.abs(dx) >= Math.abs(dy) * 1.1) return dx > 0 ? ['r', 'l'] : ['l', 'r'];
    return dy > 0 ? ['b', 't'] : ['t', 'b'];
  }
}

const DIR: Record<Side, { x: number; y: number }> = {
  l: { x: -1, y: 0 },
  r: { x: 1, y: 0 },
  t: { x: 0, y: -1 },
  b: { x: 0, y: 1 },
};

function anchor(n: FlowNode, side: Side): { x: number; y: number } {
  switch (side) {
    case 'l':
      return { x: n.x, y: n.y + n.h / 2 };
    case 'r':
      return { x: n.x + n.w, y: n.y + n.h / 2 };
    case 't':
      return { x: n.x + n.w / 2, y: n.y };
    default:
      return { x: n.x + n.w / 2, y: n.y + n.h };
  }
}
