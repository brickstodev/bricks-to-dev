import { afterNextRender, Component, computed, DOCUMENT, ElementRef, inject, Injector, Signal, signal, viewChild, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';
import { HeaderComponent } from './layout/header/header.component';

@Component({
  imports: [RouterOutlet, HeaderComponent],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {
  private readonly _main: Signal<ElementRef<HTMLElement>> = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly _document: Document = inject(DOCUMENT);
  private readonly _router: Router = inject(Router);
  private readonly _injector: Injector = inject(Injector);

  protected readonly menuOpen: WritableSignal<boolean> = signal(false);
  protected readonly contentInert: Signal<'' | null> = computed(() => (this.menuOpen() ? '' : null));

  constructor() {
    this._router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        skip(1),
        takeUntilDestroyed(),
      )
      .subscribe((event: NavigationEnd) => afterNextRender(() => this._focusContent(event.urlAfterRedirects), { injector: this._injector }));
  }

  private _focusContent(url: string): void {
    const fragment: string | null = this._router.parseUrl(url).fragment;
    const target: HTMLElement = (fragment && this._document.getElementById(fragment)) || this._main().nativeElement;
    target.focus({ preventScroll: true });
  }
}
