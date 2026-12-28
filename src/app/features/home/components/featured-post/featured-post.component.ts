import { Component, input, InputSignal } from '@angular/core';
import { PostView } from '../../interfaces/post.interface';

@Component({
  selector: 'app-featured-post',
  styleUrl: './featured-post.component.scss',
  templateUrl: './featured-post.component.html',
})
export class FeaturedPostComponent {
  readonly post: InputSignal<PostView> = input.required<PostView>();
}
