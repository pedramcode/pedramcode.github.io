<script lang="ts">
	const contactLinks = [
		{
			label: 'Email',
			value: 'Get in touch',
			href: 'mailto:dev.dehghanpour@email.com',
			icon: 'mail'
		},
		{
			label: 'GitHub',
			value: 'github.com/pedramcode',
			href: 'https://github.com/pedramcode',
			icon: 'github'
		},
		{
			label: 'LinkedIn',
			value: 'Connect professionally',
			href: 'https://www.linkedin.com/in/pedram-dehghanpour/',
			icon: 'linkedin'
		}
	];

	let formStatus = $state<'idle' | 'submitting' | 'success' | 'error'>('idle');
	let formMessage = $state('');

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const form = event.currentTarget as HTMLFormElement;

		formStatus = 'submitting';
		formMessage = '';

		try {
			const response = await fetch('https://splitforms.com/api/submit', {
				method: 'POST',
				headers: { Accept: 'application/json' },
				body: new FormData(form)
			});

			const data = await response.json();

			if (data.success) {
				form.reset();
				formStatus = 'success';
				formMessage = 'Message received! I will get back to you soon.';
			} else {
				formStatus = 'error';
				formMessage = data.message || 'Something went wrong. Please try again.';
			}
		} catch {
			formStatus = 'error';
			formMessage = 'Network error. Please try again.';
		}
	}
</script>

<section
	id="contact"
	class="
		relative
		overflow-hidden
		py-24
		sm:py-32
		lg:py-40
	"
>
	<!-- =====================================================
	     BACKGROUND DECORATION
	     ===================================================== -->

	<div
		class="
			pointer-events-none
			absolute
			-right-32
			top-1/2
			h-[32rem]
			w-[32rem]
			-translate-y-1/2
			rounded-full
			border
			border-[var(--secondary-color)]/10
		"
	></div>

	<div
		class="
			pointer-events-none
			absolute
			-right-12
			top-1/2
			h-80
			w-80
			-translate-y-1/2
			rounded-full
			border
			border-[var(--secondary-color)]/10
		"
	></div>

	<div
		class="
			pointer-events-none
			absolute
			left-1/2
			top-0
			h-px
			w-[min(90%,1000px)]
			-translate-x-1/2
			bg-gradient-to-r
			from-transparent
			via-[var(--neutral-color)]/10
			to-transparent
		"
	></div>

	<!-- =====================================================
	     CONTENT
	     ===================================================== -->

	<div class="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
		<div
			class="
				relative
				overflow-hidden
				rounded-3xl
				border
				border-[var(--neutral-color)]/10
				bg-[var(--accent-color)]/15
			"
		>
			<!-- Subtle internal gradient -->

			<div
				class="
					pointer-events-none
					absolute
					inset-0
					bg-[radial-gradient(circle_at_85%_20%,rgba(133,57,83,0.16),transparent_35%)]
				"
			></div>

			<div
				class="
					relative
					grid
					lg:grid-cols-[1fr_0.75fr]
				"
			>
				<!-- =================================================
				     MAIN CTA
				     ================================================= -->

				<div
					class="
						border-b
						border-[var(--neutral-color)]/10
						p-7
						sm:p-10
						lg:border-b-0
						lg:border-r
						lg:p-14
						xl:p-16
					"
				>
					<!-- Label -->

					<div class="mb-8 flex items-center gap-3">
						<span class="h-px w-10 bg-[var(--secondary-color)]"></span>

						<span
							class="
								text-[10px]
								font-bold
								tracking-[0.25em]
								text-[var(--secondary-color)]
								uppercase
							"
						>
							Contact
						</span>
					</div>

					<!-- Heading -->

					<h2
						class="
							max-w-3xl
							text-4xl
							font-bold
							tracking-[-0.04em]
							text-[var(--neutral-color)]
							sm:text-5xl
							lg:text-6xl
							xl:text-7xl
						"
					>
						Let's build
						<span class="text-[var(--secondary-color)]">something.</span>
					</h2>

					<p
						class="
							mt-7
							max-w-xl
							text-sm
							leading-7
							text-[var(--neutral-color)]/50
							sm:text-base
							sm:leading-8
						"
					>
						Have a challenging technical problem, a product idea, or an
						interesting project? I am always open to discussing software
						architecture, backend engineering, and new ideas.
					</p>

					<!-- Contact form -->

					<form
						action="https://splitforms.com/api/submit"
						method="POST"
						class="mt-9 max-w-lg space-y-5"
						onsubmit={handleSubmit}
					>
						<input
							type="hidden"
							name="access_key"
							value="0f0c00dee0844496ae2c553d6fe7deb2"
						/>
						<input type="hidden" name="subject" value="New contact form submission" />

						<div>
							<label
								for="name"
								class="
									mb-2
									block
									text-[10px]
									font-semibold
									tracking-[0.15em]
									text-[var(--neutral-color)]/45
									uppercase
								"
							>
								Your name *
							</label>
							<input
								id="name"
								type="text"
								name="name"
								placeholder="Jane Builder"
								required
								class="
									w-full
									rounded-xl
									border
									border-[var(--neutral-color)]/10
									bg-[var(--neutral-color)]/[0.025]
									px-4
									py-3
									text-sm
									text-[var(--neutral-color)]
									placeholder:text-[var(--neutral-color)]/25
									outline-none
									transition-all
									duration-200
									focus:border-[var(--secondary-color)]/40
									focus:ring-2
									focus:ring-[var(--secondary-color)]/15
								"
							/>
						</div>

						<div>
							<label
								for="email"
								class="
									mb-2
									block
									text-[10px]
									font-semibold
									tracking-[0.15em]
									text-[var(--neutral-color)]/45
									uppercase
								"
							>
								Email *
							</label>
							<input
								id="email"
								type="email"
								name="email"
								placeholder="jane@example.com"
								required
								class="
									w-full
									rounded-xl
									border
									border-[var(--neutral-color)]/10
									bg-[var(--neutral-color)]/[0.025]
									px-4
									py-3
									text-sm
									text-[var(--neutral-color)]
									placeholder:text-[var(--neutral-color)]/25
									outline-none
									transition-all
									duration-200
									focus:border-[var(--secondary-color)]/40
									focus:ring-2
									focus:ring-[var(--secondary-color)]/15
								"
							/>
						</div>

						<div>
							<label
								for="message"
								class="
									mb-2
									block
									text-[10px]
									font-semibold
									tracking-[0.15em]
									text-[var(--neutral-color)]/45
									uppercase
								"
							>
								Message *
							</label>
							<textarea
								id="message"
								name="message"
								placeholder="What's on your mind?"
								required
								rows="5"
								class="
									w-full
									resize-y
									rounded-xl
									border
									border-[var(--neutral-color)]/10
									bg-[var(--neutral-color)]/[0.025]
									px-4
									py-3
									text-sm
									leading-6
									text-[var(--neutral-color)]
									placeholder:text-[var(--neutral-color)]/25
									outline-none
									transition-all
									duration-200
									focus:border-[var(--secondary-color)]/40
									focus:ring-2
									focus:ring-[var(--secondary-color)]/15
								"
							></textarea>
						</div>

						<!-- honeypot — bots fill every field -->
						<input
							type="checkbox"
							name="botcheck"
							class="hidden"
							tabindex="-1"
							autocomplete="off"
						/>

						{#if formMessage}
							<div
								role="status"
								aria-live="polite"
								class="
									rounded-xl
									border
									px-4
									py-3
									text-sm
									leading-6
									{formStatus === 'success'
									? 'border-[var(--secondary-color)]/30 bg-[var(--secondary-color)]/10 text-[var(--neutral-color)]/80'
									: 'border-red-400/20 bg-red-400/5 text-[var(--neutral-color)]/70'}
								"
							>
								{formMessage}
							</div>
						{/if}

						<button
							type="submit"
							disabled={formStatus === 'submitting'}
							class="
								group
								inline-flex
								items-center
								gap-4
								rounded-xl
								bg-[var(--secondary-color)]
								px-6
								py-4
								text-sm
								font-semibold
								text-[var(--neutral-color)]
								transition-all
								duration-300
								enabled:hover:-translate-y-0.5
								enabled:hover:bg-[var(--secondary-color)]/90
								enabled:hover:shadow-[0_12px_40px_rgba(133,57,83,0.22)]
								disabled:cursor-not-allowed
								disabled:opacity-60
								focus-visible:outline
								focus-visible:outline-2
								focus-visible:outline-offset-4
								focus-visible:outline-[var(--secondary-color)]
							"
						>
							<span>{formStatus === 'submitting' ? 'Sending…' : 'Send'}</span>

							<span
								class="
									text-lg
									transition-transform
									duration-300
									group-hover:translate-x-1
								"
							>
								→
							</span>
						</button>
					</form>

					<p
						class="
							splitforms-attribution
							mt-3
							max-w-lg
							text-right
							text-[11px]
							text-[var(--neutral-color)]/25
						"
					>
						Powered by
						<a
							href="https://splitforms.com"
							target="_blank"
							rel="sponsored noopener"
							class="
								text-[var(--neutral-color)]/25
								no-underline
								transition-colors
								duration-200
								hover:text-[var(--neutral-color)]/40
							"
						>
							splitforms
						</a>
					</p>
				</div>

				<!-- =================================================
				     CONTACT LINKS
				     ================================================= -->

				<div
					class="
						flex
						flex-col
						justify-between
						p-7
						sm:p-10
						lg:p-14
						xl:p-16
					"
				>
					<div>
						<div
							class="
								mb-8
								font-mono
								text-[10px]
								tracking-[0.2em]
								text-[var(--neutral-color)]/25
							"
						>
							AVAILABLE FOR
						</div>

						<div class="space-y-1">
							<div class="flex items-center gap-3">
								<span
									class="
										h-1.5
										w-1.5
										rounded-full
										bg-[var(--secondary-color)]
										shadow-[0_0_12px_rgba(133,57,83,0.7)]
									"
								></span>

								<span
									class="
										text-sm
										font-medium
										text-[var(--neutral-color)]/70
									"
								>
									Interesting projects
								</span>
							</div>

							<div class="pl-4.5 text-sm text-[var(--neutral-color)]/35">
								Backend · Architecture · Engineering
							</div>
						</div>
					</div>

					<!-- Links -->

					<div class="mt-12">
						<div class="mb-4 text-[10px] font-semibold tracking-[0.2em] text-[var(--neutral-color)]/25 uppercase">
							Connect
						</div>

						<div class="divide-y divide-[var(--neutral-color)]/8">
							{#each contactLinks as contact}
								<a
									href={contact.href}
									target={contact.href.startsWith('http') ? '_blank' : undefined}
									rel={contact.href.startsWith('http')
										? 'noopener noreferrer'
										: undefined}
									class="
										group
										flex
										items-center
										gap-4
										py-4
										no-underline
									"
								>
									<!-- Icon -->

									<div
										class="
											flex
											h-10
											w-10
											shrink-0
											items-center
											justify-center
											rounded-lg
											border
											border-[var(--neutral-color)]/10
											bg-[var(--neutral-color)]/[0.025]
											text-[var(--neutral-color)]/40
											transition-all
											duration-300
											group-hover:border-[var(--secondary-color)]/30
											group-hover:bg-[var(--secondary-color)]/10
											group-hover:text-[var(--secondary-color)]
										"
									>
										{#if contact.icon === 'mail'}
											<svg
												viewBox="0 0 24 24"
												class="h-4 w-4"
												fill="none"
												stroke="currentColor"
												stroke-width="1.7"
											>
												<rect
													x="3"
													y="5"
													width="18"
													height="14"
													rx="2"
												/>
												<path
													d="m3 7 9 6 9-6"
													stroke-linecap="round"
													stroke-linejoin="round"
												/>
											</svg>
										{:else if contact.icon === 'github'}
											<svg
												viewBox="0 0 24 24"
												class="h-4 w-4"
												fill="currentColor"
											>
												<path
													fill-rule="evenodd"
													d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
													clip-rule="evenodd"
												/>
											</svg>
										{:else}
											<svg
												viewBox="0 0 24 24"
												class="h-4 w-4"
												fill="none"
												stroke="currentColor"
												stroke-width="1.7"
											>
												<path
													d="M6.5 8.5V17M6.5 6.5v.01M10.5 17v-4.5a3 3 0 0 1 6 0V17M10.5 10v7"
													stroke-linecap="round"
													stroke-linejoin="round"
												/>
											</svg>
										{/if}
									</div>

									<!-- Text -->

									<div class="min-w-0 flex-1">
										<div
											class="
												text-sm
												font-medium
												text-[var(--neutral-color)]/65
												transition-colors
												duration-200
												group-hover:text-[var(--neutral-color)]
											"
										>
											{contact.label}
										</div>

										<div
											class="
												mt-0.5
												truncate
												text-xs
												text-[var(--neutral-color)]/30
											"
										>
											{contact.value}
										</div>
									</div>

									<!-- Arrow -->

									<span
										class="
											text-sm
											text-[var(--neutral-color)]/20
											transition-all
											duration-300
											group-hover:translate-x-1
											group-hover:text-[var(--secondary-color)]
										"
									>
										↗
									</span>
								</a>
							{/each}
						</div>
					</div>
				</div>
			</div>

			<!-- Bottom metadata -->

			<div
				class="
					flex
					flex-col
					gap-3
					border-t
					border-[var(--neutral-color)]/8
					px-7
					py-5
					sm:flex-row
					sm:items-center
					sm:justify-between
					sm:px-10
					lg:px-14
					xl:px-16
				"
			>
				<span
					class="
						font-mono
						text-[9px]
						tracking-[0.18em]
						text-[var(--neutral-color)]/20
						uppercase
					"
				>
					PEDRAM DEHGHANPOUR
				</span>

				<span
					class="
						text-[9px]
						font-semibold
						tracking-[0.18em]
						text-[var(--neutral-color)]/20
						uppercase
					"
				>
					Software Engineer · System Architect
				</span>
			</div>
		</div>
	</div>
</section>