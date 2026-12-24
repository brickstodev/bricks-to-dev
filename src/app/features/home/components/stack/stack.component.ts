import { Component } from '@angular/core';
import { StackColumn } from '../../interfaces/stack-column.interface';
import { STACK_COLUMNS } from '../../constants/stack.constants';
import { getVisibleStackColumns } from '../../utils/stack.utils';
import { StackColumnComponent } from '../stack-column/stack-column.component';

@Component({
  imports: [StackColumnComponent],
  selector: 'app-stack',
  styleUrl: './stack.component.scss',
  templateUrl: './stack.component.html',
})
export class StackComponent {
  protected readonly columns: readonly StackColumn[] = getVisibleStackColumns(STACK_COLUMNS);
}
