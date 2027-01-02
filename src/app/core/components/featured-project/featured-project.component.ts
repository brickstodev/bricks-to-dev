import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScreenshotComponent } from '../screenshot/screenshot.component';
import { PROJECT_PAGE_LINK_LABEL } from '../../constants/projects.constants';
import { getProjectPath } from '../../utils/project-data.utils';
import { Project, ProjectFact } from '../../interfaces/project.interface';

@Component({
  selector: 'app-featured-project',
  imports: [RouterLink, ScreenshotComponent],
  styleUrl: './featured-project.component.scss',
  templateUrl: './featured-project.component.html',
})
export class FeaturedProjectComponent {
  protected readonly PROJECT_PAGE_LINK_LABEL: string = PROJECT_PAGE_LINK_LABEL;

  readonly project: InputSignal<Project> = input.required<Project>();

  readonly headingLevel: InputSignal<2 | 3> = input<2 | 3>(3);

  protected readonly path: Signal<string | null> = computed(() => getProjectPath(this.project()));

  readonly facts: InputSignal<readonly ProjectFact[]> = input<readonly ProjectFact[]>([]);
}
