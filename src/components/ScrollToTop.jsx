// On every page change: scroll to the linked section (#hash), or to the top of the page.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		if (!hash) {
			window.scrollTo({ top: 0, behavior: 'auto' });
			return undefined;
		}
		// Pages load lazily, so keep trying briefly until the section exists.
		let tries = 0;
		const timer = setInterval(() => {
			const el = document.getElementById(decodeURIComponent(hash.slice(1)));
			if (el || ++tries > 40) {
				clearInterval(timer);
				el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		}, 50);
		return () => clearInterval(timer);
	}, [pathname, hash]);

	return null;
};

export default ScrollToTop;
