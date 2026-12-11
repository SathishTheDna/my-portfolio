// Sets the page title, description, canonical URL and social preview tags for each page.
// The build's pre-render step saves these into each page's HTML, so search engines see them.
import { useEffect } from 'react';
import { profile } from '../data/profile';

const setMeta = (attr, key, content) => {
	let el = document.head.querySelector(`meta[${attr}="${key}"]`);
	if (!el) {
		el = document.createElement('meta');
		el.setAttribute(attr, key);
		document.head.appendChild(el);
	}
	el.setAttribute('content', content);
};

const setCanonical = (href) => {
	let el = document.head.querySelector('link[rel="canonical"]');
	if (!el) {
		el = document.createElement('link');
		el.setAttribute('rel', 'canonical');
		document.head.appendChild(el);
	}
	el.setAttribute('href', href);
};

// Trims text to a search-friendly length without cutting a word in half.
export const toDescription = (text, max = 160) => {
	if (!text || text.length <= max) return text;
	const cut = text.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

// path is relative to the site root, e.g. '' for Home or 'projects/jarvis'.
const usePageMeta = ({ title, description, path = '' }) => {
	useEffect(() => {
		const fullTitle = title ? `${title} | ${profile.name}` : `${profile.name} | ${profile.title}`;
		const url = `${profile.siteUrl}/${path ? `${path}/` : ''}`;
		document.title = fullTitle;
		setMeta('name', 'description', description);
		setMeta('property', 'og:title', fullTitle);
		setMeta('property', 'og:description', description);
		setMeta('property', 'og:url', url);
		setMeta('name', 'twitter:title', fullTitle);
		setMeta('name', 'twitter:description', description);
		setCanonical(url);
	}, [title, description, path]);
};

export default usePageMeta;
