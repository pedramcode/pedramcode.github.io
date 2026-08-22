<script lang="ts">
	import type { PageData } from './$types';
	import BlogIndexPage from '$lib/components/blog/BlogIndexPage.svelte';

	let { data }: { data: PageData } = $props();
</script>

<BlogIndexPage {data} />
