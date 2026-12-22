import { Component, output, OutputEmitterRef } from '@angular/core';
import { SocialLink } from '../../interfaces/social-link.interface';
import { SOCIAL_LINKS } from '../../constants/social-links.constants';

@Component({
  selector: 'app-social-links',
  styleUrl: './social-links.component.scss',
  templateUrl: './social-links.component.html',
})
export class SocialLinksComponent {
  protected readonly SOCIAL_LINKS: readonly SocialLink[] = SOCIAL_LINKS;
  readonly linkClick: OutputEmitterRef<MouseEvent> = output<MouseEvent>();
}
