import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { StatsComponent } from './components/stats/stats.component';

@Component({
  imports: [HeroComponent, StatsComponent],
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
