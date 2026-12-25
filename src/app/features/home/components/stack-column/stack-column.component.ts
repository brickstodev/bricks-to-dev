import { Component, input, InputSignal } from '@angular/core';
import { STACK_ICON_PATHS } from '../../constants/stack.constants';
import { StackBrick } from '../../interfaces/stack-column.interface';
import { StackIcon } from '../../types/stack-icon.types';

@Component({
  selector: 'app-stack-column',
  styleUrl: './stack-column.component.scss',
  templateUrl: './stack-column.component.html',
})
export class StackColumnComponent {
  readonly name: InputSignal<string> = input.required<string>();
  readonly bricks: InputSignal<readonly StackBrick[]> = input.required<readonly StackBrick[]>();
  protected readonly STACK_ICON_PATHS: Readonly<Record<StackIcon, string>> = STACK_ICON_PATHS;
}
