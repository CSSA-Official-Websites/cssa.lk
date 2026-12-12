const DURATION = 520;
const EASING = 'cubic-bezier(.22,1,.36,1)';

export class EventDialogController {
  private readonly reduce: boolean;
  private animation: Animation | null = null;
  private closing = false;
  private scrollX = 0;
  private scrollY = 0;
  private cleanups: Array<() => void> = [];

  constructor(reduce: boolean) {
    this.reduce = reduce;
  }

  attach(card: HTMLElement, dialog: HTMLDialogElement | null) {
    const button = card.querySelector<HTMLButtonElement>('.expand-btn');
    const href = card.dataset.eventHref;

    if (href) {
      const redirect = (event: MouseEvent) => {
        event.stopPropagation();
        window.location.href = href;
      };
      button?.addEventListener('click', redirect);
      this.cleanups.push(() => button?.removeEventListener('click', redirect));
      return;
    }

    if (!dialog) return;

    const open = () => this.open(card, dialog);
    const close = (event: Event) => {
      event.preventDefault();
      this.close(dialog);
    };
    const backdrop = (event: MouseEvent) => {
      if (event.target === dialog) this.close(dialog);
    };

    button?.addEventListener('click', open);
    dialog.querySelector('.dialog-close')?.addEventListener('click', close);
    dialog.addEventListener('click', backdrop);
    dialog.addEventListener('cancel', close);

    this.cleanups.push(() => {
      button?.removeEventListener('click', open);
      dialog.querySelector('.dialog-close')?.removeEventListener('click', close);
      dialog.removeEventListener('click', backdrop);
      dialog.removeEventListener('cancel', close);
    });
  }

  destroy() {
    this.cleanups.forEach((cleanup) => cleanup());
    this.cleanups = [];
    if (this.animation) this.animation.cancel();
    this.animation = null;
    this.closing = false;
  }

  private lockScroll() {
    this.scrollX = window.scrollX;
    this.scrollY = window.scrollY;
    document.documentElement.classList.add('dialog-open');
    document.body.style.top = `-${this.scrollY}px`;
  }

  private unlockScroll() {
    document.documentElement.classList.remove('dialog-open');
    document.body.style.top = '';
    window.scrollTo(this.scrollX, this.scrollY);
  }

  private finishClose(dialog: HTMLDialogElement) {
    if (this.animation) this.animation.cancel();
    this.animation = null;
    this.closing = false;
    dialog.style.transformOrigin = '';
    dialog.close();
    this.unlockScroll();
  }

  private open(card: HTMLElement, dialog: HTMLDialogElement) {
    if (dialog.open || this.closing) return;
    const from = card.getBoundingClientRect();
    dialog.showModal();
    this.lockScroll();

    if (this.reduce) return;

    const target = dialog.getBoundingClientRect();
    if (target.width < 1 || target.height < 1) return;
    const dx = from.left - target.left;
    const dy = from.top - target.top;
    const sx = Math.max(.001, from.width / target.width);
    const sy = Math.max(.001, from.height / target.height);
    dialog.style.transformOrigin = '0 0';
    this.animation = dialog.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
      { transform: 'translate(0px, 0px) scale(1, 1)' },
    ], { duration: DURATION, easing: EASING, fill: 'both' });
  }

  private close(dialog: HTMLDialogElement) {
    if (!dialog.open || this.closing) return;
    this.closing = true;
    if (!this.animation || this.reduce) {
      this.finishClose(dialog);
      return;
    }
    this.animation.reverse();
    this.animation.onfinish = () => this.finishClose(dialog);
  }
}
