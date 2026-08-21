<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/logo.png';
	import Navbar from '$lib/components/layout/navbar.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="mx-auto flex w-[70%] max-w-[2048px] flex-col max-[600px]:w-[90%]">
	<Navbar />
	{@render children()}
</div>