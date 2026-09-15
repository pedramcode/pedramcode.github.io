<script lang="ts">
	type Experience = {
		role: string;
		company: string;
		location: string;
		start: string;
		end: string;
		duration: string;
		type: 'Leadership' | 'Architecture' | 'Engineering';
		description: string;
		highlights: string[];
		technologies: string[];
	};

	const experiences: Experience[] = [
		{
			role: 'Lead Consultant',
			company: 'Gali Gasht',
			location: 'Isfahan, Iran',
			start: 'Feb 2026',
			end: 'NOW',
			duration: '7 mos',
			type: 'Leadership',
			description:
				'Lead Consultant responsible for spearheading technical transformation projects and consulting to align technology initiatives with business growth objectives.',
			highlights: [
				"Led technology transformation initiatives, modernizing legacy systems and driving adoption of cutting-edge tech stacks.",
				"Directed cross-functional project teams, ensuring on-time delivery of complex technical solutions.",
				"Advised clients on technology strategy, aligning tech investments with business growth objectives.",
				"Consulted on business growth strategies, identifying opportunities to leverage technology for revenue expansion.",
				"Architected scalable tech stack solutions tailored to client needs and industry best practices.",
				"Managed stakeholder relationships, translating technical concepts into actionable business insights.",
				"Drove digital transformation roadmaps from assessment through implementation and adoption.",
				"Mentored junior consultants and team members on technical and consulting best practices.",
				"Identified process improvements and automation opportunities to increase operational efficiency.",
				"Collaborated with C-level executives to shape long-term technology and growth strategies.",
				"Delivered measurable business impact through technology-driven solutions and strategic consulting.",
				"Oversaw project lifecycles including scoping, resource planning, execution, and post-delivery support."
			],
			technologies: ['System Architecture', 'LLM', 'Javascript', 'Python', 'Julia', 'DevOps', 'Agentic Systems', 'Monitoring']
		},
		{
			role: 'Chief Technical Officer',
			company: 'Entekhab',
			location: 'Isfahan, Iran',
			start: 'May 2024',
			end: 'Feb 2026',
			duration: '1 yr 9 mos',
			type: 'Leadership',
			description:
				'Technical leadership and engineering of scalable services, smart-home systems, digital signage, and industrial software systems.',
			highlights: [
				'Designed and implemented scalable and reliable software services.',
				'Managed software projects and provided technical leadership for engineering teams.',
				'Designed, implemented, and managed smart-home systems and digital signage.',
				'Contributed to software quality control for home-appliance production lines.'
			],
			technologies: ['Go', 'JavaScript', 'C++', 'System Architecture']
		},
		{
			role: 'Software Architect & Senior Backend Developer',
			company: 'Hacoupian',
			location: 'Isfahan, Iran',
			start: 'Mar 2023',
			end: 'May 2024',
			duration: '1 yr 2 mos',
			type: 'Architecture',
			description:
				'Designed custom backend infrastructure and distributed services with a strong focus on Kubernetes, observability, and scalable system design.',
			highlights: [
				'Designed custom Backend-as-a-Service infrastructure.',
				'Built an online monitoring system for deployed systems using Kubernetes.',
				'Designed a scalable presence-detection service for services, devices, and people.',
				'Designed a No-Code backend platform using visual programming concepts.',
				'Created a custom UDP-based logger protocol and service deployed on Kubernetes.',
				'Designed a distributed notification broker using Elixir and the BEAM VM.',
				'Developed a mathematically based consistent-hashing Ring service.'
			],
			technologies: ['Go', 'Kubernetes', 'Elixir', 'Erlang', 'ReactFlow', 'UDP']
		},
		{
			role: 'Chief Technical Officer',
			company: 'Wallebi',
			location: 'England',
			start: 'Nov 2021',
			end: 'Apr 2023',
			duration: '1 yr 5 mos',
			type: 'Leadership',
			description:
				'Led the technical development and infrastructure of a cryptocurrency exchange and its trading systems.',
			highlights: [
				'Designed, implemented, and managed the cryptocurrency exchange platform.',
				'Designed and implemented the cryptocurrency trading service.',
				'Built a trading engine around caching systems and atomic transactions.',
				'Deployed blockchain full-nodes for major cryptocurrencies on dedicated servers.',
				'Managed software projects using Agile methodology and Scrum.'
			],
			technologies: ['Backend', 'Trading Systems', 'Caching', 'Blockchain', 'Agile', 'Scrum']
		},
		{
			role: 'Senior Backend Developer',
			company: 'AdamoADS',
			location: 'Sweden',
			start: 'Feb 2018',
			end: 'Feb 2021',
			duration: '2 yrs 11 mos',
			type: 'Engineering',
			description:
				'Developed intelligent advertising infrastructure focused on high-throughput data processing and real-time ad delivery.',
			highlights: [
				'Developed a high-write-throughput user categorization service using Elasticsearch on AWS.',
				'Built user account-management infrastructure.',
				'Implemented an Ask-Bid service for real-time advertising.',
				'Applied clustering algorithms and neural networks to categorize user behavior.'
			],
			technologies: ['Elasticsearch', 'AWS', 'Machine Learning', 'Backend']
		},
		{
			role: 'Windows App & Web Developer',
			company: 'Farafan Salamat Paydar',
			location: 'Tehran, Iran',
			start: 'Feb 2018',
			end: 'Aug 2019',
			duration: '1 yr 6 mos',
			type: 'Engineering',
			description:
				'Worked on software for medical and research environments, including an intelligent infertility diagnosis and treatment system.',
			highlights: [
				'Contributed to development of an intelligent infertility diagnosis and treatment system.',
				'Developed Windows applications for infertility treatment centers using C# and WPF.',
				'Developed a data collection and labeling service for cell data.'
			],
			technologies: ['C#', 'WPF', 'Windows', 'Data Processing']
		},
		{
			role: 'Windows App & Web Developer',
			company: 'NSNIG',
			location: 'Isfahan, Iran',
			start: 'Jun 2015',
			end: 'Jan 2018',
			duration: '2 yrs 7 mos',
			type: 'Engineering',
			description:
				'Developed business-management applications for sports clubs and beauty salons across Windows and web platforms.',
			highlights: [
				'Developed Windows software for sports-club management.',
				'Developed web software for sports-club management.',
				'Developed Windows software for beauty-salon management.',
				'Developed web software for beauty-salon management.'
			],
			technologies: ['Windows', 'Web Development', 'Business Software']
		}
	];

	let expandedIndex = $state<number | null>(null);

	function toggle(index: number) {
		expandedIndex = expandedIndex === index ? null : index;
	}
</script>

<section id="experience" class="relative overflow-hidden py-24 sm:py-32">
	<div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
		<!-- Heading -->
		<div class="mb-16 max-w-3xl">
			<div class="mb-5 flex items-center gap-3">
				<span class="h-px w-10 bg-[var(--secondary-color)]"></span>

				<span
					class="text-xs font-semibold tracking-[0.25em] text-[var(--secondary-color)] uppercase"
				>
					Career
				</span>
			</div>

			<h2
				class="text-4xl font-bold tracking-tight text-[var(--neutral-color)] sm:text-5xl lg:text-6xl"
			>
				Experience &
				<span class="text-[var(--secondary-color)]">Impact.</span>
			</h2>

			<p class="mt-6 max-w-2xl text-sm leading-7 text-[var(--neutral-color)]/55 sm:text-base">
				From application development to technical leadership and distributed-system
				architecture, my career has focused on building reliable software at increasing
				scales of complexity.
			</p>
		</div>

		<!-- Timeline -->
		<div class="relative">
			<!-- Main timeline line -->
			<div
				class="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-[var(--secondary-color)] via-[var(--neutral-color)]/10 to-transparent md:block"
			></div>

			<div class="space-y-12 md:space-y-16">
				{#each experiences as experience, index}
					<article class="relative md:grid md:grid-cols-[220px_1fr] md:gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
						<!-- Timeline marker -->
						<div
							class="absolute left-0 top-1.5 z-10 hidden h-[15px] w-[15px] rounded-full border-4 border-[var(--primary-color)] bg-[var(--secondary-color)] shadow-[0_0_0_4px_rgba(133,57,83,0.12)] md:block"
						></div>

						<!-- Date -->
						<div class="mb-4 pl-0 md:mb-0 md:pl-8">
							<div class="font-mono text-xs tracking-wide text-[var(--secondary-color)]">
								{experience.start}
							</div>

							<div class="mt-1 text-xs text-[var(--neutral-color)]/30">
								— {experience.end}
							</div>

							<div
								class="mt-4 inline-flex rounded-full border border-[var(--neutral-color)]/10 px-3 py-1 text-[9px] font-semibold tracking-[0.12em] text-[var(--neutral-color)]/40 uppercase"
							>
								{experience.duration}
							</div>
						</div>

						<!-- Experience content -->
						<div
							class="group rounded-2xl border border-[var(--neutral-color)]/10 bg-[var(--primary-color)] p-6 transition-all duration-300 hover:border-[var(--secondary-color)]/30 hover:bg-[var(--accent-color)]/10 sm:p-8 lg:p-9"
						>
							<div class="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
								<div>
									<div class="mb-3 flex flex-wrap items-center gap-2">
										<span
											class={`rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] uppercase ${
												experience.type === 'Leadership'
													? 'bg-[var(--secondary-color)]/15 text-[var(--secondary-color)]'
													: experience.type === 'Architecture'
														? 'bg-[var(--accent-color)] text-[var(--neutral-color)]/70'
														: 'bg-[var(--neutral-color)]/5 text-[var(--neutral-color)]/45'
											}`}
										>
											{experience.type}
										</span>
									</div>

									<h3
										class="text-xl font-semibold tracking-tight text-[var(--neutral-color)] sm:text-2xl"
									>
										{experience.role}
									</h3>

									<div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
										<span class="font-medium text-[var(--secondary-color)]">
											{experience.company}
										</span>

										<span class="hidden h-1 w-1 rounded-full bg-[var(--neutral-color)]/20 sm:block"></span>

										<span class="text-[var(--neutral-color)]/35">
											{experience.location}
										</span>
									</div>
								</div>

								<!-- Expand button -->
								<button
									type="button"
									onclick={() => toggle(index)}
									aria-expanded={expandedIndex === index}
									aria-label={`${expandedIndex === index ? 'Collapse' : 'Expand'} ${experience.role} details`}
									class="flex h-9 w-9 shrink-0 items-center justify-center self-end rounded-full border border-[var(--neutral-color)]/10 text-[var(--neutral-color)]/40 transition-all hover:border-[var(--secondary-color)]/40 hover:text-[var(--secondary-color)] sm:self-start"
								>
									<svg
										viewBox="0 0 24 24"
										class={`h-4 w-4 transition-transform duration-300 ${
											expandedIndex === index ? 'rotate-45' : ''
										}`}
										fill="none"
										stroke="currentColor"
										stroke-width="1.7"
									>
										<path d="M12 5v14M5 12h14" stroke-linecap="round" />
									</svg>
								</button>
							</div>

							<p class="mt-6 max-w-3xl text-sm leading-7 text-[var(--neutral-color)]/50">
								{experience.description}
							</p>

							<!-- Technologies -->
							<div class="mt-6 flex flex-wrap gap-2">
								{#each experience.technologies as technology}
									<span
										class="rounded-md border border-[var(--neutral-color)]/8 bg-[var(--neutral-color)]/[0.025] px-2.5 py-1.5 font-mono text-[9px] text-[var(--neutral-color)]/35 transition-colors group-hover:border-[var(--secondary-color)]/15 group-hover:text-[var(--neutral-color)]/50"
									>
										{technology}
									</span>
								{/each}
							</div>

							<!-- Expandable responsibilities -->
							<div
								class={`grid transition-[grid-template-rows,opacity,margin] duration-400 ${
									expandedIndex === index
										? 'mt-7 grid-rows-[1fr] opacity-100'
										: 'grid-rows-[0fr] opacity-0'
								}`}
							>
								<div class="overflow-hidden">
									<div class="border-t border-[var(--neutral-color)]/8 pt-6">
										<div class="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[var(--neutral-color)]/30 uppercase">
											Key Responsibilities
										</div>

										<ul class="grid gap-3 sm:grid-cols-2">
											{#each experience.highlights as highlight}
												<li class="flex gap-3 text-sm leading-6 text-[var(--neutral-color)]/50">
													<span
														class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--secondary-color)]"
													></span>

													<span>{highlight}</span>
												</li>
											{/each}
										</ul>
									</div>
								</div>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>

		<!-- Career conclusion -->
		<div class="mt-16 border-t border-[var(--neutral-color)]/10 pt-8">
			<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<p class="text-sm text-[var(--neutral-color)]/35">
					10+ years of software engineering experience
				</p>

				<div class="flex items-center gap-3">
					<span class="h-1.5 w-1.5 rounded-full bg-[var(--secondary-color)]"></span>
					<span class="text-xs tracking-[0.15em] text-[var(--neutral-color)]/40 uppercase">
						Backend · Architecture · Leadership
					</span>
				</div>
			</div>
		</div>
	</div>
</section>