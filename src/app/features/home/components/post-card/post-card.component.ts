import { Component, input, InputSignal } from '@angular/core';
import { PostView } from '../../interfaces/post.interface';

@Component({
  selector: 'app-post-card',
  styleUrl: './post-card.component.scss',
  templateUrl: './post-card.component.html',
})
export class PostCardComponent {
  readonly post: InputSignal<PostView> = input.required<PostView>();
}
