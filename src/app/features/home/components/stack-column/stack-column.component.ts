import { Component, input, InputSignal } from '@angular/core';
import { StackBrick } from '../../interfaces/stack-column.interface';

@Component({
  selector: 'app-stack-column',
  styleUrl: './stack-column.component.scss',
  templateUrl: './stack-column.component.html',
})
export class StackColumnComponent {
  readonly name: InputSignal<string> = input.required<string>();
  readonly bricks: InputSignal<readonly StackBrick[]> = input.required<readonly StackBrick[]>();
}
