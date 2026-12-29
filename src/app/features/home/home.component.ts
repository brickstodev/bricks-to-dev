import { Component } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { BlogComponent } from './components/blog/blog.component';
import { ContactComponent } from './components/contact/contact.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { StackComponent } from './components/stack/stack.component';
import { StatsComponent } from './components/stats/stats.component';

@Component({
  imports: [HeroComponent, StatsComponent, StackComponent, ProjectsComponent, BlogComponent, AboutComponent, ContactComponent],
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
