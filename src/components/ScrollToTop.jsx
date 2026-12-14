// Runs on every page change:
// - Back/forward (browser button or the project page's back link): restore where the reader was scrolled.
// - New page with a #hash: scroll to that section.
// - Any other new page: start at the top.
// It also remembers the previous page, so a project page can say "Back to projects/home/experience".
import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const scrollPositions = {}; // location.key -> scrollY
const visited = { previous: null, current: null }; // pathnames inside the site

// The page the reader came from (inside the site), or null if they landed here directly.
export const getPreviousPath = (ownPath) => {
	const own = ownPath.length > 1 ? ownPath.replace(/\/$/, '') : ownPath;
	return visited.current && visited.current !== own ? visited.current : visited.previous;
};

// Keep trying briefly while the page fills in (images, data), then give up.
const retry = (attempt) => {
	let tries = 0;
	const timer = setInterval(() => {
		if (attempt() || ++tries > 40) clearInterval(timer);
	}, 50);
	return () => clearInterval(timer);
};

const ScrollToTop = () => {
	const location = useLocation();
	const navigationType = useNavigationType();
	const { pathname, hash, key } = location;

	useEffect(() => {
		if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
	}, []);

	// Remember the scroll position of the page being read.
	useEffect(() => {
		const save = () => {
			scrollPositions[key] = window.scrollY;
		};
		window.addEventListener('scroll', save, { passive: true });
		return () => window.removeEventListener('scroll', save);
	}, [key]);

	useEffect(() => {
		// Pre-rendered pages load with a trailing slash (/projects/), so compare without it.
		const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
		if (visited.current !== path) {
			visited.previous = visited.current;
			visited.current = path;
		}

		const saved = scrollPositions[key];
		if (navigationType === 'POP' && saved !== undefined) {
			return retry(() => {
				window.scrollTo({ top: saved, behavior: 'auto' });
				return Math.abs(window.scrollY - saved) < 2;
			});
		}
		if (hash) {
			// Images above the section can load after the jump and push it down,
			// so keep it in place for a moment, until the reader scrolls themselves.
			let userScrolled = false;
			const stop = () => {
				userScrolled = true;
			};
			const events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
			events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
			let started = 0;
			let tries = 0;
			const timer = setInterval(() => {
				const el = document.getElementById(decodeURIComponent(hash.slice(1)));
				tries += 1;
				if (el && !userScrolled) {
					const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
					const drift = el.getBoundingClientRect().top - offset;
					if (!started) {
						started = tries;
						el.scrollIntoView({ behavior: 'smooth', block: 'start' });
					} else if (tries - started > 8 && Math.abs(drift) > 4) {
						el.scrollIntoView({ behavior: 'auto', block: 'start' });
					}
				}
				if (userScrolled || tries > 60) clearInterval(timer);
			}, 50);
			return () => {
				clearInterval(timer);
				events.forEach((e) => window.removeEventListener(e, stop));
			};
		}
		window.scrollTo({ top: 0, behavior: 'auto' });
		return undefined;
	}, [pathname, hash, key, navigationType]);

	return null;
};

export default ScrollToTop;
