export type Tone = 'accent' | 'neutral' | 'muted' | 'warn';

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: Tone;
}
export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  /** Optional anchor sides [from, to]: l/r/t/b. Auto-chosen when omitted. */
  sides?: [Side, Side];
}
export type Side = 'l' | 'r' | 't' | 'b';
export interface FlowGroup {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Diagram {
  title: string;
  caption: string;
  width: number;
  height: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
  groups?: FlowGroup[];
}

/** ZestBot: MVC backend + PostgreSQL + Docker */
export const zestbotDiagram: Diagram = {
  title: 'ZestBot backend architecture',
  caption:
    'Request flow through the MVC backend: routes, controllers, Prisma and PostgreSQL, with the OTP/SMS provider and earnings engine, containerized with Docker.',
  width: 820,
  height: 330,
  groups: [{ label: 'Docker container', x: 175, y: 20, w: 625, h: 290 }],
  nodes: [
    { id: 'app', label: 'Rider app', sub: 'React Native', x: 10, y: 130, w: 125, h: 64, tone: 'muted' },
    { id: 'routes', label: 'Routes', sub: 'Express', x: 200, y: 130, w: 110, h: 64, tone: 'neutral' },
    { id: 'ctrl', label: 'Controllers', sub: 'MVC', x: 350, y: 130, w: 120, h: 64, tone: 'accent' },
    { id: 'prisma', label: 'Prisma', sub: 'models', x: 520, y: 52, w: 110, h: 64, tone: 'neutral' },
    { id: 'pg', label: 'PostgreSQL', sub: 'database', x: 665, y: 52, w: 125, h: 64, tone: 'muted' },
    { id: 'earn', label: 'Earnings engine', sub: '7 payout components', x: 520, y: 140, w: 150, h: 64, tone: 'accent' },
    { id: 'otp', label: 'OTP / SMS', sub: 'authentication', x: 350, y: 236, w: 120, h: 56, tone: 'neutral' },
  ],
  edges: [
    { from: 'app', to: 'routes', label: 'REST' },
    { from: 'routes', to: 'ctrl' },
    { from: 'ctrl', to: 'prisma' },
    { from: 'prisma', to: 'pg' },
    { from: 'ctrl', to: 'earn' },
    { from: 'earn', to: 'prisma', dashed: true },
    { from: 'ctrl', to: 'otp', dashed: true },
  ],
};

/** MFT: onboarding workflow */
export const mftWorkflow: Diagram = {
  title: 'MFT onboarding workflow',
  caption:
    'Form submission → BPO verification → manager approval → closure, with correction requests and resubmission looping back.',
  width: 860,
  height: 300,
  nodes: [
    { id: 'submit', label: 'Form submitted', x: 10, y: 40, w: 130, h: 58, tone: 'neutral' },
    { id: 'verify', label: 'BPO verification', x: 190, y: 40, w: 140, h: 58, tone: 'accent' },
    { id: 'review', label: 'Manager review', x: 380, y: 40, w: 140, h: 58, tone: 'accent' },
    { id: 'approved', label: 'Approved', x: 570, y: 40, w: 110, h: 58, tone: 'accent' },
    { id: 'closed', label: 'Closure', x: 730, y: 40, w: 110, h: 58, tone: 'muted' },
    { id: 'correct', label: 'Correction request', x: 190, y: 190, w: 150, h: 58, tone: 'warn' },
    { id: 'rejected', label: 'Rejected', x: 400, y: 190, w: 110, h: 58, tone: 'warn' },
  ],
  edges: [
    { from: 'submit', to: 'verify' },
    { from: 'verify', to: 'review' },
    { from: 'review', to: 'approved' },
    { from: 'approved', to: 'closed' },
    { from: 'verify', to: 'correct', dashed: true },
    { from: 'review', to: 'rejected', dashed: true },
    { from: 'rejected', to: 'correct', dashed: true },
    { from: 'correct', to: 'submit', label: 'resubmit', dashed: true, sides: ['l', 'b'] },
  ],
};

/** FreshBasket: checkout */
export const freshbasketDiagram: Diagram = {
  title: 'FreshBasket checkout',
  caption: 'Cart to placed order, with Cash on Delivery or Stripe, then email notification and seller order tracking.',
  width: 820,
  height: 320,
  nodes: [
    { id: 'cart', label: 'Cart', x: 10, y: 130, w: 100, h: 58, tone: 'neutral' },
    { id: 'addr', label: 'Delivery address', x: 150, y: 130, w: 130, h: 58, tone: 'neutral' },
    { id: 'pay', label: 'Choose payment', x: 320, y: 130, w: 130, h: 58, tone: 'accent' },
    { id: 'cod', label: 'Cash on Delivery', x: 490, y: 50, w: 140, h: 58, tone: 'muted' },
    { id: 'stripe', label: 'Stripe payment', x: 490, y: 210, w: 140, h: 58, tone: 'accent' },
    { id: 'placed', label: 'Order placed', x: 670, y: 130, w: 130, h: 58, tone: 'accent' },
    { id: 'mail', label: 'Email notification', x: 670, y: 14, w: 140, h: 50, tone: 'muted' },
    { id: 'seller', label: 'Seller dashboard', x: 670, y: 252, w: 140, h: 50, tone: 'neutral' },
  ],
  edges: [
    { from: 'cart', to: 'addr' },
    { from: 'addr', to: 'pay' },
    { from: 'pay', to: 'cod' },
    { from: 'pay', to: 'stripe' },
    { from: 'cod', to: 'placed' },
    { from: 'stripe', to: 'placed' },
    { from: 'placed', to: 'mail', dashed: true },
    { from: 'placed', to: 'seller', dashed: true },
  ],
};

export const mftRoles = ['Executive', 'Team Lead', 'BPO', 'Manager', 'Admin', 'Reporter'];
