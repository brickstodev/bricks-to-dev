import { Component } from '@angular/core';
import { ProjectsSection } from '../../interfaces/project.interface';
import { ALL_PROJECTS_URL, PROJECTS } from '../../constants/projects.constants';
import { getProjectsSection } from '../../utils/projects.utils';
import { FeaturedProjectComponent } from '../featured-project/featured-project.component';
import { ProjectCardComponent } from '../project-card/project-card.component';

@Component({
  imports: [FeaturedProjectComponent, ProjectCardComponent],
  selector: 'app-projects',
  styleUrl: './projects.component.scss',
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  protected readonly section: ProjectsSection | null = getProjectsSection(PROJECTS, ALL_PROJECTS_URL);
}
