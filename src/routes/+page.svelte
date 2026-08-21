<script lang="ts">
	import Header from '$lib/components/layout/header.svelte';
	import Quote from '$lib/components/layout/quote.svelte';
	import logo from '$lib/assets/logo.png';

	const siteUrl = 'https://pedramcode.github.io';
	const title = 'Pedram Dehghanpour — Software Engineer & Architect';
	const description =
		'Pedram Dehghanpour is a senior full-stack software engineer, software architect, mentor, and teacher focused on building reliable software and meaningful products.';
</script>

<svelte:head>
	<title>{title}</title>

	<meta name="description" content={description} />
	<meta name="author" content="Pedram Dehghanpour" />
	<meta name="robots" content="index, follow" />

	<link rel="canonical" href={siteUrl} />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content="Pedram Dehghanpour" />
	<meta property="og:locale" content="en_US" />

	<!-- Your logo -->
	<meta property="og:image" content={logo} />
	<meta
		property="og:image:alt"
		content="Pedram Dehghanpour logo"
	/>

	<!-- Twitter / X -->
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={logo} />

	<!-- Structured data -->
	<script type="application/ld+json">
		{JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Pedram Dehghanpour',
			url: siteUrl,
			jobTitle: 'Software Engineer',
			description,
			knowsAbout: [
				'Software Engineering',
				'Full-Stack Development',
				'Software Architecture',
				'Web Development',
				'Technical Leadership',
				'Software Mentoring'
			]
		})}
	</script>
</svelte:head>

<main>
	<Header />
	<Quote />
</main>