import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScreenshotComponent } from '../screenshot/screenshot.component';
import { getProjectPath } from '../../utils/project-data.utils';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, ScreenshotComponent],
  styleUrl: './project-card.component.scss',
  templateUrl: './project-card.component.html',
})
export class ProjectCardComponent {
  readonly project: InputSignal<Project> = input.required<Project>();

  readonly headingLevel: InputSignal<2 | 3> = input<2 | 3>(3);

  protected readonly path: Signal<string | null> = computed(() => getProjectPath(this.project()));
}
