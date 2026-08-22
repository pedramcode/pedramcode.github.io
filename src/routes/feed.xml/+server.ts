import { getAllPosts } from '$lib/blog/posts';
import { SITE_NAME, SITE_URL } from '$lib/blog/constants';
import { absoluteUrl } from '$lib/blog/utils';

export const prerender = true;

export function GET() {
	const posts = getAllPosts();

	const items = posts
		.map(
			(post) => `
		<item>
			<title><![CDATA[${post.title}]]></title>
			<link>${absoluteUrl(`/blog/${post.slug}`)}</link>
			<guid isPermaLink="true">${absoluteUrl(`/blog/${post.slug}`)}</guid>
			<pubDate>${new Date(`${post.date}T00:00:00`).toUTCString()}</pubDate>
			<description><![CDATA[${post.excerpt}]]></description>
		</item>`
		)
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
	<channel>
		<title>${SITE_NAME} Blog</title>
		<link>${SITE_URL}/blog</link>
		<description>Articles on software engineering, architecture, and web development.</description>
		<language>en-us</language>
		<lastBuildDate>${posts.length ? new Date(`${posts[0].date}T00:00:00`).toUTCString() : new Date().toUTCString()}</lastBuildDate>
		${items}
	</channel>
</rss>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}
