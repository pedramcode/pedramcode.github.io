<script lang="ts">
	import { absoluteUrl } from '$lib/blog/utils';

	let {
		title,
		url
	}: {
		title: string;
		url: string;
	} = $props();

	const encodedUrl = $derived(encodeURIComponent(absoluteUrl(url)));
	const encodedTitle = $derived(encodeURIComponent(title));

	const shareLinks = $derived([
		{
			label: 'Share on X',
			href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`
		},
		{
			label: 'Share on LinkedIn',
			href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
		}
	]);
</script>

<div class="flex flex-wrap items-center gap-3">
	<span class="text-[10px] font-semibold tracking-[0.15em] text-[var(--neutral-color)]/30 uppercase">
		Share
	</span>

	{#each shareLinks as link}
		<a
			href={link.href}
			target="_blank"
			rel="noopener noreferrer"
			class="
				rounded-lg
				border
				border-[var(--neutral-color)]/10
				px-3
				py-2
				text-xs
				font-semibold
				text-[var(--neutral-color)]/50
				no-underline
				transition-all
				duration-200
				hover:border-[var(--secondary-color)]/30
				hover:text-[var(--secondary-color)]
			"
		>
			{link.label}
		</a>
	{/each}
</div>
