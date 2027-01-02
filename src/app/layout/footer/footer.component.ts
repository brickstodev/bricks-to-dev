import { Component, computed, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SocialLinksComponent } from '../../core/components/social-links/social-links.component';
import { CV_URL } from '../../core/constants/cv.constants';
import { NAV_LINKS } from '../../core/constants/nav-links.constants';
import { SOCIAL_LINKS } from '../../core/constants/social-links.constants';
import { NavLink } from '../../core/interfaces/nav-link.interface';
import { SocialLink } from '../../core/interfaces/social-link.interface';
import { FOOTER } from './constants/footer.constants';
import { Footer, FooterMoreLink } from './interfaces/footer.interface';

@Component({
  imports: [RouterLink, SocialLinksComponent],
  selector: 'app-footer',
  styleUrl: './footer.component.scss',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  protected readonly FOOTER: Footer = FOOTER;
  protected readonly SOCIAL_LINKS: readonly SocialLink[] = SOCIAL_LINKS;
  protected readonly CV_URL: string = CV_URL;
  protected readonly webLinks: readonly NavLink[] = NAV_LINKS.filter((link: NavLink) => link.inFooter);
  protected readonly moreLinks: Signal<readonly FooterMoreLink[]> = computed(() =>
    (
      [
        { kind: 'contact', label: this.FOOTER.contactLabel, url: this.FOOTER.contactFragment.trim() },
        { kind: 'rss', label: this.FOOTER.rssLabel, url: this.FOOTER.rssUrl.trim() },
        { kind: 'cv', label: this.FOOTER.cvLabel, url: this.CV_URL.trim() },
      ] satisfies FooterMoreLink[]
    ).filter((link: FooterMoreLink) => link.url !== ''),
  );
}
