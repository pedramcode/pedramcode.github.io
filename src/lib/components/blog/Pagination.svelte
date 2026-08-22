<script lang="ts">
	import { getBlogPageHref, getPaginationItems, getPostsRange } from '$lib/blog/pagination';

	let {
		currentPage,
		totalPages,
		totalPosts,
		hidden = false
	}: {
		currentPage: number;
		totalPages: number;
		totalPosts: number;
		hidden?: boolean;
	} = $props();

	const items = $derived(getPaginationItems(currentPage, totalPages));
	const range = $derived(getPostsRange(currentPage, totalPosts));
</script>

{#if !hidden && totalPages > 1}
	<div class="mt-16 space-y-4">
		<p class="text-center text-sm text-[var(--neutral-color)]/40">
			Showing {range.start}–{range.end} of {totalPosts} posts
			<span class="mx-2 text-[var(--neutral-color)]/20">·</span>
			Page {currentPage} of {totalPages}
		</p>

		<nav
			aria-label="Blog pagination"
			class="flex flex-wrap items-center justify-center gap-2"
		>
			{#if currentPage > 1}
				<a
					href={getBlogPageHref(currentPage - 1)}
					rel="prev"
					class="
						rounded-lg
						border
						border-[var(--neutral-color)]/10
						px-4
						py-2
						text-sm
						text-[var(--neutral-color)]/60
						no-underline
						transition-colors
						duration-200
						hover:border-[var(--secondary-color)]/30
						hover:text-[var(--neutral-color)]
					"
				>
					← Previous
				</a>
			{/if}

			{#each items as item}
				{#if item === 'ellipsis'}
					<span
						aria-hidden="true"
						class="px-1 text-sm text-[var(--neutral-color)]/25"
					>
						…
					</span>
				{:else}
					<a
						href={getBlogPageHref(item)}
						aria-current={item === currentPage ? 'page' : undefined}
						class="
							flex
							h-10
							min-w-10
							items-center
							justify-center
							rounded-lg
							border
							px-3
							text-sm
							no-underline
							transition-all
							duration-200

							{item === currentPage
								? 'border-[var(--secondary-color)]/40 bg-[var(--secondary-color)]/15 text-[var(--neutral-color)]'
								: 'border-[var(--neutral-color)]/10 text-[var(--neutral-color)]/45 hover:border-[var(--secondary-color)]/30 hover:text-[var(--neutral-color)]'}
						"
					>
						{item}
					</a>
				{/if}
			{/each}

			{#if currentPage < totalPages}
				<a
					href={getBlogPageHref(currentPage + 1)}
					rel="next"
					class="
						rounded-lg
						border
						border-[var(--neutral-color)]/10
						px-4
						py-2
						text-sm
						text-[var(--neutral-color)]/60
						no-underline
						transition-colors
						duration-200
						hover:border-[var(--secondary-color)]/30
						hover:text-[var(--neutral-color)]
					"
				>
					Next →
				</a>
			{/if}
		</nav>
	</div>
{/if}
