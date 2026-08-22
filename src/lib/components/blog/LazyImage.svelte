<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	let {
		src,
		alt,
		class: className = '',
		containerClass = ''
	}: {
		src: string;
		alt: string;
		class?: ClassValue;
		containerClass?: ClassValue;
	} = $props();

	let loaded = $state(false);
</script>

<div class="relative {containerClass}">
	<div
		class="
			absolute
			inset-0
			animate-pulse
			bg-[var(--accent-color)]/20
			transition-opacity
			duration-500
			{loaded ? 'opacity-0' : 'opacity-100'}
		"
		aria-hidden="true"
	></div>

	<img
		{src}
		{alt}
		loading="lazy"
		decoding="async"
		onload={() => {
			loaded = true;
		}}
		class="
			relative
			scale-[1.02]
			blur-sm
			transition-[filter,transform]
			duration-500
			{loaded ? 'scale-100 blur-0' : ''}
			{className}
		"
	/>
</div>
