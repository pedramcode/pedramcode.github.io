#!/usr/bin/env node

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const POSTS_DIR = join(ROOT, 'src/content/posts');
const DEFAULT_AUTHOR = 'Pedram Dehghanpour';

function printHelp() {
	console.log(`
Usage: npm run new:post -- <slug> [options]

Arguments:
  slug              URL slug for the post (lowercase, hyphen-separated)

Options:
  --title <text>    Post title (default: derived from slug)
  --date <YYYY-MM-DD>  Publication date (default: today)
  --excerpt <text> Post excerpt for SEO (default: placeholder)
  --tags <a,b,c>    Comma-separated tags (default: none)
  --draft           Create as draft (excluded from build until published)
  --help            Show this help message

Examples:
  npm run new:post -- my-new-post
  npm run new:post -- building-with-sveltekit --title "Building with SvelteKit"
  npm run new:post -- api-design-notes --tags backend,architecture --draft
`);
}

function slugify(input) {
	return input
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, '')
		.replace(/[\s_]+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-|-$/g, '');
}

function titleFromSlug(slug) {
	return slug
		.split('-')
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}

function today() {
	return new Date().toISOString().slice(0, 10);
}

function parseArgs(argv) {
	const positional = [];
	const options = {
		title: undefined,
		date: today(),
		excerpt: undefined,
		tags: [],
		draft: false
	};

	for (let index = 0; index < argv.length; index++) {
		const arg = argv[index];

		if (arg === '--help' || arg === '-h') {
			return { help: true };
		}

		if (arg === '--title') {
			options.title = argv[++index];
			continue;
		}

		if (arg === '--date') {
			options.date = argv[++index];
			continue;
		}

		if (arg === '--excerpt') {
			options.excerpt = argv[++index];
			continue;
		}

		if (arg === '--tags') {
			options.tags = (argv[++index] ?? '')
				.split(',')
				.map((tag) => tag.trim())
				.filter(Boolean);
			continue;
		}

		if (arg === '--draft') {
			options.draft = true;
			continue;
		}

		if (arg.startsWith('--')) {
			console.error(`Unknown option: ${arg}`);
			process.exit(1);
		}

		positional.push(arg);
	}

	return { slug: positional[0], options };
}

function validateDate(date) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		console.error(`Invalid date "${date}". Use YYYY-MM-DD format.`);
		process.exit(1);
	}

	const parsed = new Date(`${date}T00:00:00`);

	if (Number.isNaN(parsed.getTime())) {
		console.error(`Invalid date "${date}".`);
		process.exit(1);
	}
}

function formatTags(tags) {
	if (!tags.length) return null;
	return `[${tags.map((tag) => `"${tag}"`).join(', ')}]`;
}

function buildPostContent({ title, date, excerpt, tags, draft }) {
	const tagsLine = formatTags(tags) ? `tags: ${formatTags(tags)}\n` : '';

	return `---
title: "${title.replace(/"/g, '\\"')}"
date: "${date}"
excerpt: "${excerpt.replace(/"/g, '\\"')}"
${tagsLine}author: "${DEFAULT_AUTHOR}"
draft: ${draft}
---

Write your introduction here.

## First section

Add your content below.

## Conclusion

Wrap up the post.
`;
}

const parsed = parseArgs(process.argv.slice(2));

if (parsed.help) {
	printHelp();
	process.exit(0);
}

if (!parsed.slug) {
	console.error('Error: slug is required.\n');
	printHelp();
	process.exit(1);
}

const slug = slugify(parsed.slug);

if (!slug) {
	console.error('Error: slug must contain letters or numbers.');
	process.exit(1);
}

if (slug !== parsed.slug) {
	console.log(`Normalized slug: ${slug}`);
}

const { options } = parsed;
validateDate(options.date);

const title = options.title?.trim() || titleFromSlug(slug);
const excerpt =
	options.excerpt?.trim() ||
	`A short summary of "${title}" for search results and the blog index page.`;

if (!existsSync(POSTS_DIR)) {
	mkdirSync(POSTS_DIR, { recursive: true });
}

const filename = `${options.date}-${slug}.md`;
const filepath = join(POSTS_DIR, filename);

if (existsSync(filepath)) {
	console.error(`Error: post already exists at src/content/posts/${filename}`);
	process.exit(1);
}

const content = buildPostContent({
	title,
	date: options.date,
	excerpt,
	tags: options.tags,
	draft: options.draft
});

writeFileSync(filepath, content, 'utf8');

console.log('Created blog post:');
console.log(`  File:  src/content/posts/${filename}`);
console.log(`  URL:   /blog/${slug}`);
console.log(`  Draft: ${options.draft ? 'yes (set draft: false to publish)' : 'no'}`);
console.log('');
console.log('Next steps:');
console.log('  1. Edit the file and write your content');
console.log('  2. Run npm run dev and open http://localhost:5173/blog/' + slug);
