import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectsPageTexts } from '../../interfaces/projects-page.interface';

@Component({
  imports: [RouterLink],
  selector: 'app-project-contact',
  styleUrl: './project-contact.component.scss',
  templateUrl: './project-contact.component.html',
})
export class ProjectContactComponent {
  readonly texts: InputSignal<ProjectsPageTexts['contact']> = input.required<ProjectsPageTexts['contact']>();
}
