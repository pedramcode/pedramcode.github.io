/// <reference types="@sveltejs/kit" />

declare global {
	namespace App {}
}

declare module '*.md' {
	import type { Component } from 'svelte';
	import type { PostFrontmatter } from '$lib/blog/types';

	export const metadata: PostFrontmatter;
	const component: Component;
	export default component;
}

export {};
