import { SITE_URL } from './constants';

export function slugify(text: string): string {
	return text
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');
}

export function calculateReadingTime(content: string, provided?: number): number {
	if (provided && provided > 0) return provided;

	const words = content
		.replace(/```[\s\S]*?```/g, '')
		.replace(/[#>*_\[\]()!`~-]/g, '')
		.split(/\s+/)
		.filter(Boolean).length;

	return Math.max(1, Math.ceil(words / 200));
}

export function extractHeadings(markdown: string) {
	const headings: { level: number; text: string; id: string }[] = [];
	const regex = /^(#{2,3})\s+(.+)$/gm;

	for (const match of markdown.matchAll(regex)) {
		const level = match[1].length;
		const text = match[2].replace(/\s*\{#.+\}\s*$/, '').trim();
		headings.push({ level, text, id: slugify(text) });
	}

	return headings;
}

export function formatDate(date: string): string {
	return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
}

export function absoluteUrl(path: string): string {
	if (path.startsWith('http')) return path;
	return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
