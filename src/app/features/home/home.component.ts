import { Component } from '@angular/core';
import { BlogComponent } from './components/blog/blog.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { StackComponent } from './components/stack/stack.component';
import { StatsComponent } from './components/stats/stats.component';

@Component({
  imports: [HeroComponent, StatsComponent, StackComponent, ProjectsComponent, BlogComponent],
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
