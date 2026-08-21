<script lang="ts">
	import { tick } from 'svelte';
	import { fade } from 'svelte/transition';
	import favicon from '$lib/assets/logo.png';

	let menuOpen = $state(false);
	let menuButton: HTMLButtonElement;

	const navigation = [
		{ number: '01', label: 'Home', href: '/' },
		{ number: '02', label: 'Projects', href: '/' },
		{ number: '03', label: 'Biography', href: '/' },
		{ number: '04', label: 'Contact', href: '/' }
	];

	function lockBodyScroll(): void {
		if (typeof document === 'undefined') return;

		const scrollbarWidth =
			window.innerWidth - document.documentElement.clientWidth;

		document.body.style.overflow = 'hidden';

		if (scrollbarWidth > 0) {
			document.body.style.paddingRight = `${scrollbarWidth}px`;
		}
	}

	function unlockBodyScroll(): void {
		if (typeof document === 'undefined') return;

		document.body.style.overflow = '';
		document.body.style.paddingRight = '';
	}

	async function openMenu(): Promise<void> {
		menuOpen = true;

		lockBodyScroll();

		await tick();

		// Focus the first navigation item for keyboard users.
		const firstLink = document.querySelector<HTMLAnchorElement>(
			'#mobile-navigation nav a'
		);

		firstLink?.focus();
	}

	async function closeMenu(): Promise<void> {
		menuOpen = false;

		unlockBodyScroll();

		await tick();

		menuButton?.focus();
	}

	function toggleMenu(): void {
		if (menuOpen) {
			closeMenu();
		} else {
			openMenu();
		}
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (!menuOpen) return;

		if (event.key === 'Escape') {
			event.preventDefault();
			closeMenu();
			return;
		}

		if (event.key !== 'Tab') return;

		const menu = document.getElementById('mobile-navigation');

		if (!menu) return;

		const focusableElements = menu.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
		);

		if (focusableElements.length === 0) return;

		const first = focusableElements[0];
		const last = focusableElements[focusableElements.length - 1];

		if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	}

	$effect(() => {
		return () => {
			unlockBodyScroll();
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- =========================================================
     NAVBAR
     ========================================================= -->

<header
	class="
		fixed
		inset-x-0
		top-0
		z-[100]
		w-full
		bg-[rgba(44,44,44,0.96)]
		backdrop-blur-xl
	"
>
	<nav
		class="
			mx-auto
			flex
			min-h-[4.5rem]
			w-full
			max-w-[1400px]
			items-center
			justify-between
			px-4
			sm:px-6
			md:min-h-20
			md:px-8
			lg:px-10
		"
		aria-label="Main navigation"
	>
		<!-- =====================================================
		     BRAND
		     ===================================================== -->

		<a
			href="/"
			aria-label="Pedram — Home"
			onclick={() => {
				if (menuOpen) closeMenu();
			}}
			class="
				group
				flex
				min-w-0
				items-center
				gap-3
				text-[var(--neutral-color)]
				no-underline
			"
		>
			<div
				class="
					flex
					h-10
					w-10
					shrink-0
					items-center
					justify-center
					rounded-sm
					border
					border-[rgba(243,244,244,0.12)]
					bg-[rgba(243,244,244,0.03)]
					transition-colors
					duration-200
					group-hover:border-[rgba(243,244,244,0.25)]
					sm:h-11
					sm:w-11
				"
			>
				<img
					src={favicon}
					alt=""
					class="h-7 w-auto object-contain sm:h-8"
				/>
			</div>

			<span
				class="
					hidden
					border-l
					border-[rgba(243,244,244,0.15)]
					pl-3
					text-[0.65rem]
					font-bold
					tracking-[0.25em]
					text-[var(--neutral-color)]
					sm:inline
				"
			>
				PEDRAM
			</span>
		</a>

		<!-- =====================================================
		     DESKTOP NAVIGATION
		     ===================================================== -->

		<ul
			class="
				m-0
				hidden
				list-none
				items-center
				p-0
				md:flex
			"
		>
			{#each navigation as item, i}
				<li class="relative">
					<a
						href={item.href}
						aria-current={i === 0 ? 'page' : undefined}
						class="
							group
							relative
							flex
							min-h-12
							items-center
							gap-2
							px-3
							text-[0.68rem]
							font-semibold
							tracking-[0.12em]
							no-underline
							transition-colors
							duration-200
							lg:gap-2.5
							lg:px-4
							lg:text-[0.72rem]

							{ i === 0
								? 'text-[var(--neutral-color)]'
								: 'text-[rgba(243,244,244,0.48)] hover:text-[var(--neutral-color)]' }
						"
					>
						<span
							class="
								text-[0.55rem]
								font-medium
								tracking-normal

								{ i === 0
									? 'text-[var(--secondary-color)]'
									: 'text-[rgba(243,244,244,0.22)] group-hover:text-[var(--secondary-color)]' }
							"
						>
							{item.number}
						</span>

						<span>{item.label}</span>

						<span
							class="
								absolute
								bottom-0
								left-3
								right-3
								h-px
								origin-left
								bg-[var(--secondary-color)]
								transition-transform
								duration-200
								lg:left-4
								lg:right-4

								{ i === 0
									? 'scale-x-100'
									: 'scale-x-0 group-hover:scale-x-100' }
							"
						></span>
					</a>
				</li>
			{/each}
		</ul>

		<!-- =====================================================
		     MOBILE MENU BUTTON
		     ===================================================== -->

		<button
			bind:this={menuButton}
			type="button"
			aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			aria-expanded={menuOpen}
			aria-controls="mobile-navigation"
			onclick={toggleMenu}
			class="
				relative
				z-[200]
				flex
				h-11
				w-11
				shrink-0
				items-center
				justify-center
				border
				border-[rgba(243,244,244,0.14)]
				bg-transparent
				p-0
				transition-colors
				duration-200
				hover:border-[rgba(243,244,244,0.3)]
				focus-visible:outline
				focus-visible:outline-2
				focus-visible:outline-offset-2
				focus-visible:outline-[var(--secondary-color)]
				md:hidden
			"
		>
			<!-- Top / first line -->
			<span
				class="
					pointer-events-none
					absolute
					left-1/2
					top-1/2
					h-px
					w-5
					origin-center
					bg-[var(--neutral-color)]
					transition-transform
					duration-300
					ease-out

					{menuOpen
						? '-translate-x-1/2 -translate-y-1/2 rotate-45'
						: '-translate-x-1/2 -translate-y-[0.3rem]'}
				"
			></span>

			<!-- Bottom / second line -->
			<span
				class="
					pointer-events-none
					absolute
					left-1/2
					top-1/2
					h-px
					w-5
					origin-center
					bg-[var(--neutral-color)]
					transition-transform
					duration-300
					ease-out

					{menuOpen
						? '-translate-x-1/2 -translate-y-1/2 -rotate-45'
						: '-translate-x-1/2 translate-y-[0.3rem]'}
				"
			></span>
		</button>
	</nav>
</header>

<!-- =========================================================
     MOBILE MENU

     The menu begins BELOW the navbar.

     This is important:
     - navbar remains visible
     - hamburger remains clickable
     - hamburger becomes X
     - menu is the only scroll container
     - document underneath cannot scroll
     ========================================================= -->

{#if menuOpen}
	<div
		id="mobile-navigation"
		role="dialog"
		aria-modal="true"
		aria-label="Mobile navigation"
		class="
			fixed
			inset-x-0
			bottom-0
			top-[4.5rem]
			z-[90]
			overflow-y-auto
			overscroll-contain
			bg-[var(--primary-color)]
			[-webkit-overflow-scrolling:touch]
			md:hidden
		"
		in:fade={{ duration: 180 }}
	>
		<!-- Subtle background detail -->
		<div
			class="
				pointer-events-none
				absolute
				inset-0
				bg-[radial-gradient(circle_at_top_right,rgba(133,57,83,0.12),transparent_40%)]
			"
		></div>

		<div
			class="
				relative
				mx-auto
				flex
				min-h-full
				w-full
				max-w-[600px]
				flex-col
				px-5
				pb-[calc(2rem+env(safe-area-inset-bottom))]
				pt-8
				sm:px-8
				sm:pt-10
			"
		>
			<!-- =================================================
			     LABEL
			     ================================================= -->

			<div class="mb-8 shrink-0 sm:mb-12">
				<div class="flex items-center gap-3">
					<span
						class="
							h-px
							w-6
							bg-[var(--secondary-color)]
						"
					></span>

					<span
						class="
							text-[0.62rem]
							font-bold
							tracking-[0.25em]
							text-[var(--secondary-color)]
						"
					>
						NAVIGATION
					</span>
				</div>
			</div>

			<!-- =================================================
			     LINKS
			     ================================================= -->

			<nav aria-label="Mobile navigation">
				<ul class="m-0 flex list-none flex-col p-0">
					{#each navigation as item, i}
						<li
							class="
								border-b
								border-[rgba(243,244,244,0.1)]
								first:border-t
							"
						>
							<a
								href={item.href}
								onclick={closeMenu}
								class="
									group
									flex
									min-h-[5.25rem]
									items-center
									gap-5
									py-4
									text-[var(--neutral-color)]
									no-underline
									transition-opacity
									duration-200
									sm:min-h-[6rem]
									sm:gap-7

									{ i === 0
										? 'opacity-100'
										: 'opacity-55 hover:opacity-100' }
								"
							>
								<span
									class="
										w-7
										shrink-0
										text-[0.62rem]
										font-medium

										{ i === 0
											? 'text-[var(--secondary-color)]'
											: 'text-[rgba(243,244,244,0.25)] group-hover:text-[var(--secondary-color)]' }
									"
								>
									{item.number}
								</span>

								<span
									class="
										flex
										min-w-0
										flex-1
										items-center
										justify-between
									"
								>
									<strong
										class="
											text-[clamp(2rem,10vw,3.5rem)]
											font-semibold
											leading-none
											tracking-[-0.04em]
										"
									>
										{item.label}
									</strong>

									<span
										class="
											pr-1
											text-xl
											font-light
											opacity-0
											transition-all
											duration-200
											group-hover:translate-x-1
											group-hover:opacity-100
										"
										aria-hidden="true"
									>
										→
									</span>
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</nav>

			<!-- =================================================
			     FOOTER
			     ================================================= -->

			<footer
				class="
					mt-auto
					flex
					flex-col
					gap-3
					border-t
					border-[rgba(243,244,244,0.08)]
					pt-6
					text-[0.55rem]
					font-semibold
					tracking-[0.15em]
					text-[rgba(243,244,244,0.32)]
					sm:flex-row
					sm:items-center
					sm:justify-between
				"
			>
				<span>SOFTWARE ENGINEER</span>
				<span>PORTFOLIO / 2026</span>
			</footer>
		</div>
	</div>
{/if}