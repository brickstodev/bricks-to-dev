import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { FilterOption } from '../../interfaces/filter-option.interface';

@Component({
  selector: 'app-filter-pills',
  styleUrl: './filter-pills.component.scss',
  templateUrl: './filter-pills.component.html',
})
export class FilterPillsComponent<T extends string> {
  readonly label: InputSignal<string> = input.required<string>();
  readonly options: InputSignal<readonly FilterOption<T>[]> = input.required<readonly FilterOption<T>[]>();
  readonly filterChange: OutputEmitterRef<T> = output<T>();
}
