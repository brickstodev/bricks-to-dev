import { afterNextRender, Component, computed, ElementRef, input, InputSignal, Signal, signal, viewChild, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-screenshot',
  styleUrl: './screenshot.component.scss',
  templateUrl: './screenshot.component.html',
})
export class ScreenshotComponent {
  private readonly _image: Signal<ElementRef<HTMLImageElement> | undefined> = viewChild<ElementRef<HTMLImageElement>>('image');
  readonly src: InputSignal<string | undefined> = input<string>();
  readonly text: InputSignal<string> = input('');
  readonly width: InputSignal<number> = input.required<number>();
  readonly height: InputSignal<number> = input.required<number>();
  protected readonly failed: WritableSignal<boolean> = signal(false);
  protected readonly showImage: Signal<boolean> = computed(() => !!this.src() && !this.failed());

  constructor() {
    afterNextRender(() => this._checkImage());
  }

  /**
   * Marks the image as failed when it finished loading without content,
   * because an error fired before hydration never reaches the (error) listener.
   */
  private _checkImage(): void {
    const image: HTMLImageElement | undefined = this._image()?.nativeElement;
    if (image?.complete && image.naturalWidth === 0) this.failed.set(true);
  }
}
