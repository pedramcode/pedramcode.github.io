import type { PostSummary } from './types';
import { SITE_NAME, SITE_URL } from './constants';
import { absoluteUrl } from './utils';

export function buildBlogPostingJsonLd(post: PostSummary) {
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.excerpt,
		datePublished: post.date,
		author: {
			'@type': 'Person',
			name: post.author ?? SITE_NAME
		},
		publisher: {
			'@type': 'Person',
			name: SITE_NAME,
			url: SITE_URL
		},
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': absoluteUrl(`/blog/${post.slug}`)
		},
		...(post.coverImage ? { image: absoluteUrl(post.coverImage) } : {}),
		...(post.tags.length ? { keywords: post.tags.join(', ') } : {})
	};
}

export function buildBlogIndexJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@type': 'Blog',
		name: `${SITE_NAME} Blog`,
		description: 'Articles on software engineering, architecture, and web development.',
		url: absoluteUrl('/blog'),
		author: {
			'@type': 'Person',
			name: SITE_NAME,
			url: SITE_URL
		}
	};
}
