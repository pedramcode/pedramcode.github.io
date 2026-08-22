<script lang="ts">
	let visible = $state(false);

	function handleScroll() {
		visible = window.scrollY > 400;
	}
</script>

<svelte:window onscroll={handleScroll} />

{#if visible}
	<button
		type="button"
		aria-label="Scroll to top"
		onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
		class="
			fixed
			bottom-6
			right-6
			z-50
			flex
			h-11
			w-11
			items-center
			justify-center
			rounded-full
			border
			border-[var(--neutral-color)]/10
			bg-[var(--primary-color)]/95
			text-[var(--neutral-color)]/70
			shadow-lg
			backdrop-blur
			transition-all
			duration-200
			hover:border-[var(--secondary-color)]/40
			hover:text-[var(--secondary-color)]
		"
	>
		↑
	</button>
{/if}
