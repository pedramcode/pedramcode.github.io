<script lang="ts">
	import type { PageData } from './$types';
	import SeoHead from '$lib/components/blog/SeoHead.svelte';
	import TableOfContents from '$lib/components/blog/TableOfContents.svelte';
	import ShareButtons from '$lib/components/blog/ShareButtons.svelte';
	import PostNavigation from '$lib/components/blog/PostNavigation.svelte';
	import RelatedPosts from '$lib/components/blog/RelatedPosts.svelte';
	import ScrollToTop from '$lib/components/blog/ScrollToTop.svelte';
	import ReadingProgress from '$lib/components/blog/ReadingProgress.svelte';
	import LazyImage from '$lib/components/blog/LazyImage.svelte';
	import { getPostBySlug } from '$lib/blog/posts';
	import { buildBlogPostingJsonLd } from '$lib/blog/seo';
	import { absoluteUrl, formatDate } from '$lib/blog/utils';
	import { SITE_NAME } from '$lib/blog/constants';

	let { data }: { data: PageData } = $props();

	const post = $derived.by(() => getPostBySlug(data.slug)!);
</script>

{#key data.slug}
	{@const Content = post.component}

<SeoHead
	title="{post.title} — {SITE_NAME}"
	description={post.excerpt}
	url={absoluteUrl(`/blog/${post.slug}`)}
	type="article"
	image={post.coverImage}
	author={post.author}
	publishedTime={post.date}
	jsonLd={buildBlogPostingJsonLd(post)}
/>

<ReadingProgress />

<article class="relative overflow-hidden py-24 sm:py-32">
	<div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
		<div class="mb-10">
			<a
				href="/blog"
				class="inline-flex items-center gap-2 text-sm text-[var(--neutral-color)]/40 no-underline transition-colors hover:text-[var(--secondary-color)]"
			>
				← Back to blog
			</a>
		</div>

		<div class="grid gap-12 xl:grid-cols-[minmax(0,42rem)_240px] xl:justify-center xl:gap-16">
			<div class="min-w-0">
				<header class="mb-10 max-w-2xl">
					<div class="mb-5 flex flex-wrap items-center gap-3 text-xs tracking-wide text-[var(--neutral-color)]/45">
						<time datetime={post.date}>{formatDate(post.date)}</time>
						<span class="h-1 w-1 rounded-full bg-[var(--neutral-color)]/25"></span>
						<span>{post.readingTime} min read</span>
						{#if post.author}
							<span class="h-1 w-1 rounded-full bg-[var(--neutral-color)]/25"></span>
							<span>{post.author}</span>
						{/if}
					</div>

					<h1
						class="text-3xl font-bold leading-[1.15] tracking-tight text-[var(--neutral-color)] sm:text-4xl lg:text-[2.75rem]"
					>
						{post.title}
					</h1>

					<p class="mt-5 text-xl leading-8 text-[var(--blog-text-muted)]">
						{post.excerpt}
					</p>

					{#if post.tags.length}
						<div class="mt-6 flex flex-wrap gap-2">
							{#each post.tags as tag}
								<span
									class="rounded-md border border-[var(--neutral-color)]/8 bg-[var(--neutral-color)]/[0.025] px-2.5 py-1 font-mono text-[9px] text-[var(--neutral-color)]/35 uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>
					{/if}
				</header>

				{#if post.coverImage}
					<div class="mb-10 max-w-2xl overflow-hidden rounded-2xl border border-[var(--blog-surface-border)]">
						<LazyImage src={post.coverImage} alt="" class="aspect-[2/1] w-full object-cover" />
					</div>
				{/if}

				<div class="blog-prose max-w-2xl">
					<Content />
				</div>

				<div class="mt-12 max-w-2xl border-t border-[var(--blog-surface-border)] pt-8">
					<ShareButtons title={post.title} url="/blog/{post.slug}" />
				</div>

				<PostNavigation previous={data.previous} next={data.next} />
				<RelatedPosts posts={data.related} />
			</div>

			<aside class="space-y-6 xl:sticky xl:top-28 xl:self-start">
				<TableOfContents headings={post.headings} />
			</aside>
		</div>
	</div>
</article>

<ScrollToTop />
{/key}
