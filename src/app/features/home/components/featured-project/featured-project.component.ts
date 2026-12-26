import { Component, input, InputSignal } from '@angular/core';
import { ScreenshotComponent } from '../../../../core/components/screenshot/screenshot.component';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-featured-project',
  imports: [ScreenshotComponent],
  styleUrl: './featured-project.component.scss',
  templateUrl: './featured-project.component.html',
})
export class FeaturedProjectComponent {
  readonly project: InputSignal<Project> = input.required<Project>();
}
