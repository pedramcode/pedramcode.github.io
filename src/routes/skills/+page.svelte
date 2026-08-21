<script lang="ts">
	type Skill = {
		name: string;
		level: 'Advanced' | 'Intermediate';
		description: string;
	};

	type SkillGroup = {
		title: string;
		label: string;
		icon: string;
		skills: Skill[];
	};

	const skillGroups: SkillGroup[] = [
		{
			title: 'Core Languages',
			label: '01 / LANGUAGES',
			icon: 'code',
			skills: [
				{
					name: 'Go',
					level: 'Advanced',
					description: 'High-performance services & distributed systems'
				},
				{
					name: 'Python',
					level: 'Advanced',
					description: 'Backend systems, automation & data processing'
				},
				{
					name: 'JavaScript',
					level: 'Advanced',
					description: 'Modern web applications & backend services'
				},
				{
					name: 'C',
					level: 'Advanced',
					description: 'Systems programming & low-level development'
				},
				{
					name: 'Rust',
					level: 'Advanced',
					description: 'Systems programming & performance-oriented software'
				},
				{
					name: 'C++',
					level: 'Intermediate',
					description: 'Systems and application development'
				},
				{
					name: 'Erlang',
					level: 'Intermediate',
					description: 'Distributed systems & BEAM ecosystem'
				}
			]
		},
		{
			title: 'Backend & Data',
			label: '02 / BACKEND',
			icon: 'server',
			skills: [
				{
					name: 'PostgreSQL',
					level: 'Advanced',
					description: 'Relational data architecture & high-performance services'
				},
				{
					name: 'SQL Server',
					level: 'Advanced',
					description: 'Enterprise database systems'
				},
				{
					name: 'Elasticsearch',
					level: 'Intermediate',
					description: 'High-throughput search & data systems'
				},
				{
					name: 'Node.js / TypeScript',
					level: 'Advanced',
					description: 'Scalable APIs and backend services'
				}
			]
		},
		{
			title: 'Infrastructure',
			label: '03 / INFRASTRUCTURE',
			icon: 'layers',
			skills: [
				{
					name: 'Docker',
					level: 'Advanced',
					description: 'Containerized development & deployment'
				},
				{
					name: 'Kubernetes',
					level: 'Intermediate',
					description: 'Orchestration & production infrastructure'
				},
				{
					name: 'Microservices',
					level: 'Advanced',
					description: 'Distributed and independently scalable services'
				},
				{
					name: 'System Architecture',
					level: 'Advanced',
					description: 'Scalable, highly available backend architectures'
				}
			]
		},
		{
			title: 'Leadership',
			label: '04 / LEADERSHIP',
			icon: 'users',
			skills: [
				{
					name: 'Software Architecture',
					level: 'Advanced',
					description: 'Designing reliable and scalable software systems'
				},
				{
					name: 'Project Management',
					level: 'Advanced',
					description: 'Agile delivery & technical project leadership'
				},
				{
					name: 'Technical Leadership',
					level: 'Advanced',
					description: 'Leading engineering teams and development lifecycle'
				}
			]
		}
	];

	const advancedCount = skillGroups
		.flatMap((group) => group.skills)
		.filter((skill) => skill.level === 'Advanced').length;

	const totalSkills = skillGroups.flatMap((group) => group.skills).length;
</script>

<section id="skills" class="relative overflow-hidden py-24 sm:py-32">
	<!-- Decorative background geometry -->
	<div
		class="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full border border-[var(--secondary-color)]/10"
	></div>

	<div
		class="pointer-events-none absolute -right-20 top-40 h-56 w-56 rounded-full border border-[var(--secondary-color)]/10"
	></div>

	<div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
		<!-- Section heading -->
		<div class="mb-16 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
			<div>
				<div class="mb-5 flex items-center gap-3">
					<span class="h-px w-10 bg-[var(--secondary-color)]"></span>

					<span
						class="text-xs font-semibold tracking-[0.25em] text-[var(--secondary-color)] uppercase"
					>
						Expertise
					</span>
				</div>

				<h2
					class="max-w-3xl text-4xl font-bold tracking-tight text-[var(--neutral-color)] sm:text-5xl lg:text-6xl"
				>
					Skills &
					<span class="text-[var(--secondary-color)]">Technologies.</span>
				</h2>

				<p
					class="mt-6 max-w-2xl text-sm leading-7 text-[var(--neutral-color)]/55 sm:text-base"
				>
					A decade of engineering experience across backend development,
					distributed systems, infrastructure, and software architecture.
				</p>
			</div>

			<!-- Small statistics block -->
			<div class="flex gap-8 border-l border-[var(--neutral-color)]/10 pl-6 lg:pb-1">
				<div>
					<div class="text-3xl font-bold text-[var(--neutral-color)]">
						{totalSkills}<span class="text-[var(--secondary-color)]">+</span>
					</div>

					<div class="mt-1 text-[10px] tracking-[0.2em] text-[var(--neutral-color)]/40 uppercase">
						Technologies
					</div>
				</div>

				<div>
					<div class="text-3xl font-bold text-[var(--neutral-color)]">
						{advancedCount}<span class="text-[var(--secondary-color)]">+</span>
					</div>

					<div class="mt-1 text-[10px] tracking-[0.2em] text-[var(--neutral-color)]/40 uppercase">
						Advanced
					</div>
				</div>
			</div>
		</div>

		<!-- Skill groups -->
		<div class="grid gap-px overflow-hidden rounded-2xl border border-[var(--neutral-color)]/10 bg-[var(--neutral-color)]/10 md:grid-cols-2">
			{#each skillGroups as group, groupIndex}
				<article
					class="group relative bg-[var(--primary-color)] p-7 transition-colors duration-300 hover:bg-[var(--accent-color)]/20 sm:p-8 lg:p-10"
				>
					<!-- Hover accent -->
					<div
						class="absolute inset-y-0 left-0 w-0.5 origin-bottom scale-y-0 bg-[var(--secondary-color)] transition-transform duration-300 group-hover:scale-y-100"
					></div>

					<div class="mb-8 flex items-start justify-between">
						<div class="flex items-center gap-4">
							<div
								class="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--neutral-color)]/10 bg-[var(--neutral-color)]/5 text-[var(--secondary-color)]"
							>
								{#if group.icon === 'code'}
									<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
										<path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" stroke-linecap="round" stroke-linejoin="round" />
									</svg>
								{:else if group.icon === 'server'}
									<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
										<rect x="3" y="4" width="18" height="6" rx="1.5" />
										<rect x="3" y="14" width="18" height="6" rx="1.5" />
										<path d="M7 7h.01M7 17h.01" stroke-linecap="round" />
									</svg>
								{:else if group.icon === 'layers'}
									<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
										<path d="m12 3 9 5-9 5-9-5 9-5Z" />
										<path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
									</svg>
								{:else}
									<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.7">
										<circle cx="9" cy="8" r="3" />
										<path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
										<path d="M16 4.5a3 3 0 0 1 0 7M18 14c1.8.7 3 2.4 3 4.5" />
									</svg>
								{/if}
							</div>

							<div>
								<p class="mb-1 text-[9px] font-semibold tracking-[0.2em] text-[var(--secondary-color)]">
									{group.label}
								</p>

								<h3 class="text-xl font-semibold text-[var(--neutral-color)]">
									{group.title}
								</h3>
							</div>
						</div>

						<span class="font-mono text-xs text-[var(--neutral-color)]/20">
							0{groupIndex + 1}
						</span>
					</div>

					<div class="space-y-1">
						{#each group.skills as skill}
							<div
								class="group/skill rounded-xl px-3 py-3 transition-colors hover:bg-[var(--neutral-color)]/5"
							>
								<div class="flex items-center justify-between gap-4">
									<div class="min-w-0">
										<div class="flex items-center gap-2">
											<span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--secondary-color)]"></span>

											<span
												class="text-sm font-medium text-[var(--neutral-color)] transition-colors group-hover/skill:text-white"
											>
												{skill.name}
											</span>
										</div>

										<p class="mt-1 ml-3.5 text-xs text-[var(--neutral-color)]/35">
											{skill.description}
										</p>
									</div>

									<span
										class={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-semibold tracking-wider uppercase ${
											skill.level === 'Advanced'
												? 'border-[var(--secondary-color)]/30 bg-[var(--secondary-color)]/10 text-[var(--secondary-color)]'
												: 'border-[var(--neutral-color)]/10 text-[var(--neutral-color)]/40'
										}`}
									>
										{skill.level}
									</span>
								</div>
							</div>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>