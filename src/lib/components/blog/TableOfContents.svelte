<script lang="ts">
	import type { TocHeading } from '$lib/blog/types';

	let { headings }: { headings: TocHeading[] } = $props();
</script>

{#if headings.length}
	<nav aria-label="Table of contents" class="rounded-2xl border border-[var(--blog-surface-border)] p-5">
		<div class="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[var(--neutral-color)]/40 uppercase">
			On this page
		</div>

		<ul class="m-0 list-none space-y-2.5 p-0">
			{#each headings as heading}
				<li class={heading.level === 3 ? 'pl-3' : ''}>
					<a
						href="#{heading.id}"
						class="
							block
							text-sm
							leading-6
							text-[var(--blog-text-muted)]
							no-underline
							transition-colors
							duration-200
							hover:text-[var(--secondary-color)]
						"
					>
						{heading.text}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
{/if}

<style>
	:global(html) {
		scroll-behavior: smooth;
	}
</style>
