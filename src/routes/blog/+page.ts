import { getAllTags, getPaginatedPosts, getPostSummaries } from '$lib/blog/posts';

export const prerender = true;

export function load() {
	const paginated = getPaginatedPosts(1);
	const allPosts = getPostSummaries();

	return {
		...paginated,
		allPosts,
		allTags: getAllTags(),
		recentPosts: allPosts.slice(0, 5)
	};
}
