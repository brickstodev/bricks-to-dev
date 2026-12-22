import { Component } from '@angular/core';
import { Stat } from '../../interfaces/stat.interface';
import { STATS } from '../../constants/stats.constants';
import { StatCardComponent } from '../stat-card/stat-card.component';

@Component({
  imports: [StatCardComponent],
  selector: 'app-stats',
  styleUrl: './stats.component.scss',
  templateUrl: './stats.component.html',
})
export class StatsComponent {
  protected readonly STATS: readonly Stat[] = STATS;
}
