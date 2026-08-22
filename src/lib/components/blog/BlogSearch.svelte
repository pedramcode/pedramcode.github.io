<script lang="ts">
	import type { PostSummary } from '$lib/blog/types';

	let {
		posts,
		query = $bindable('')
	}: {
		posts: PostSummary[];
		query?: string;
	} = $props();
</script>

<div class="mb-10">
	<label for="blog-search" class="sr-only">Search blog posts</label>
	<input
		id="blog-search"
		type="search"
		bind:value={query}
		placeholder="Search posts…"
		class="
			w-full
			max-w-md
			rounded-xl
			border
			border-[var(--neutral-color)]/10
			bg-[var(--neutral-color)]/[0.025]
			px-4
			py-3
			text-sm
			text-[var(--neutral-color)]
			placeholder:text-[var(--neutral-color)]/25
			outline-none
			transition-all
			duration-200
			focus:border-[var(--secondary-color)]/40
			focus:ring-2
			focus:ring-[var(--secondary-color)]/15
		"
	/>

	{#if query.trim()}
		{@const results = posts.filter((post) => {
			const haystack = [post.title, post.excerpt, post.tags.join(' ')].join(' ').toLowerCase();
			return haystack.includes(query.trim().toLowerCase());
		})}
		{#if results.length === 0}
			<p class="mt-3 text-sm text-[var(--neutral-color)]/40">No posts match your search.</p>
		{/if}
	{/if}
</div>
