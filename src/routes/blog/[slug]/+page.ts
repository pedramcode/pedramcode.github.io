import { error } from '@sveltejs/kit';
import {
	getAdjacentPosts,
	getPostBySlug,
	getPostEntries,
	getRelatedPosts
} from '$lib/blog/posts';

export const prerender = true;

export function entries() {
	return getPostEntries();
}

export function load({ params }) {
	const post = getPostBySlug(params.slug);

	if (!post) {
		error(404, 'Post not found');
	}

	return {
		slug: post.slug,
		previous: getAdjacentPosts(post.slug).previous,
		next: getAdjacentPosts(post.slug).next,
		related: getRelatedPosts(post.slug)
	};
}
