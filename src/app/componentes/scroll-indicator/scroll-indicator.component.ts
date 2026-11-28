import { Component, DestroyRef, effect, inject, input, signal } from '@angular/core';

@Component({
  selector: 'app-scroll-indicator',
  templateUrl: './scroll-indicator.component.html',
  host: { class: 'pointer-events-none' },
})
export class ScrollIndicatorComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly container = input.required<HTMLElement>();
  readonly label = input<string>('Desliza hacia abajo');

  readonly canScrollDown = signal(false);
  readonly scrollProgress = signal(0);

  constructor() {
    effect((onCleanup) => {
      const el = this.container();
      if (!el) return;

      const update = () => {
        const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
        const maxScroll = el.scrollHeight - el.clientHeight;
        this.canScrollDown.set(remaining > 24);
        this.scrollProgress.set(
          maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100))) : 0
        );
      };

      const rafId = requestAnimationFrame(update);
      const timerId = window.setTimeout(update, 180);

      el.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });

      let resizeObserver: ResizeObserver | undefined;
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(update);
        resizeObserver.observe(el);
        if (el.firstElementChild) {
          resizeObserver.observe(el.firstElementChild);
        }
      }

      let mutationObserver: MutationObserver | undefined;
      if (typeof MutationObserver !== 'undefined') {
        mutationObserver = new MutationObserver(update);
        mutationObserver.observe(el, { childList: true, subtree: true });
      }

      onCleanup(() => {
        cancelAnimationFrame(rafId);
        clearTimeout(timerId);
        el.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
        resizeObserver?.disconnect();
        mutationObserver?.disconnect();
      });
    });

    this.destroyRef.onDestroy(() => {
      this.canScrollDown.set(false);
    });
  }

  scrollDown(): void {
    const el = this.container();
    if (!el) return;
    el.scrollBy({ top: Math.max(260, Math.round(el.clientHeight * 0.65)), behavior: 'smooth' });
  }
}
