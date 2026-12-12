const ROOM_MS = 320;
const HOVER_MS = 200;
const SCROLL_IDLE_MS = 150;

export class ActivityGridController {
  private readonly grid: HTMLElement;
  private readonly cards: HTMLElement[];
  private readonly compactViewport: MediaQueryList;
  private readonly reduce: boolean;

  private hoveredCard: HTMLElement | null = null;
  private focusedCard: HTMLElement | null = null;
  private pendingCard: HTMLElement | null = null;
  private timer = 0;
  private hoverTimer = 0;
  private leaveTimer = 0;
  private scrollTimer = 0;
  private scrolling = false;

  private readonly onCompactChange = () => this.resetOnCompact();
  private readonly onScroll = () => {
    this.scrolling = true;
    this.grid.classList.add('is-scrolling');
    if (this.pendingCard) {
      clearTimeout(this.hoverTimer);
      this.pendingCard = null;
    }
    clearTimeout(this.scrollTimer);
    this.scrollTimer = window.setTimeout(() => {
      this.scrolling = false;
      this.grid.classList.remove('is-scrolling');
    }, SCROLL_IDLE_MS);
  };

  constructor(grid: HTMLElement, reduce: boolean) {
    this.grid = grid;
    this.cards = Array.from(grid.querySelectorAll<HTMLElement>(':scope > article.tile'));
    this.compactViewport = matchMedia('(max-width:1068px)');
    this.reduce = reduce;
  }

  start() {
    this.compactViewport.addEventListener('change', this.onCompactChange);
    document.addEventListener('scroll', this.onScroll, { capture: true, passive: true });

    this.cards.forEach((card) => {
      card.addEventListener('pointerenter', this.onPointerEnter);
      card.addEventListener('pointermove', this.onPointerMove);
      card.addEventListener('pointerleave', this.onPointerLeave);
      card.addEventListener('focusin', this.onFocusIn);
      card.addEventListener('focusout', this.onFocusOut);
    });
  }

  destroy() {
    this.compactViewport.removeEventListener('change', this.onCompactChange);
    document.removeEventListener('scroll', this.onScroll, true);
    this.cards.forEach((card) => {
      card.removeEventListener('pointerenter', this.onPointerEnter);
      card.removeEventListener('pointermove', this.onPointerMove);
      card.removeEventListener('pointerleave', this.onPointerLeave);
      card.removeEventListener('focusin', this.onFocusIn);
      card.removeEventListener('focusout', this.onFocusOut);
    });
    clearTimeout(this.timer);
    clearTimeout(this.hoverTimer);
    clearTimeout(this.leaveTimer);
    clearTimeout(this.scrollTimer);
  }

  private readonly onPointerEnter = () => clearTimeout(this.leaveTimer);

  private readonly onPointerMove = (event: PointerEvent) => {
    this.scheduleCard(event.currentTarget as HTMLElement);
  };

  private readonly onPointerLeave = (event: PointerEvent) => {
    const card = event.currentTarget as HTMLElement;
    if (this.pendingCard === card) {
      clearTimeout(this.hoverTimer);
      this.pendingCard = null;
    }
    if (this.hoveredCard !== card) return;
    clearTimeout(this.leaveTimer);
    if (this.reduce) {
      this.hoveredCard = null;
      this.apply();
      return;
    }
    this.leaveTimer = window.setTimeout(() => this.checkLeave(card), HOVER_MS);
  };

  private readonly onFocusIn = (event: FocusEvent) => {
    const card = event.currentTarget as HTMLElement;
    clearTimeout(this.hoverTimer);
    clearTimeout(this.leaveTimer);
    this.pendingCard = null;
    this.focusedCard = card;
    this.apply();
  };

  private readonly onFocusOut = (event: FocusEvent) => {
    const card = event.currentTarget as HTMLElement;
    if (card.contains(event.relatedTarget as Node | null)) return;
    if (this.focusedCard === card) this.focusedCard = null;
    this.apply();
  };

  private setGrid(expanded: number | null, stage: string | null) {
    if (expanded === null) {
      delete this.grid.dataset.expanded;
      delete this.grid.dataset.stage;
      return;
    }
    this.grid.dataset.expanded = String(expanded);
    this.grid.dataset.stage = stage ?? '';
  }

  private expandNow() {
    const card = this.hoveredCard || this.focusedCard;
    if (!card) {
      this.apply();
      return;
    }
    this.setGrid(this.cards.indexOf(card) + 1, 'active');
  }

  private apply() {
    clearTimeout(this.timer);
    const card = this.hoveredCard || this.focusedCard;
    const next = card ? this.cards.indexOf(card) + 1 : null;
    const current = this.grid.dataset.expanded ? Number(this.grid.dataset.expanded) : null;
    const stage = this.grid.dataset.stage || null;

    if (this.compactViewport.matches) {
      this.setGrid(null, null);
      return;
    }
    if (this.reduce) {
      this.setGrid(next, next ? 'active' : null);
      return;
    }

    if (next !== null) {
      if (next === current && stage === 'active') return;
      if (next !== current) this.setGrid(next, 'others');
      this.timer = window.setTimeout(() => this.expandNow(), ROOM_MS);
      return;
    }

    if (current !== null && stage === 'active') {
      this.setGrid(current, 'others');
      this.timer = window.setTimeout(() => this.apply(), ROOM_MS);
    } else {
      this.setGrid(null, null);
    }
  }

  private resetOnCompact() {
    if (!this.compactViewport.matches) return;
    this.hoveredCard = null;
    this.focusedCard = null;
    clearTimeout(this.hoverTimer);
    clearTimeout(this.leaveTimer);
    this.pendingCard = null;
    this.apply();
  }

  private scheduleCard(card: HTMLElement) {
    if (this.compactViewport.matches || this.hoveredCard === card) return;
    clearTimeout(this.leaveTimer);
    clearTimeout(this.hoverTimer);
    this.pendingCard = card;
    this.hoverTimer = window.setTimeout(() => {
      if (this.pendingCard !== card) return;
      this.pendingCard = null;
      if (this.scrolling || !card.matches(':hover')) return;
      this.hoveredCard = card;
      this.apply();
    }, HOVER_MS);
  }

  private checkLeave(card: HTMLElement) {
    if (this.hoveredCard !== card) return;
    if (this.scrolling) {
      this.leaveTimer = window.setTimeout(() => this.checkLeave(card), HOVER_MS);
      return;
    }
    if (!card.matches(':hover')) {
      this.hoveredCard = null;
      this.apply();
    }
  }
}
