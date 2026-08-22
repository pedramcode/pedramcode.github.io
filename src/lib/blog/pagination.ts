import { POSTS_PER_PAGE } from './constants';

export function getBlogPageHref(page: number): string {
	return page === 1 ? '/blog' : `/blog/page/${page}`;
}

export function getPaginationItems(
	currentPage: number,
	totalPages: number
): Array<number | 'ellipsis'> {
	if (totalPages <= 1) return [];
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, index) => index + 1);
	}

	const pages = new Set<number>([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);
	const sorted = [...pages].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);

	const items: Array<number | 'ellipsis'> = [];

	for (let index = 0; index < sorted.length; index++) {
		const page = sorted[index];
		const previous = sorted[index - 1];

		if (index > 0 && page - previous > 1) {
			items.push('ellipsis');
		}

		items.push(page);
	}

	return items;
}

export function getPostsRange(currentPage: number, totalPosts: number) {
	if (totalPosts === 0) {
		return { start: 0, end: 0 };
	}

	const start = (currentPage - 1) * POSTS_PER_PAGE + 1;
	const end = Math.min(currentPage * POSTS_PER_PAGE, totalPosts);

	return { start, end };
}
