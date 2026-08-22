import type { Post, PostModule, PaginatedPosts, PostSummary } from './types';
import { DEFAULT_AUTHOR, POSTS_PER_PAGE } from './constants';
import { calculateReadingTime, extractHeadings } from './utils';

const FILENAME_PATTERN = /\/(\d{4}-\d{2}-\d{2})-(.+)\.md$/;

const postModules = import.meta.glob<PostModule>('../../content/posts/*.md', { eager: true });
const rawModules = import.meta.glob<string>('../../content/posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

function parsePost(path: string, mod: PostModule): Post | null {
	const match = path.match(FILENAME_PATTERN);
	if (!match) return null;

	const [, fileDate, slug] = match;
	const meta = mod.metadata;

	if (meta.draft) return null;

	const raw = rawModules[path] ?? '';

	return {
		slug,
		date: meta.date || fileDate,
		title: meta.title,
		excerpt: meta.excerpt,
		coverImage: meta.coverImage,
		tags: meta.tags ?? [],
		author: meta.author ?? DEFAULT_AUTHOR,
		readingTime: calculateReadingTime(raw, meta.readingTime),
		component: mod.default,
		headings: extractHeadings(raw)
	};
}

function toSummary(post: Post): PostSummary {
	const { component: _component, headings: _headings, ...summary } = post;
	return summary;
}

let cachedPosts: Post[] | null = null;

export function getAllPosts(): Post[] {
	if (cachedPosts) return cachedPosts;

	cachedPosts = Object.entries(postModules)
		.map(([path, mod]) => parsePost(path, mod))
		.filter((post): post is Post => post !== null)
		.sort((a, b) => b.date.localeCompare(a.date));

	return cachedPosts;
}

export function getPostBySlug(slug: string): Post | undefined {
	return getAllPosts().find((post) => post.slug === slug);
}

export function getTotalPages(): number {
	return Math.max(1, Math.ceil(getAllPosts().length / POSTS_PER_PAGE));
}

export function getPaginatedPosts(page: number): PaginatedPosts {
	const allPosts = getAllPosts();
	const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));
	const currentPage = Math.min(Math.max(1, page), totalPages);
	const start = (currentPage - 1) * POSTS_PER_PAGE;

	return {
		posts: allPosts.slice(start, start + POSTS_PER_PAGE).map(toSummary),
		currentPage,
		totalPages,
		totalPosts: allPosts.length
	};
}

export function getPostSummaries(): PostSummary[] {
	return getAllPosts().map(toSummary);
}

export function getAdjacentPosts(slug: string): { previous: PostSummary | null; next: PostSummary | null } {
	const posts = getAllPosts();
	const index = posts.findIndex((post) => post.slug === slug);

	return {
		previous: index < posts.length - 1 ? toSummary(posts[index + 1]) : null,
		next: index > 0 ? toSummary(posts[index - 1]) : null
	};
}

export function getRelatedPosts(slug: string, count = 3): PostSummary[] {
	const posts = getAllPosts();
	const current = posts.find((post) => post.slug === slug);
	if (!current) return [];

	const scored = posts
		.filter((post) => post.slug !== slug)
		.map((post) => ({
			post,
			score: post.tags.filter((tag) => current.tags.includes(tag)).length
		}))
		.sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));

	const related = scored.filter((item) => item.score > 0).map((item) => toSummary(item.post));

	if (related.length >= count) return related.slice(0, count);

	const fillers = scored.filter((item) => item.score === 0).map((item) => toSummary(item.post));

	return [...related, ...fillers].slice(0, count);
}

export function getAllTags(): string[] {
	const tags = new Set<string>();
	for (const post of getAllPosts()) {
		for (const tag of post.tags) tags.add(tag);
	}
	return [...tags].sort();
}

export function getBlogPageEntries(): { page: string }[] {
	const totalPages = getTotalPages();
	return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
		page: String(index + 2)
	}));
}

export function getPostEntries(): { slug: string }[] {
	return getAllPosts().map((post) => ({ slug: post.slug }));
}
