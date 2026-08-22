<script lang="ts">
	import type { SeoProps } from '$lib/blog/types';
	import { SITE_NAME, SITE_URL } from '$lib/blog/constants';
	import logo from '$lib/assets/logo.png';

	let {
		title,
		description,
		url,
		type = 'website',
		image = logo,
		author = SITE_NAME,
		publishedTime,
		prevUrl,
		nextUrl,
		jsonLd
	}: SeoProps = $props();

	const absoluteImage = $derived(image.startsWith('http') ? image : `${SITE_URL}${image}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={author} />
	<meta name="robots" content="index, follow" />
	<link rel="canonical" href={url} />

	{#if prevUrl}
		<link rel="prev" href={prevUrl} />
	{/if}

	{#if nextUrl}
		<link rel="next" href={nextUrl} />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:image" content={absoluteImage} />
	<meta property="og:image:alt" content={title} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={absoluteImage} />

	{#if publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}

	{#if jsonLd}
		<script type="application/ld+json">
			{JSON.stringify(jsonLd)}
		</script>
	{/if}
</svelte:head>
