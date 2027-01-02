import { Component, input, InputSignal } from '@angular/core';
import { ScreenshotComponent } from '../screenshot/screenshot.component';
import { Project, ProjectFact } from '../../interfaces/project.interface';

@Component({
  selector: 'app-featured-project',
  imports: [ScreenshotComponent],
  styleUrl: './featured-project.component.scss',
  templateUrl: './featured-project.component.html',
})
export class FeaturedProjectComponent {
  readonly project: InputSignal<Project> = input.required<Project>();

  readonly headingLevel: InputSignal<2 | 3> = input<2 | 3>(3);

  readonly facts: InputSignal<readonly ProjectFact[]> = input<readonly ProjectFact[]>([]);
}
