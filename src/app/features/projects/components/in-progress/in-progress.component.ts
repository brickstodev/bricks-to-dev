import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { ProjectsPageTexts } from '../../interfaces/projects-page.interface';

@Component({
  selector: 'app-in-progress',
  styleUrl: './in-progress.component.scss',
  templateUrl: './in-progress.component.html',
})
export class InProgressComponent {
  readonly texts: InputSignal<ProjectsPageTexts['inProgress']> = input.required<ProjectsPageTexts['inProgress']>();

  protected readonly text: Signal<string> = computed(() => this.texts().text.trim());
  protected readonly url: Signal<string> = computed(() => this.texts().url.trim());
}
