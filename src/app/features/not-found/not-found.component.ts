import { Component, inject, RESPONSE_INIT } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  styleUrl: './not-found.component.scss',
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {
  /**
   * Sets the 404 status of the response when rendering on the server, where the response init exists; in the
   * browser it is missing or `null` and nothing is set.
   */
  constructor() {
    const init: ResponseInit | null = inject(RESPONSE_INIT, { optional: true });

    if (init !== null) {
      init.status = 404;
    }
  }
}
