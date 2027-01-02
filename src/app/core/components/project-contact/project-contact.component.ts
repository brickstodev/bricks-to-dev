import { Component, computed, input, InputSignal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectContactTexts } from '../../interfaces/project-contact.interface';

@Component({
  imports: [RouterLink],
  selector: 'app-project-contact',
  styleUrl: './project-contact.component.scss',
  templateUrl: './project-contact.component.html',
})
export class ProjectContactComponent {
  readonly texts: InputSignal<ProjectContactTexts> = input.required<ProjectContactTexts>();

  protected readonly prompt: Signal<string> = computed(() => this.texts().prompt?.trim() ?? '');
}
