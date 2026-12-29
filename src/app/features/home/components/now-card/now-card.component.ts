import { Component, input, InputSignal } from '@angular/core';
import { NowCardView } from '../../interfaces/about.interface';

@Component({
  selector: 'app-now-card',
  styleUrl: './now-card.component.scss',
  templateUrl: './now-card.component.html',
})
export class NowCardComponent {
  readonly card: InputSignal<NowCardView> = input.required<NowCardView>();
}
