import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { StackComponent } from './components/stack/stack.component';
import { StatsComponent } from './components/stats/stats.component';

@Component({
  imports: [HeroComponent, StatsComponent, StackComponent, ProjectsComponent],
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
