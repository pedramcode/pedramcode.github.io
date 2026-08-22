<script lang="ts">
	import type { PostSummary } from '$lib/blog/types';
	import { formatDate } from '$lib/blog/utils';

	let {
		posts,
		title = 'Related posts'
	}: {
		posts: PostSummary[];
		title?: string;
	} = $props();
</script>

{#if posts.length}
	<section class="mt-16 border-t border-[var(--neutral-color)]/10 pt-8">
		<h2 class="mb-6 text-lg font-semibold text-[var(--neutral-color)]">{title}</h2>

		<div class="grid gap-4 sm:grid-cols-3">
			{#each posts as post}
				<a
					href="/blog/{post.slug}"
					class="
						group
						rounded-2xl
						border
						border-[var(--neutral-color)]/10
						p-5
						no-underline
						transition-all
						duration-200
						hover:border-[var(--secondary-color)]/30
						hover:bg-[var(--accent-color)]/10
					"
				>
					<div class="text-[10px] text-[var(--neutral-color)]/30">
						<time datetime={post.date}>{formatDate(post.date)}</time>
					</div>
					<div class="mt-2 text-sm font-semibold text-[var(--neutral-color)] group-hover:text-[var(--secondary-color)]">
						{post.title}
					</div>
				</a>
			{/each}
		</div>
	</section>
{/if}
