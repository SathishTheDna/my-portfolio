import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../../data/profile';
import { Container } from '../ui';

// Home sections are linked with a hash; Projects and Experience are their own pages.
const navItems = [
	{ label: 'About', to: '/#about' },
	{ label: 'Experience', to: '/experience', page: true },
	{ label: 'Projects', to: '/projects', page: true },
	{ label: 'Skills', to: '/#skills' },
];

const linkClass = (active) =>
	`rounded-lg px-3 py-2 text-[0.95rem] font-medium transition duration-200 ${
		active ? 'text-white bg-white/[0.07]' : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
	}`;

const NavItem = ({ item, onClick }) =>
	item.page ? (
		<NavLink to={item.to} onClick={onClick} className={({ isActive }) => linkClass(isActive)}>
			{item.label}
		</NavLink>
	) : (
		<Link to={item.to} onClick={onClick} className={linkClass(false)}>
			{item.label}
		</Link>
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
					<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-[0.95rem] font-bold text-white shadow-lg shadow-indigo-500/30">
						SR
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
