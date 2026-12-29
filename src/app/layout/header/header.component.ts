import { Location, ViewportScroller } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, model, ModelSignal, Signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Event, isActive, Router, RouterLink, Scroll } from '@angular/router';
import { SuiThemeToggleComponent } from '@brickstodev/smooth-ui';
import { filter, SubscriptionLike } from 'rxjs';
import { SocialLinksComponent } from '../../core/components/social-links/social-links.component';
import { isPlainClick } from './utils/link-click.utils';

@Component({
  imports: [RouterLink, SocialLinksComponent, SuiThemeToggleComponent],
  selector: 'app-header',
  host: { '[attr.data-menu-open]': 'menuOpenAttr()', '(document:keydown.escape)': 'onEscape()' },
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly _menuButton: Signal<ElementRef<HTMLButtonElement>> = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  private readonly _viewportScroller: ViewportScroller = inject(ViewportScroller);
  private readonly _location: Location = inject(Location);
  private readonly _router: Router = inject(Router);
  private readonly _destroyRef: DestroyRef = inject(DestroyRef);
  private readonly _host: ElementRef<HTMLElement> = inject<ElementRef<HTMLElement>>(ElementRef);
  private _historyPushed = false;
  private _scrollBeforeMenu: [number, number] | null = null;
  private _scrollToRestore: [number, number] | null = null;
  private readonly _isHome: Signal<boolean> = isActive('/', this._router, { paths: 'exact', queryParams: 'exact', fragment: 'ignored', matrixParams: 'ignored' });
  protected readonly NAV_LINKS: readonly { label: string; path: string }[] = [
    { label: 'Proyectos', path: '/projects' },
    { label: 'Blog', path: '/blog' },
    { label: 'Sobre mí', path: '/about-me' },
    { label: 'Ahora', path: '/in-progress' },
  ];
  readonly menuOpen: ModelSignal<boolean> = model<boolean>(false);
  protected readonly menuButtonLabel: Signal<string> = computed(() => (this.menuOpen() ? 'Cerrar menú' : 'Abrir menú'));
  protected readonly menuOpenAttr: Signal<'' | null> = computed(() => (this.menuOpen() ? '' : null));

  constructor() {
    /**
     * Closes the menu when the user goes back in history and keeps the scroll position to restore.
     * Location.subscribe is not an Observable, so it is unsubscribed manually on destroy.
     */
    const popState: SubscriptionLike = this._location.subscribe(() => {
      if (this.menuOpen()) this._scrollToRestore = this._scrollBeforeMenu;
      this._closeNow();
    });

    this._destroyRef.onDestroy(() => popState.unsubscribe());

    /**
     * After the router's own scroll on a Scroll event, restores the position saved before opening the menu.
     */
    this._router.events
      .pipe(
        filter((event: Event): event is Scroll => event instanceof Scroll),
        takeUntilDestroyed(this._destroyRef),
      )
      .subscribe(() => {
        const position: [number, number] | null = this._scrollToRestore;
        if (!position) return;
        this._scrollToRestore = null;
        queueMicrotask(() => this._viewportScroller.scrollToPosition(position));
      });

    /**
     * Browser only: offsets the router anchor scroll by the current header height, read on every scroll,
     * and closes the menu when the viewport reaches the desktop breakpoint (1024 px).
     */
    afterNextRender(() => {
      this._viewportScroller.setOffset((): [number, number] => [0, this._host.nativeElement.offsetHeight]);

      try {
        const wide: MediaQueryList = matchMedia('(min-width: 1024px)');
        const onChange: (event: { matches: boolean }) => void = (event: { matches: boolean }) => {
          if (event.matches) this._closeMenu();
        };

        wide.addEventListener('change', onChange);

        this._destroyRef.onDestroy(() => wide.removeEventListener('change', onChange));
      } catch {
        return;
      }
    });
  }

  /**
   * Closes the menu. If it added a history entry, goes back to remove it,
   * and the popstate listener finishes closing it.
   */
  private _closeMenu(): void {
    if (!this._historyPushed) {
      this._closeNow();
      return;
    }

    this._historyPushed = false;
    this._location.back();
  }

  /**
   * Closes the menu right away and returns focus to the menu button.
   * Does nothing if the menu is already closed.
   */
  private _closeNow(): void {
    if (!this.menuOpen()) return;

    this._historyPushed = false;
    this.menuOpen.set(false);
    this._menuButton().nativeElement.focus();
  }

  /**
   * Closes the menu like any navigation and, when already on the home page,
   * scrolls to the top because the router does not navigate.
   */
  protected onLogoClick(): void {
    this.onNavigate('/');

    if (this._isHome()) {
      this._viewportScroller.scrollToPosition([0, 0]);
    }
  }

  /**
   * Opens or closes the menu. On open, saves the scroll position and adds a
   * history entry with the same URL so the back button closes the menu.
   */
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

  /**
   * Closes the menu with the Escape key.
   */
  protected onEscape(): void {
    if (this.menuOpen()) this._closeMenu();
  }

  /**
   * Closes the menu on a plain click of a social link, which opens in a new tab,
   * keeping the scroll position because the page does not change.
   * @param event The click event of the social link.
   */
  protected onSocialLinkClick(event: MouseEvent): void {
    if (this.menuOpen() && isPlainClick(event)) this._closeMenu();
  }

  /**
   * Handles a link chosen while the menu is open. Linking to the current page
   * just closes the menu; otherwise the navigation replaces the menu history
   * entry (replaceUrl), so it is not undone.
   * @param url URL of the chosen link, compared with the current one.
   */
  protected onNavigate(url: string): void {
    this._scrollBeforeMenu = null;

    if (this._router.url === url) {
      this._closeMenu();
      return;
    }

    this._historyPushed = false;
    this.menuOpen.set(false);
  }
}
