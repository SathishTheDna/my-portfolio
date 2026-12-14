/*
 * Pre-renders every page of the built site into static HTML, then writes sitemap.xml.
 *
 * Why: GitHub Pages serves only real files. Without this, every page except Home returns
 * "404 Not Found", so search engines skip them, and crawlers that don't run JavaScript see
 * an empty page. After this step, each page (Home, Projects, Experience and every project)
 * is a real HTML file with its own title, description and full text.
 *
 * How: the app's own components are rendered to HTML in Node (no browser needed). Source
 * files are compiled on the fly with Babel; image imports resolve to the built file URLs.
 * Runs automatically after `npm run build` (the "postbuild" script).
 */
const fs = require('fs');
const path = require('path');
const Module = require('module');
const babel = require('@babel/core');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const BUILD_DIR = path.join(ROOT, 'build');
const BASE_PATH = '/my-portfolio';

process.env.NODE_ENV = 'production';

// --- Let Node load the app's source: JSX, ES modules, and asset imports -------------------

const manifest = JSON.parse(fs.readFileSync(path.join(BUILD_DIR, 'asset-manifest.json'), 'utf8')).files;
// Images under 10 KB are inlined by the build as data URLs (CRA's IMAGE_INLINE_SIZE_LIMIT),
// so they have no built file: inline them the same way here.
const INLINE_LIMIT = 10000;
const mimeTypes = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' };
const assetUrl = (file) => {
	const url = manifest[`static/media/${path.basename(file)}`];
	if (url) return url;
	const mime = mimeTypes[path.extname(file).toLowerCase()];
	if (mime && fs.statSync(file).size < INLINE_LIMIT) {
		return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
	}
	throw new Error(`No built file found for ${path.relative(ROOT, file)}`);
};

const compile = (module, filename) => {
	const { code } = babel.transformSync(fs.readFileSync(filename, 'utf8'), {
		filename,
		babelrc: false,
		configFile: false,
		presets: [
			[require.resolve('@babel/preset-env'), { targets: { node: 'current' }, modules: 'commonjs' }],
			[require.resolve('@babel/preset-react'), { runtime: 'automatic' }],
		],
	});
	module._compile(code, filename);
};
const originalJs = Module._extensions['.js'];
Module._extensions['.js'] = (module, filename) =>
	filename.startsWith(SRC) ? compile(module, filename) : originalJs(module, filename);
Module._extensions['.jsx'] = compile;

['.png', '.jpg', '.jpeg', '.webp', '.gif'].forEach((ext) => {
	Module._extensions[ext] = (module, filename) => {
		module.exports = assetUrl(filename);
	};
});
// SVG icons render as images in the browser; in the static HTML they are left out.
Module._extensions['.svg'] = (module, filename) => {
	module.exports = { __esModule: true, default: assetUrl(filename), ReactComponent: () => null };
};
Module._extensions['.css'] = () => {};

// --- Render ---------------------------------------------------------------------------------

const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom/server');
const { AppLayout } = require(path.join(SRC, 'App.js'));
const { profile } = require(path.join(SRC, 'data', 'profile.js'));
const seo = require(path.join(SRC, 'data', 'seo.js'));
const { projectsData: projectDetails } = require(path.join(SRC, 'data', 'projectsDatas.js'));
const { projectsData: projectCards } = require(path.join(SRC, 'data', 'projects.js'));
const { toDescription } = require(path.join(SRC, 'hooks', 'usePageMeta.js'));

// Same titles and descriptions the pages set for themselves (see usePageMeta).
const pageMeta = (route) => {
	if (route === '') return { title: null, description: seo.SITE_DESCRIPTION };
	if (route === 'projects') return { title: 'Projects', description: seo.PROJECTS_DESCRIPTION };
	if (route === 'experience') return { title: 'Experience', description: seo.EXPERIENCE_DESCRIPTION };
	const project = projectDetails.find((p) => `projects/${p.ProjectId}` === route);
	return {
		title: project.ProjectHeader.title,
		description: toDescription(project.ProjectInfo.ObjectivesDetails),
	};
};

const escapeAttr = (text) =>
	text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const setTag = (html, pattern, replacement, label) => {
	if (!pattern.test(html)) throw new Error(`index.html is missing the ${label} tag`);
	return html.replace(pattern, () => replacement);
};

const renderPage = (shell, route) => {
	const { title, description } = pageMeta(route);
	const fullTitle = title ? `${title} | ${profile.name}` : `${profile.name} | ${profile.title}`;
	const url = `${profile.siteUrl}/${route ? `${route}/` : ''}`;
	const t = escapeAttr(fullTitle);
	const d = escapeAttr(description);

	const body = renderToString(
		React.createElement(
			StaticRouter,
			{ location: `${BASE_PATH}/${route}`, basename: BASE_PATH },
			React.createElement(AppLayout)
		)
	);

	const tags = [
		[/<title>[^<]*<\/title>/, `<title>${t}</title>`, 'title'],
		[/<meta name="description" content="[^"]*"\/?>/, `<meta name="description" content="${d}"/>`, 'description'],
		[/<link rel="canonical" href="[^"]*"\/?>/, `<link rel="canonical" href="${url}"/>`, 'canonical'],
		[/<meta property="og:title" content="[^"]*"\/?>/, `<meta property="og:title" content="${t}"/>`, 'og:title'],
		[/<meta property="og:description" content="[^"]*"\/?>/, `<meta property="og:description" content="${d}"/>`, 'og:description'],
		[/<meta property="og:url" content="[^"]*"\/?>/, `<meta property="og:url" content="${url}"/>`, 'og:url'],
		[/<meta name="twitter:title" content="[^"]*"\/?>/, `<meta name="twitter:title" content="${t}"/>`, 'twitter:title'],
		[/<meta name="twitter:description" content="[^"]*"\/?>/, `<meta name="twitter:description" content="${d}"/>`, 'twitter:description'],
		[/<div id="root"><\/div>/, `<div id="root">${body}</div>`, 'root'],
	];
	const html = tags.reduce((acc, [pattern, replacement, label]) => setTag(acc, pattern, replacement, label), shell);
	return { html, fullTitle };
};

const main = () => {
	const shell = fs.readFileSync(path.join(BUILD_DIR, 'index.html'), 'utf8');
	if (!shell.includes('<div id="root"></div>')) {
		throw new Error('build/index.html is already pre-rendered. Run "npm run build" again.');
	}

	const routes = ['', 'projects', 'experience', ...projectCards.map((p) => `projects/${p.id}`)];
	const titles = new Set();

	routes.forEach((route) => {
		const { html, fullTitle } = renderPage(shell, route);
		if (titles.has(fullTitle)) throw new Error(`Duplicate page title "${fullTitle}"`);
		if (!html.includes('<h1')) throw new Error(`/${route} rendered without a heading`);
		titles.add(fullTitle);
		const outDir = path.join(BUILD_DIR, route);
		fs.mkdirSync(outDir, { recursive: true });
		fs.writeFileSync(path.join(outDir, 'index.html'), html);
	});

	const today = new Date().toISOString().slice(0, 10);
	const sitemap = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...routes.map(
			(route) => `  <url><loc>${profile.siteUrl}/${route ? `${route}/` : ''}</loc><lastmod>${today}</lastmod></url>`
		),
		'</urlset>',
		'',
	].join('\n');
	fs.writeFileSync(path.join(BUILD_DIR, 'sitemap.xml'), sitemap);
	console.log(`Pre-rendered ${routes.length} pages and wrote sitemap.xml.`);
};

try {
	main();
} catch (err) {
	console.error(`Pre-render failed: ${err.stack || err.message}`);
	process.exit(1);
}
