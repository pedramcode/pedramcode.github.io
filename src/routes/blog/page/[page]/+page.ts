import { error, redirect } from '@sveltejs/kit';
import { getAllTags, getBlogPageEntries, getPaginatedPosts, getPostSummaries, getTotalPages } from '$lib/blog/posts';

const pageEntries = getBlogPageEntries();

export const prerender = pageEntries.length > 0;

export function entries() {
	return pageEntries;
}

export function load({ params }) {
	const page = Number(params.page);

	if (!Number.isInteger(page) || page < 1) {
		error(404, 'Page not found');
	}

	if (page === 1) {
		redirect(301, '/blog');
	}

	const totalPages = getTotalPages();

	if (page > totalPages) {
		error(404, 'Page not found');
	}

	const allPosts = getPostSummaries();
	const paginated = getPaginatedPosts(page);

	return {
		...paginated,
		allPosts,
		allTags: getAllTags(),
		recentPosts: allPosts.slice(0, 5)
	};
}
