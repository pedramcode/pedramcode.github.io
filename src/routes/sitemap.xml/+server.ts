import { getAllPosts, getBlogPageEntries } from '$lib/blog/posts';
import { SITE_URL } from '$lib/blog/constants';

export const prerender = true;

export function GET() {
	const staticRoutes = ['', '/skills', '/experience', '/contact', '/blog'];
	const posts = getAllPosts();
	const blogPages = getBlogPageEntries().map((entry) => `/blog/page/${entry.page}`);
	const postRoutes = posts.map((post) => `/blog/${post.slug}`);

	const urls = [...staticRoutes, ...blogPages, ...postRoutes];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map((path) => {
		const loc = `${SITE_URL}${path || '/'}`;
		const lastmod =
			path.startsWith('/blog/') && path !== '/blog'
				? posts.find((post) => `/blog/${post.slug}` === path)?.date
				: undefined;

		return `	<url>
		<loc>${loc}</loc>${lastmod ? `\n\t\t<lastmod>${lastmod}</lastmod>` : ''}
	</url>`;
	})
	.join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
}
