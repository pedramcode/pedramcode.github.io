import type { Component } from 'svelte';

export type PostFrontmatter = {
	title: string;
	date: string;
	excerpt: string;
	coverImage?: string;
	tags?: string[];
	author?: string;
	readingTime?: number;
	draft?: boolean;
};

export type PostModule = {
	default: Component;
	metadata: PostFrontmatter;
};

export type TocHeading = {
	level: number;
	text: string;
	id: string;
};

export type PostSummary = {
	slug: string;
	date: string;
	title: string;
	excerpt: string;
	coverImage?: string;
	tags: string[];
	author?: string;
	readingTime: number;
};

export type Post = PostSummary & {
	component: Component;
	headings: TocHeading[];
};

export type PaginatedPosts = {
	posts: PostSummary[];
	currentPage: number;
	totalPages: number;
	totalPosts: number;
};

export type SeoProps = {
	title: string;
	description: string;
	url: string;
	type?: 'website' | 'article';
	image?: string;
	author?: string;
	publishedTime?: string;
	prevUrl?: string;
	nextUrl?: string;
	jsonLd?: Record<string, unknown>;
};
