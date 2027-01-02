import { Component, computed, DestroyRef, inject, Signal, signal, WritableSignal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { FeaturedProjectComponent } from '../../core/components/featured-project/featured-project.component';
import { FilterPillsComponent } from '../../core/components/filter-pills/filter-pills.component';
import { ProjectCardComponent } from '../../core/components/project-card/project-card.component';
import { PROJECT_CATEGORIES, PROJECTS } from '../../core/constants/projects.constants';
import { Project, ProjectCategory } from '../../core/interfaces/project.interface';
import { InProgressComponent } from './components/in-progress/in-progress.component';
import { ProjectContactComponent } from '../../core/components/project-contact/project-contact.component';
import { SITE_TITLE } from '../../core/constants/site.constants';
import { PROJECTS_PAGE } from './constants/projects-page.constants';
import { ProjectsPageTexts, ProjectsPageView } from './interfaces/projects-page.interface';
import { ProjectsFilter } from './types/projects-filter.types';
import { getProjectsPage } from './utils/projects-page.utils';

@Component({
  imports: [FeaturedProjectComponent, FilterPillsComponent, InProgressComponent, ProjectCardComponent, ProjectContactComponent],
  selector: 'app-projects-page',
  styleUrl: './projects-page.component.scss',
  templateUrl: './projects-page.component.html',
})
export class ProjectsPageComponent {
  protected readonly PROJECTS_PAGE: ProjectsPageTexts = PROJECTS_PAGE;
  protected readonly PROJECTS: readonly Project[] = PROJECTS;
  protected readonly PROJECT_CATEGORIES: readonly ProjectCategory[] = PROJECT_CATEGORIES;
  protected readonly filter: WritableSignal<ProjectsFilter> = signal<ProjectsFilter>('all');
  protected readonly view: Signal<ProjectsPageView | null> = computed(() => getProjectsPage(this.PROJECTS, this.PROJECT_CATEGORIES, this.PROJECTS_PAGE, this.filter()));

  private readonly title: Title = inject(Title);
  private readonly meta: Meta = inject(Meta);

  /**
   * Sets the page title and description, and restores the site title without description when the page is left.
   */
  constructor() {
    this.title.setTitle(`Proyectos · ${SITE_TITLE}`);
    this.meta.updateTag({ name: 'description', content: PROJECTS_PAGE.intro });
    inject(DestroyRef).onDestroy(() => {
      this.title.setTitle(SITE_TITLE);
      this.meta.removeTag("name='description'");
    });
  }
}
