import { Component, computed, DestroyRef, inject, Signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, ParamMap, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ScreenshotComponent } from '../../core/components/screenshot/screenshot.component';
import { ProjectContactComponent } from '../../core/components/project-contact/project-contact.component';
import { ProjectFactsComponent } from './components/project-facts/project-facts.component';
import { ProjectPagerComponent } from './components/project-pager/project-pager.component';
import { PROJECTS } from '../../core/constants/projects.constants';
import { Project } from '../../core/interfaces/project.interface';
import { PROJECT_DETAIL } from './constants/project-detail.constants';
import { SITE_TITLE } from '../../core/constants/site.constants';
import { ProjectDetailTexts, ProjectDetailView, ProjectLink } from './interfaces/project-detail.interface';
import { getProjectDetail } from './utils/project-detail.utils';

@Component({
  imports: [ProjectContactComponent, ProjectFactsComponent, ProjectPagerComponent, RouterLink, ScreenshotComponent],
  selector: 'app-project-detail',
  styleUrl: './project-detail.component.scss',
  templateUrl: './project-detail.component.html',
})
export class ProjectDetailComponent {
  private readonly route: ActivatedRoute = inject(ActivatedRoute);
  private readonly title: Title = inject(Title);
  private readonly meta: Meta = inject(Meta);

  protected readonly PROJECT_DETAIL: ProjectDetailTexts = PROJECT_DETAIL;
  protected readonly PROJECTS: readonly Project[] = PROJECTS;
  protected readonly slug: Signal<string> = toSignal(this.route.paramMap.pipe(map((params: ParamMap) => params.get('slug') ?? '')), { requireSync: true });
  protected readonly view: Signal<ProjectDetailView | null> = computed(() => getProjectDetail(this.PROJECTS, this.slug(), this.PROJECT_DETAIL));

  protected readonly tags: Signal<string[]> = computed(() => (this.view()?.project.tags ?? []).map((tag: string) => tag.trim()).filter((tag: string) => tag !== ''));

  protected readonly buttons: Signal<ProjectLink[]> = computed(() => (this.view()?.links ?? []).filter((link: ProjectLink) => link.kind !== 'store'));
  protected readonly stores: Signal<ProjectLink[]> = computed(() => (this.view()?.links ?? []).filter((link: ProjectLink) => link.kind === 'store'));

  /**
   * Sets the title and description of each project the route shows, as the component is reused between projects,
   * and restores the site title without description when the page is left.
   */
  constructor() {
    const destroyRef: DestroyRef = inject(DestroyRef);

    this.route.paramMap.pipe(takeUntilDestroyed(destroyRef)).subscribe((params: ParamMap) => this.setHead(getProjectDetail(this.PROJECTS, params.get('slug') ?? '', this.PROJECT_DETAIL)));
    destroyRef.onDestroy(() => this.setHead(null));
  }

  /**
   * Writes the project's name in the title and its subtitle as the description, or the site title without
   * description when there is no project or no subtitle.
   *
   * @param view The resolved project page, or `null`.
   */
  private setHead(view: ProjectDetailView | null): void {
    this.title.setTitle(view === null ? SITE_TITLE : `${view.project.name} · ${SITE_TITLE}`);

    if (view?.subtitle) {
      this.meta.updateTag({ name: 'description', content: view.subtitle });
    } else {
      this.meta.removeTag("name='description'");
    }
  }
}
