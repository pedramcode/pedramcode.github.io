<script lang="ts">
	import headerImage from '$lib/assets/header.png';
</script>

<header
	class="
		mt-30
		mb-16
		w-full
		overflow-x-clip
		pt-0

		sm:mb-20
		sm:pt-2

		md:mb-24

		lg:mt-20
		lg:mb-24

		xl:mb-32
	"
>
	<div
		class="
			relative
			mx-auto
			grid
			w-full
			max-w-[1800px]
			min-w-0
			items-center

			grid-cols-1
			gap-12
			*:min-w-0

			min-[600px]:grid-cols-2
			min-[600px]:gap-x-8
			min-[600px]:gap-y-12

			min-[800px]:min-h-137.5
			min-[800px]:grid-cols-[minmax(0,1fr)_minmax(240px,0.8fr)_minmax(0,1fr)]
			min-[800px]:gap-5

			min-[1100px]:min-h-155
			min-[1100px]:grid-cols-[minmax(0,1fr)_minmax(280px,0.85fr)_minmax(0,1fr)]
			min-[1100px]:gap-8

			min-[1400px]:min-h-180
			min-[1400px]:gap-16
		"
	>
		<!-- =====================================================
		     INTRO / DISCIPLINE
		     ===================================================== -->

		<div
			class="
				relative
				z-10
				flex
				min-w-0
				flex-col
				items-start
				text-left

				min-[600px]:col-start-1
				min-[600px]:row-start-2

				min-[800px]:col-start-1
				min-[800px]:row-start-1
				min-[800px]:items-end
				min-[800px]:text-right
			"
		>
			<span
				class="
					mb-4
					text-[0.65rem]
					font-bold
					tracking-[0.25em]
					text-[var(--secondary-color)]

					min-[600px]:mb-6
					min-[800px]:text-xs
				"
			>
				SOFTWARE ENGINEER
			</span>

			<h1
				class="
					m-0
					w-full
					max-w-full
					text-[clamp(2.8rem,13vw,4.5rem)]
					font-bold
					leading-[0.9]
					tracking-[-0.05em]
					text-[var(--neutral-color)]

					min-[380px]:text-[2.7rem]

					min-[600px]:max-w-[520px]
					min-[600px]:text-[clamp(2.5rem,6vw,4rem)]
					min-[600px]:leading-[0.95]

					min-[800px]:max-w-[360px]
					min-[800px]:text-[clamp(2.5rem,4vw,3.8rem)]

					min-[1100px]:max-w-[430px]
					min-[1100px]:text-[clamp(3rem,4vw,4.5rem)]

					min-[1400px]:max-w-[500px]
					min-[1400px]:text-[4.5rem]
				"
			>
				Building
				<span class="text-[var(--secondary-color)]">software</span>
				with purpose.
			</h1>

			<p
				class="
					mt-6
					w-full
					max-w-full
					text-[0.9rem]
					leading-[1.7]
					text-[rgba(243,244,244,0.65)]

					min-[380px]:text-[0.85rem]

					min-[600px]:mt-8
					min-[600px]:max-w-[330px]
					min-[600px]:text-base

					min-[800px]:max-w-[320px]
					min-[800px]:text-[0.9rem]

					min-[1100px]:max-w-[400px]
					min-[1100px]:text-base
				"
			>
				Senior Full-Stack Engineer, Mentor & Teacher.
			</p>

			<!-- Professional disciplines -->

			<div
				class="
					mt-6
					flex
					w-full
					max-w-full
					flex-wrap
					justify-start
					gap-x-6
					gap-y-3
					text-[0.7rem]
					font-semibold
					tracking-[0.08em]
					text-[rgba(243,244,244,0.45)]

					min-[600px]:mt-8
					min-[600px]:gap-x-6

					min-[800px]:justify-end
					min-[800px]:text-right

					min-[1100px]:flex-row
					min-[1100px]:gap-x-6
				"
			>
				<span class="relative">
					Full-Stack

					<span
						class="
							absolute
							-right-4
							top-1/2
							hidden
							-translate-y-1/2
							text-[var(--secondary-color)]

							min-[600px]:block
							min-[1100px]:block
						"
					>
						/
					</span>
				</span>

				<span class="relative">
					Architecture

					<span
						class="
							absolute
							-right-4
							top-1/2
							hidden
							-translate-y-1/2
							text-[var(--secondary-color)]

							min-[600px]:block
							min-[1100px]:block
						"
					>
						/
					</span>
				</span>

				<span>Mentoring</span>
			</div>
		</div>

		<!-- =====================================================
		     PORTRAIT
		     ===================================================== -->

		<div
			class="
				relative
				order-2
				flex
				h-full
				w-full
				min-w-0
				items-center
				justify-center

				min-[600px]:col-span-2
				min-[600px]:row-start-1

				min-[800px]:col-span-1
				min-[800px]:row-auto
				min-[800px]:order-none
			"
		>
			<div
				class="
					relative
					z-10
					aspect-[3/4]
					h-auto
					w-[85%]
					max-w-[380px]
					overflow-hidden
					bg-[var(--primary-color)]

					min-[380px]:w-[90%]
					min-[380px]:max-w-[340px]

					min-[600px]:h-[500px]
					min-[600px]:w-[70%]
					min-[600px]:max-w-[400px]
					min-[600px]:aspect-auto

					min-[800px]:h-[500px]
					min-[800px]:w-full
					min-[800px]:max-w-[330px]

					min-[1100px]:h-[560px]
					min-[1100px]:max-w-[380px]

					min-[1400px]:h-[650px]
					min-[1400px]:w-[450px]
					min-[1400px]:max-w-none
				"
			>
				<img
					id="header-image"
					src={headerImage}
					alt="Pedram Dehghanpour"
					class="
						block
						h-full
						w-full
						object-cover
						saturate-[0.8]
						contrast-[1.05]
						transition-[transform,filter]
						duration-500
						ease-in-out
						hover:scale-[1.025]
						hover:saturate-100
					"
				/>
			</div>
		</div>

		<!-- =====================================================
		     NAME
		     ===================================================== -->

		<div
			class="
				relative
				z-10
				order-3
				flex
				w-full
				min-w-0
				flex-col
				items-end
				text-right
				text-[var(--neutral-color)]

				min-[600px]:col-start-2
				min-[600px]:row-start-2

				min-[800px]:col-start-3
				min-[800px]:row-start-1
				min-[800px]:order-none
				min-[800px]:items-start
				min-[800px]:text-left
			"
		>
			<!-- First name -->

			<span
				class="
					block
					whitespace-nowrap
					text-[clamp(3.2rem,16vw,5rem)]
					font-bold
					leading-[0.85]
					tracking-[-0.06em]
					text-[var(--secondary-color)]

					min-[380px]:text-[3rem]

					min-[600px]:text-[clamp(3rem,7vw,4.5rem)]

					min-[800px]:text-[clamp(3rem,5vw,4.5rem)]

					min-[1100px]:text-[clamp(3.5rem,5vw,5.5rem)]

					min-[1400px]:text-[6.5rem]
				"
			>
				Pedram
			</span>

			<!-- Surname deliberately smaller and NEVER breakable -->

			<span
				class="
					block
					whitespace-nowrap
					text-[clamp(2.35rem,11vw,3.8rem)]
					font-bold
					leading-[0.9]
					tracking-[-0.055em]
					text-[var(--neutral-color)]

					min-[380px]:text-[2.25rem]

					min-[600px]:text-[clamp(2.4rem,5.5vw,3.8rem)]

					min-[800px]:text-[clamp(2.5rem,3.8vw,3.8rem)]

					min-[1100px]:text-[clamp(3rem,3.8vw,4.5rem)]

					min-[1400px]:text-[5rem]
				"
			>
				Dehghanpour
			</span>

			<div
				class="
					my-4
					h-0.5
					w-[60px]
					bg-[var(--secondary-color)]

					min-[600px]:my-6
					min-[600px]:w-[60px]

					min-[800px]:my-8
					min-[800px]:w-20
				"
			></div>

			<small
				class="
					whitespace-nowrap
					text-[0.55rem]
					font-semibold
					tracking-[0.2em]
					text-[rgba(243,244,244,0.4)]

					min-[800px]:text-[0.65rem]
				"
			>
				PORTFOLIO / 2026
			</small>
		</div>
	</div>
</header>