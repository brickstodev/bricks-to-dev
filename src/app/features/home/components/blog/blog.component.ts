import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';
import { ALL_POSTS_URL, POST_CATEGORIES, POSTS } from '../../constants/blog.constants';
import { BlogSection, Post, PostCategory } from '../../interfaces/post.interface';
import { BlogFilter } from '../../types/post-category.types';
import { getBlogSection } from '../../utils/blog.utils';
import { FeaturedPostComponent } from '../featured-post/featured-post.component';
import { PostCardComponent } from '../post-card/post-card.component';
import { FilterPillsComponent } from '../../../../core/components/filter-pills/filter-pills.component';

@Component({
  imports: [FeaturedPostComponent, PostCardComponent, FilterPillsComponent],
  selector: 'app-blog',
  styleUrl: './blog.component.scss',
  templateUrl: './blog.component.html',
})
export class BlogComponent {
  protected readonly POSTS: readonly Post[] = POSTS;
  protected readonly POST_CATEGORIES: readonly PostCategory[] = POST_CATEGORIES;
  protected readonly ALL_POSTS_URL: string = ALL_POSTS_URL;
  protected readonly filter: WritableSignal<BlogFilter> = signal<BlogFilter>('all');
  protected readonly section: Signal<BlogSection | null> = computed(() => getBlogSection(this.POSTS, this.POST_CATEGORIES, this.ALL_POSTS_URL, this.filter()));
}
