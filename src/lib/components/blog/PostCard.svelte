<script lang="ts">
	import type { PostSummary } from '$lib/blog/types';
	import { formatDate } from '$lib/blog/utils';
	import LazyImage from './LazyImage.svelte';

	let { post }: { post: PostSummary } = $props();
</script>

<article
	class="
		group
		overflow-hidden
		rounded-2xl
		border
		border-[var(--neutral-color)]/10
		bg-[var(--primary-color)]
		transition-all
		duration-300
		hover:border-[var(--secondary-color)]/30
		hover:bg-[var(--accent-color)]/10
	"
>
	<a href="/blog/{post.slug}" class="block no-underline">
		{#if post.coverImage}
			<LazyImage
				src={post.coverImage}
				alt=""
				class="aspect-[2/1] w-full object-cover"
				containerClass="overflow-hidden"
			/>
		{/if}

		<div class="p-6 sm:p-8">
			<div class="mb-4 flex flex-wrap items-center gap-3 text-xs text-[var(--neutral-color)]/35">
				<time datetime={post.date}>{formatDate(post.date)}</time>
				<span class="h-1 w-1 rounded-full bg-[var(--neutral-color)]/20"></span>
				<span>{post.readingTime} min read</span>
			</div>

			<h2
				class="
					text-xl
					font-semibold
					tracking-tight
					text-[var(--neutral-color)]
					transition-colors
					duration-200
					group-hover:text-[var(--secondary-color)]
					sm:text-2xl
				"
			>
				{post.title}
			</h2>

			<p class="mt-3 text-sm leading-7 text-[var(--neutral-color)]/50">
				{post.excerpt}
			</p>

			{#if post.tags.length}
				<div class="mt-5 flex flex-wrap gap-2">
					{#each post.tags as tag}
						<span
							class="
								rounded-md
								border
								border-[var(--neutral-color)]/8
								bg-[var(--neutral-color)]/[0.025]
								px-2.5
								py-1
								font-mono
								text-[9px]
								text-[var(--neutral-color)]/35
								uppercase
							"
						>
							{tag}
						</span>
					{/each}
				</div>
			{/if}

			<div
				class="
					mt-6
					inline-flex
					items-center
					gap-2
					text-sm
					font-semibold
					text-[var(--secondary-color)]
				"
			>
				<span>Read article</span>
				<span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
			</div>
		</div>
	</a>
</article>
