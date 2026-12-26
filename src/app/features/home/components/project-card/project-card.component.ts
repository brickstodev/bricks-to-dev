import { Component, input, InputSignal } from '@angular/core';
import { ScreenshotComponent } from '../../../../core/components/screenshot/screenshot.component';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-project-card',
  imports: [ScreenshotComponent],
  styleUrl: './project-card.component.scss',
  templateUrl: './project-card.component.html',
})
export class ProjectCardComponent {
  readonly project: InputSignal<Project> = input.required<Project>();
}
