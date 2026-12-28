/**
 * Id of a blog post category; the list, its order and its texts live in POST_CATEGORIES.
 */
export type PostCategoryId = 'news' | 'tutorials' | 'building-in-public' | 'notes';

/**
 * Active filter of the blog section: a category or every post.
 */
export type BlogFilter = PostCategoryId | 'all';
