import { defineMDSveXConfig as defineConfig } from 'mdsvex';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import { createHighlighter } from 'shiki';

const highlighter = await createHighlighter({
	themes: ['github-dark'],
	langs: [
		'bash',
		'css',
		'html',
		'javascript',
		'json',
		'markdown',
		'shell',
		'svelte',
		'typescript',
		'yaml'
	]
});

/** @type {import('mdsvex').MdsvexOptions} */
export default defineConfig({
	extensions: ['.md'],
	rehypePlugins: [
		rehypeSlug,
		[
			rehypeAutolinkHeadings,
			{
				behavior: 'wrap',
				properties: { className: ['heading-anchor'] }
			}
		]
	],
	highlight: {
		highlighter: (code, lang = 'text') => {
			const resolvedLang = highlighter.getLoadedLanguages().includes(lang) ? lang : 'text';
			const html = highlighter.codeToHtml(code, { lang: resolvedLang, theme: 'github-dark' });
			return `{@html ${JSON.stringify(html)}}`;
		}
	}
});
