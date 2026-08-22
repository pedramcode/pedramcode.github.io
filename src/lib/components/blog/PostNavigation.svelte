<script lang="ts">
	import type { PostSummary } from '$lib/blog/types';

	let {
		previous,
		next
	}: {
		previous: PostSummary | null;
		next: PostSummary | null;
	} = $props();
</script>

{#if previous || next}
	<nav
		aria-label="Post navigation"
		class="mt-16 grid gap-4 border-t border-[var(--neutral-color)]/10 pt-8 sm:grid-cols-2"
	>
		{#if previous}
			<a
				href="/blog/{previous.slug}"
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
				<div class="text-[10px] font-semibold tracking-[0.15em] text-[var(--neutral-color)]/30 uppercase">
					← Previous
				</div>
				<div class="mt-2 text-sm font-semibold text-[var(--neutral-color)] group-hover:text-[var(--secondary-color)]">
					{previous.title}
				</div>
			</a>
		{:else}
			<div></div>
		{/if}

		{#if next}
			<a
				href="/blog/{next.slug}"
				class="
					group
					rounded-2xl
					border
					border-[var(--neutral-color)]/10
					p-5
					text-right
					no-underline
					transition-all
					duration-200
					hover:border-[var(--secondary-color)]/30
					hover:bg-[var(--accent-color)]/10
					sm:col-start-2
				"
			>
				<div class="text-[10px] font-semibold tracking-[0.15em] text-[var(--neutral-color)]/30 uppercase">
					Next →
				</div>
				<div class="mt-2 text-sm font-semibold text-[var(--neutral-color)] group-hover:text-[var(--secondary-color)]">
					{next.title}
				</div>
			</a>
		{/if}
	</nav>
{/if}
