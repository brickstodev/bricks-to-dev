import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectsSection } from '../../interfaces/project.interface';
import { PROJECTS } from '../../../../core/constants/projects.constants';
import { ALL_PROJECTS_URL } from '../../constants/projects.constants';
import { getProjectsSection } from '../../utils/projects.utils';
import { FeaturedProjectComponent } from '../../../../core/components/featured-project/featured-project.component';
import { ProjectCardComponent } from '../../../../core/components/project-card/project-card.component';

@Component({
  imports: [FeaturedProjectComponent, ProjectCardComponent, RouterLink],
  selector: 'app-projects',
  styleUrl: './projects.component.scss',
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  protected readonly section: ProjectsSection | null = getProjectsSection(PROJECTS, ALL_PROJECTS_URL);
}
