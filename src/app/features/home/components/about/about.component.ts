import { Component } from '@angular/core';
import { AboutSection } from '../../interfaces/about.interface';
import { ABOUT } from '../../constants/about.constants';
import { getAboutSection } from '../../utils/about.utils';
import { NowCardComponent } from '../now-card/now-card.component';

@Component({
  imports: [NowCardComponent],
  selector: 'app-about',
  styleUrl: './about.component.scss',
  templateUrl: './about.component.html',
})
export class AboutComponent {
  protected readonly section: AboutSection = getAboutSection(ABOUT);
}
