import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { LAWS_CATALOG } from '../../services/gas-laws.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  imports: [RouterLink, RouterLinkActive],
  host: { class: 'block w-full shrink-0 z-50' },
})
export class MenuComponent {
  private readonly router = inject(Router);

  readonly idealLaws = LAWS_CATALOG.filter((law) => law.id !== 'van');
  readonly realLaws = LAWS_CATALOG.filter((law) => law.id === 'van');

  menuVisible = false;
  readonly currentUrl = signal(this.router.url);

  readonly currentTitle = computed(() => {
    const url = this.currentUrl();
    const match = LAWS_CATALOG.find((law) => url.startsWith(law.route));
    if (match) {
      return match.shortTitle;
    }
    return 'Leyes de los Gases';
  });

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.currentUrl.set(e.urlAfterRedirects);
      });
  }

  toggleMenu(): void {
    this.menuVisible = !this.menuVisible;
  }

  closeMenu(): void {
    this.menuVisible = false;
  }
}
