<script lang="ts">
	let progress = $state(0);

	function handleScroll() {
		const scrollTop = window.scrollY;
		const docHeight = document.documentElement.scrollHeight - window.innerHeight;
		progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
	}
</script>

<svelte:window onscroll={handleScroll} />

<div
	class="pointer-events-none fixed inset-x-0 top-[4.5rem] z-[99] h-0.5 bg-[var(--neutral-color)]/5 md:top-20"
	aria-hidden="true"
>
	<div
		class="h-full bg-[var(--secondary-color)] transition-[width] duration-150"
		style:width="{progress}%"
	></div>
</div>
