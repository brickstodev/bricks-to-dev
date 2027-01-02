import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectPagerLink } from '../../interfaces/project-detail.interface';

@Component({
  imports: [RouterLink],
  selector: 'app-project-pager',
  styleUrl: './project-pager.component.scss',
  templateUrl: './project-pager.component.html',
})
export class ProjectPagerComponent {
  readonly previous: InputSignal<ProjectPagerLink | null> = input<ProjectPagerLink | null>(null);
  readonly next: InputSignal<ProjectPagerLink | null> = input<ProjectPagerLink | null>(null);
  readonly previousLabel: InputSignal<string> = input.required<string>();
  readonly nextLabel: InputSignal<string> = input.required<string>();

  protected readonly hasLinks: Signal<boolean> = computed(() => this.previous() !== null || this.next() !== null);
  protected readonly previousName: Signal<string> = computed(() => `${this.previousLabel()}: ${this.previous()?.name ?? ''}`);
  protected readonly nextName: Signal<string> = computed(() => `${this.nextLabel()}: ${this.next()?.name ?? ''}`);
}
