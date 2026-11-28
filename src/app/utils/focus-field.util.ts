export function focusFieldById(inputId: string, scrollContainer?: HTMLElement | null): void {
  if (typeof document === 'undefined') return;

  const el = document.getElementById(inputId) as HTMLInputElement | null;
  if (!el) return;

  // Enfoque sincrónico dentro del gesto de clic para compatibilidad con teclados móviles
  el.focus({ preventScroll: true });
  el.select?.();

  if (scrollContainer && typeof scrollContainer.scrollTo === 'function') {
    const containerRect = scrollContainer.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const targetTop =
      scrollContainer.scrollTop +
      (elRect.top - containerRect.top) -
      containerRect.height / 2 +
      elRect.height / 2;
    scrollContainer.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  } else if (typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}
