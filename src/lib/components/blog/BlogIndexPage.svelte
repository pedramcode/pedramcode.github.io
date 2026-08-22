<script lang="ts">
	import type { PaginatedPosts, PostSummary } from '$lib/blog/types';
	import SeoHead from '$lib/components/blog/SeoHead.svelte';
	import PostCard from '$lib/components/blog/PostCard.svelte';
	import Pagination from '$lib/components/blog/Pagination.svelte';
	import BlogSearch from '$lib/components/blog/BlogSearch.svelte';
	import { buildBlogIndexJsonLd } from '$lib/blog/seo';
	import { absoluteUrl } from '$lib/blog/utils';
	import { getBlogPageHref } from '$lib/blog/pagination';
	import { SITE_NAME } from '$lib/blog/constants';

	let {
		data
	}: {
		data: PaginatedPosts & {
			allPosts: PostSummary[];
			allTags: string[];
			recentPosts: PostSummary[];
		};
	} = $props();

	let query = $state('');

	const isSearching = $derived(Boolean(query.trim()));

	const displayedPosts = $derived(
		isSearching
			? data.allPosts.filter((post) => {
					const haystack = [post.title, post.excerpt, post.tags.join(' ')].join(' ').toLowerCase();
					return haystack.includes(query.trim().toLowerCase());
				})
			: data.posts
	);

	const pageUrl = $derived(
		data.currentPage === 1 ? '/blog' : `/blog/page/${data.currentPage}`
	);

	const seoTitle = $derived(
		data.currentPage === 1
			? `Blog — ${SITE_NAME}`
			: `Blog — Page ${data.currentPage} — ${SITE_NAME}`
	);

	const prevUrl = $derived(
		data.currentPage > 1 ? absoluteUrl(getBlogPageHref(data.currentPage - 1)) : undefined
	);

	const nextUrl = $derived(
		data.currentPage < data.totalPages
			? absoluteUrl(getBlogPageHref(data.currentPage + 1))
			: undefined
	);
</script>

<SeoHead
	title={seoTitle}
	description="Articles on software engineering, system architecture, backend development, and building reliable products."
	url={absoluteUrl(pageUrl)}
	{prevUrl}
	{nextUrl}
	jsonLd={buildBlogIndexJsonLd()}
/>

<section id="blog" class="relative overflow-hidden py-24 sm:py-32">
	<div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
		<div class="mb-16 max-w-3xl">
			<div class="mb-5 flex items-center gap-3">
				<span class="h-px w-10 bg-[var(--secondary-color)]"></span>
				<span class="text-xs font-semibold tracking-[0.25em] text-[var(--secondary-color)] uppercase">
					Blog
				</span>
			</div>

			<h1 class="text-4xl font-bold tracking-tight text-[var(--neutral-color)] sm:text-5xl lg:text-6xl">
				Writing &
				<span class="text-[var(--secondary-color)]">Ideas.</span>
			</h1>

			<p class="mt-6 max-w-2xl text-sm leading-7 text-[var(--neutral-color)]/55 sm:text-base">
				{#if data.currentPage === 1}
					Notes on software engineering, architecture, and lessons from building systems at scale.
				{:else}
					Page {data.currentPage} of {data.totalPages}
					<span class="text-[var(--neutral-color)]/35">
						· {data.totalPosts} posts
					</span>
				{/if}
			</p>
		</div>

		<div class="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
			<div>
				<BlogSearch posts={data.allPosts} bind:query />

				{#if isSearching}
					<p class="mb-6 text-sm text-[var(--neutral-color)]/40">
						Search results across all posts. Clear the search to return to paginated browsing.
					</p>
				{/if}

				<div class="grid gap-8">
					{#each displayedPosts as post (post.slug)}
						<PostCard {post} />
					{/each}
				</div>

				{#if !displayedPosts.length}
					<p class="text-sm text-[var(--neutral-color)]/40">
						{isSearching ? 'No posts match your search.' : 'No posts published yet.'}
					</p>
				{/if}

				<Pagination
					currentPage={data.currentPage}
					totalPages={data.totalPages}
					totalPosts={data.totalPosts}
					hidden={isSearching}
				/>
			</div>

			<aside class="space-y-8">
				<div class="rounded-2xl border border-[var(--neutral-color)]/10 bg-[var(--accent-color)]/10 p-5">
					<div class="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[var(--neutral-color)]/30 uppercase">
						Recent posts
					</div>
					<ul class="m-0 list-none space-y-4 p-0">
						{#each data.recentPosts as post}
							<li>
								<a
									href="/blog/{post.slug}"
									class="text-sm leading-6 text-[var(--neutral-color)]/55 no-underline transition-colors hover:text-[var(--secondary-color)]"
								>
									{post.title}
								</a>
							</li>
						{/each}
					</ul>
				</div>

				{#if data.allTags.length}
					<div class="rounded-2xl border border-[var(--neutral-color)]/10 p-5">
						<div class="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[var(--neutral-color)]/30 uppercase">
							Topics
						</div>
						<div class="flex flex-wrap gap-2">
							{#each data.allTags as tag}
								<span
									class="rounded-md border border-[var(--neutral-color)]/8 px-2.5 py-1 font-mono text-[9px] text-[var(--neutral-color)]/35 uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>
					</div>
				{/if}
			</aside>
		</div>
	</div>
</section>
