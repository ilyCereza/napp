import { Component, DestroyRef, OnInit, inject, output, signal } from '@angular/core';

@Component({
  selector: 'app-splash-screen',
  templateUrl: './splash-screen.component.html',
  styleUrls: ['./splash-screen.component.scss'],
  host: { class: 'block' },
})
export class SplashScreenComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly finished = output<void>();

  readonly fadingOut = signal(false);
  readonly hidden = signal(false);

  ngOnInit(): void {
    const fadeTimer = window.setTimeout(() => {
      this.fadingOut.set(true);
    }, 3000);

    const hideTimer = window.setTimeout(() => {
      this.hidden.set(true);
      this.finished.emit();
    }, 3500);

    this.destroyRef.onDestroy(() => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    });
  }
}
