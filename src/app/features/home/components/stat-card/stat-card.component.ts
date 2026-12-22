import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  styleUrl: './stat-card.component.scss',
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  readonly value: InputSignal<string> = input.required<string>();
  readonly label: InputSignal<string> = input.required<string>();
  readonly screenReaderText: InputSignal<string> = input.required<string>();
}
