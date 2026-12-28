import { Component, input, InputSignal, output, OutputEmitterRef } from '@angular/core';
import { BlogFilterOption } from '../../interfaces/post.interface';
import { BlogFilter } from '../../types/post-category.types';

@Component({
  selector: 'app-post-filters',
  styleUrl: './post-filters.component.scss',
  templateUrl: './post-filters.component.html',
})
export class PostFiltersComponent {
  readonly options: InputSignal<readonly BlogFilterOption[]> = input.required<readonly BlogFilterOption[]>();
  readonly filterChange: OutputEmitterRef<BlogFilter> = output<BlogFilter>();
}
