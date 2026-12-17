import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';
import { Container } from '../ui';

// Every menu item is a page, so a click always opens a page (never scrolls within one).
// Home holds the overview (About, Work Experience, Education, Languages, Featured Projects, Skills).
// The Experience and Projects pages hold the depth.
const navItems = [
	{ label: 'Home', to: '/', end: true },
	{ label: 'Experience', to: '/experience' },
	{ label: 'Projects', to: '/projects' },
];

const linkClass = (active) =>
	`rounded-lg px-3 py-2 text-[0.95rem] font-medium transition duration-200 ${
		active ? 'text-white bg-white/[0.07]' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
	}`;

// NavLink keeps Projects highlighted on a single project page too (/projects/...).
const NavItem = ({ item, onClick }) => (
	<NavLink to={item.to} end={item.end} onClick={onClick} className={({ isActive }) => linkClass(isActive)}>
		{item.label}
	</NavLink>
);

const AppHeader = () => {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const { pathname } = useLocation();

	useEffect(() => setOpen(false), [pathname]);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 z-40 transition duration-300 ${
				scrolled || open
					? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl'
					: 'border-b border-transparent'
			}`}
		>
			<Container className="flex h-16 sm:h-[4.5rem] items-center justify-between">
				<Link to="/" className="group flex items-center gap-3" aria-label={`${profile.name}, home`}>
					{/* Same as the browser tab icon: an orange S on a navy square, a little lighter than the page. */}
					<span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-800 text-xl font-semibold leading-none text-orange-500">
						S
					</span>
					<span className="hidden sm:block text-[1.05rem] font-semibold tracking-tight text-slate-100 group-hover:text-white">
						{profile.name}
					</span>
				</Link>

				<nav aria-label="Main" className="hidden md:flex items-center gap-1">
					{navItems.map((item) => (
						<NavItem key={item.label} item={item} />
					))}
				</nav>

				<button
					type="button"
					onClick={() => setOpen((v) => !v)}
					className="md:hidden rounded-lg p-2 text-slate-200 hover:bg-white/[0.06]"
					aria-label={open ? 'Close menu' : 'Open menu'}
					aria-expanded={open}
				>
					{open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
				</button>
			</Container>

			{open && (
				<nav aria-label="Main" className="md:hidden border-t border-white/10">
					<Container className="flex flex-col gap-1 py-3">
						{navItems.map((item) => (
							<NavItem key={item.label} item={item} onClick={() => setOpen(false)} />
						))}
					</Container>
				</nav>
			)}
		</header>
	);
};

export default AppHeader;
