import { Location, ViewportScroller } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, model, Signal, viewChild } from '@angular/core';
import { Event, isActive, Router, RouterLink, Scroll } from '@angular/router';
import { SuiThemeToggleComponent } from '@brickstodev/smooth-ui';

@Component({
  imports: [RouterLink, SuiThemeToggleComponent],
  selector: 'app-header',
  host: { '[attr.data-menu-open]': 'menuOpenAttr()', '(document:keydown.escape)': 'onEscape()' },
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  readonly menuOpen = model(false);

  protected readonly navLinks = [
    { label: 'Proyectos', path: '/proyectos' },
    { label: 'Blog', path: '/blog' },
    { label: 'Sobre mí', path: '/sobre-mi' },
    { label: 'Ahora', path: '/ahora' },
  ] as const;
  protected readonly menuButtonLabel: Signal<string> = computed(() => (this.menuOpen() ? 'Cerrar menú' : 'Abrir menú'));
  protected readonly menuOpenAttr: Signal<'' | null> = computed(() => (this.menuOpen() ? '' : null));

  private readonly _menuButton: Signal<ElementRef<HTMLButtonElement>> = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly _viewportScroller: ViewportScroller = inject(ViewportScroller);
  private readonly _location: Location = inject(Location);
  private readonly _router: Router = inject(Router);
  private _historyPushed = false;
  private _scrollBeforeMenu: [number, number] | null = null;
  private _scrollToRestore: [number, number] | null = null;
  private readonly _isHome: Signal<boolean> = isActive('/', this._router, { paths: 'exact', queryParams: 'exact', fragment: 'ignored', matrixParams: 'ignored' });

  constructor() {
    const destroyRef: DestroyRef = inject(DestroyRef);
    const popState = this._location.subscribe(() => {
      if (this.menuOpen()) this._scrollToRestore = this._scrollBeforeMenu;
      this._closeNow();
    });
    const scroll = this._router.events.subscribe((event: Event) => {
      const position: [number, number] | null = this._scrollToRestore;
      if (!(event instanceof Scroll) || !position) return;
      this._scrollToRestore = null;
      queueMicrotask(() => this._viewportScroller.scrollToPosition(position));
    });
    destroyRef.onDestroy(() => {
      popState.unsubscribe();
      scroll.unsubscribe();
    });

    afterNextRender(() => {
      try {
        const wide: MediaQueryList = matchMedia('(min-width: 1024px)');
        const onChange: (event: { matches: boolean }) => void = (event: { matches: boolean }) => {
          if (event.matches) this._closeMenu();
        };
        wide.addEventListener('change', onChange);
        destroyRef.onDestroy(() => wide.removeEventListener('change', onChange));
      } catch {
        return;
      }
    });
  }

  protected onLogoClick(): void {
    this.onNavigate('/');

    if (this._isHome()) {
      this._viewportScroller.scrollToPosition([0, 0]);
    }
  }

  protected toggleMenu(): void {
    if (this.menuOpen()) {
      this._closeMenu();
      return;
    }

    this._scrollBeforeMenu = this._viewportScroller.getScrollPosition();
    this.menuOpen.set(true);
    this._location.go(this._location.path(true), '', { menu: true });
    this._historyPushed = true;
  }

  protected onEscape(): void {
    if (this.menuOpen()) this._closeMenu();
  }

  protected onNavigate(url: string): void {
    this._scrollBeforeMenu = null;
    if (this._router.url === url) {
      this._closeMenu();
      return;
    }

    this._historyPushed = false;
    this.menuOpen.set(false);
  }

  private _closeMenu(): void {
    if (!this._historyPushed) {
      this._closeNow();
      return;
    }

    this._historyPushed = false;
    this._location.back();
  }

  private _closeNow(): void {
    if (!this.menuOpen()) return;

    this._historyPushed = false;
    this.menuOpen.set(false);
    this._menuButton().nativeElement.focus();
  }
}
