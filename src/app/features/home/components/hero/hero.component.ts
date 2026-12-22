import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SocialLinksComponent } from '../../../../core/components/social-links/social-links.component';

@Component({
  imports: [RouterLink, SocialLinksComponent],
  selector: 'app-hero',
  styleUrl: './hero.component.scss',
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  protected readonly TERMINAL_WORKS: readonly string[] = ['bricks-to-dev/', 'smooth-ui/', 'pellizco/'];
}
