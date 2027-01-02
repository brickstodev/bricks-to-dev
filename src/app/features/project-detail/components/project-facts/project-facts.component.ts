import { Component, input, InputSignal } from '@angular/core';
import { ProjectFact } from '../../../../core/interfaces/project.interface';

@Component({
  selector: 'app-project-facts',
  styleUrl: './project-facts.component.scss',
  templateUrl: './project-facts.component.html',
})
export class ProjectFactsComponent {
  readonly facts: InputSignal<readonly ProjectFact[]> = input.required<readonly ProjectFact[]>();
}
