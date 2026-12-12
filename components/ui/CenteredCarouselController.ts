const DEFAULTS = {
  autoMs: 5500,
  lockMs: 1240,
  slideMs: '1.6s',
} as const;

export type CenteredCarouselOptions = {
  gapVariable: string;
  autoMs?: number;
  lockMs?: number;
  slideMs?: string;
};

export class CenteredCarouselController {
  private readonly track: HTMLElement;
  private readonly cards: HTMLElement[];
  private readonly reduce: boolean;
  private readonly gapVariable: string;
  private readonly autoMs: number;
  private readonly lockMs: number;
  private readonly placed: number[];
  private readonly slideTransition: string;

  private active = 0;
  private locked = false;
  private placing = false;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private lockTimer: ReturnType<typeof setTimeout> | null = null;
  private autoRemaining: number;
  private autoStartedAt = 0;
  private lockRemaining: number;
  private lockStartedAt = 0;
  private pausedAnimations: Animation[] = [];
  private swiped = false;

  private readonly onVisibility = () => {
    if (document.hidden) this.pauseMotion();
    else this.resumeMotion();
  };
  private readonly onResize = () => this.slide();
  private readonly onPointerDown = (event: PointerEvent) => {
    this.track.dataset.x = String(event.clientX);
  };
  private readonly onPointerUp = (event: PointerEvent) => {
    const distance = event.clientX - Number(this.track.dataset.x);
    if (Math.abs(distance) > 40) {
      this.move(distance < 0 ? 1 : -1, true);
      this.swiped = true;
    }
  };
  private readonly onTrackClickCapture = (event: MouseEvent) => {
    if (this.swiped) {
      event.stopPropagation();
      event.preventDefault();
      this.swiped = false;
      return;
    }

    const target = event.target as Element | null;
    const card = target?.closest?.('.card') as HTMLElement | null;
    if (!card || !this.track.contains(card) || card.classList.contains('current')) return;
    if (target?.closest?.('.expand-btn') || target?.closest?.('.card-dialog')) return;

    const index = this.cards.indexOf(card);
    if (index < 0) return;
    event.stopPropagation();
    event.preventDefault();
    this.moveTo(index);
  };

  constructor(track: HTMLElement, reduce: boolean, options: CenteredCarouselOptions) {
    this.track = track;
    this.cards = Array.from(track.children) as HTMLElement[];
    this.reduce = reduce;
    this.gapVariable = options.gapVariable;
    this.autoMs = options.autoMs ?? DEFAULTS.autoMs;
    this.lockMs = options.lockMs ?? DEFAULTS.lockMs;
    this.autoRemaining = this.autoMs;
    this.lockRemaining = this.lockMs;
    this.placed = this.cards.map(() => 0);
    this.slideTransition = reduce ? 'none' : `transform ${options.slideMs ?? DEFAULTS.slideMs} cubic-bezier(0.22, 1, 0.36, 1)`;
  }

  previous() {
    this.move(-1, true);
  }

  next() {
    this.move(1, true);
  }

  start() {
    document.addEventListener('visibilitychange', this.onVisibility);
    window.addEventListener('resize', this.onResize);
    this.track.addEventListener('pointerdown', this.onPointerDown);
    this.track.addEventListener('pointerup', this.onPointerUp);
    this.track.addEventListener('click', this.onTrackClickCapture, true);

    this.resetTimer();
    this.placing = true;
    this.cards.forEach((card) => { card.style.transition = 'none'; });
    this.slide();
    this.track.style.visibility = 'visible';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      this.cards.forEach((card) => { card.style.transition = this.slideTransition; });
      this.track.classList.add('is-ready');
      this.placing = false;
    }));

    this.cards.forEach((card) => {
      const image = card.querySelector('.card-image');
      if (!image) {
        card.classList.add('is-loaded');
        return;
      }
      const loaded = () => card.classList.add('is-loaded');
      if (image instanceof HTMLImageElement && image.complete) loaded();
      else {
        image.addEventListener('load', loaded, { once: true });
        image.addEventListener('error', loaded, { once: true });
      }
    });
  }

  destroy() {
    if (this.timer) clearTimeout(this.timer);
    if (this.lockTimer) clearTimeout(this.lockTimer);
    document.removeEventListener('visibilitychange', this.onVisibility);
    window.removeEventListener('resize', this.onResize);
    this.track.removeEventListener('pointerdown', this.onPointerDown);
    this.track.removeEventListener('pointerup', this.onPointerUp);
    this.track.removeEventListener('click', this.onTrackClickCapture, true);
  }

  private slide(dir = 0) {
    const width = this.cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(this.track).getPropertyValue(this.gapVariable)) || 0;
    const pitch = width + gap;
    const count = this.cards.length;

    this.cards.forEach((card, index) => {
      let position = index - this.active;
      if (position > count / 2) position -= count;
      if (position < -count / 2) position += count;

      if (Math.abs(position - this.placed[index]) > 1) {
        if (!this.placing) card.style.transition = 'none';
        card.style.transform = `translate3d(${(position + dir) * pitch}px,0,0)`;
        void card.offsetWidth;
        if (!this.placing) card.style.transition = this.slideTransition;
        card.style.transform = `translate3d(${position * pitch}px,0,0)`;
      } else {
        if (!this.placing) card.style.transition = this.slideTransition;
        card.style.transform = `translate3d(${position * pitch}px,0,0)`;
      }

      this.placed[index] = position;
      card.classList.toggle('current', position === 0);
    });
  }

  private scheduleAuto(delay = this.autoMs) {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    if (this.reduce || document.hidden) return;
    this.autoRemaining = Math.max(0, delay);
    this.autoStartedAt = performance.now();
    this.timer = setTimeout(() => {
      this.timer = null;
      this.autoRemaining = this.autoMs;
      this.move(1);
    }, this.autoRemaining);
  }

  private resetTimer() {
    this.scheduleAuto(this.autoMs);
  }

  private scheduleUnlock(delay = this.lockRemaining) {
    if (this.lockTimer) clearTimeout(this.lockTimer);
    this.lockRemaining = Math.max(0, delay);
    this.lockStartedAt = performance.now();
    this.lockTimer = setTimeout(() => {
      this.locked = false;
      this.lockTimer = null;
      this.lockRemaining = 0;
    }, this.lockRemaining);
  }

  private move(direction: number, manual = false) {
    if (!manual && (this.locked || document.hidden)) return;
    if (manual && this.locked) {
      if (this.lockTimer) clearTimeout(this.lockTimer);
      this.lockTimer = null;
      this.locked = false;
      this.lockRemaining = 0;
    }
    this.active = (this.active + direction + this.cards.length) % this.cards.length;
    this.slide(direction);
    this.resetTimer();
    if (!manual) this.scheduleUnlock(this.lockMs);
  }

  private moveTo(index: number) {
    let direction = index - this.active;
    const count = this.cards.length;
    if (direction > count / 2) direction -= count;
    if (direction < -count / 2) direction += count;
    if (direction === 0) return;
    this.move(direction, true);
  }

  private pauseAuto() {
    if (!this.timer) return;
    this.autoRemaining = Math.max(0, this.autoRemaining - (performance.now() - this.autoStartedAt));
    clearTimeout(this.timer);
    this.timer = null;
  }

  private pauseLock() {
    if (!this.locked || !this.lockTimer) return;
    this.lockRemaining = Math.max(0, this.lockRemaining - (performance.now() - this.lockStartedAt));
    clearTimeout(this.lockTimer);
    this.lockTimer = null;
  }

  private pauseSlide() {
    this.pausedAnimations = this.cards
      .flatMap((card) => card.getAnimations())
      .filter((animation) => animation.playState === 'running' || (animation.playState as string) === 'pending');
    this.pausedAnimations.forEach((animation) => animation.pause());
  }

  private pauseMotion() {
    this.pauseAuto();
    this.pauseLock();
    this.pauseSlide();
  }

  private resumeMotion() {
    this.pausedAnimations.forEach((animation) => animation.play());
    this.pausedAnimations = [];
    if (this.locked) this.scheduleUnlock(this.lockRemaining);
    this.scheduleAuto(this.autoRemaining);
  }
}
