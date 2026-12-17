// Shared building blocks for the site's layout and look.
import { Link } from 'react-router-dom';

// Heading with an icon badge. Every Home section and every part of the Experience page uses it,
// so all section titles look the same across the site.
export const IconHeading = ({ icon, className = 'mb-8', children }) => (
	<h2 className={`flex items-center gap-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50 ${className}`}>
		<span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-200 ring-1 ring-inset ring-indigo-400/30">
			{icon}
		</span>
		{children}
	</h2>
);

// Square company/university logo (white tile). Decorative: the name is always written next to it.
export const OrgLogo = ({ src, size = 'h-11 w-11', className = '' }) =>
	src ? (
		<img
			src={src}
			alt=""
			width="160"
			height="160"
			loading="lazy"
			className={`${size} shrink-0 rounded-lg bg-white object-contain ring-1 ring-white/15 ${className}`}
		/>
	) : null;

// Page-width wrapper used by every section.
export const Container = ({ className = '', children }) => (
	<div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

// A titled page section: icon heading on the left, optional link (e.g. "All 25 projects") on the right.
export const Section = ({ id, icon, title, action, className = '', children }) => (
	<section id={id} className={`scroll-mt-20 py-12 sm:py-16 ${className}`}>
		<Container>
			{title && (
				<div className="mb-8 flex flex-wrap items-center justify-between gap-4">
					<IconHeading icon={icon} className="">
						{title}
					</IconHeading>
					{action}
				</div>
			)}
			{children}
		</Container>
	</section>
);

// Surface for grouped content.
export const Card = ({ as: Tag = 'div', className = '', children, ...props }) => (
	<Tag
		className={`rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset] ${className}`}
		{...props}
	>
		{children}
	</Tag>
);

export const Chip = ({ children, icon, className = '' }) => (
	<span
		className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-slate-300 ${className}`}
	>
		{icon && <span className="skill-chip-icon text-base text-slate-400 shrink-0">{icon}</span>}
		{children}
	</span>
);

const buttonStyles = {
	primary:
		'border border-dusty-400/30 bg-dusty-600/40 text-white hover:border-dusty-400/50 hover:bg-dusty-600/60',
	secondary:
		'border border-white/15 bg-white/[0.04] text-slate-100 hover:border-white/30 hover:bg-white/[0.08]',
	ghost: 'text-slate-300 hover:text-white hover:bg-white/[0.06]',
};

// A link styled as a button. Internal paths use the router; others open in a new tab.
export const ButtonLink = ({ to, href, variant = 'primary', className = '', children, ...props }) => {
	const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm sm:text-base font-medium transition duration-200 ${buttonStyles[variant]} ${className}`;
	if (to) {
		return (
			<Link to={to} className={classes} {...props}>
				{children}
			</Link>
		);
	}
	const external = href && !href.startsWith('mailto:');
	return (
		<a
			href={href}
			className={classes}
			{...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
			{...props}
		>
			{children}
		</a>
	);
};

// "View all" style text link with an arrow.
// Small grey pill for a role's employment type (Full-time / Part-time).
export const TypeBadge = ({ children }) =>
	children ? (
		<span className="whitespace-nowrap rounded-full bg-white/5 px-2 py-0.5 text-xs font-medium text-slate-400 ring-1 ring-white/10">
			{children}
		</span>
	) : null;

export const ArrowLink = ({ to, children }) => (
	<Link
		to={to}
		className="group inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-indigo-300 hover:text-indigo-200"
	>
		{children}
		<span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
			→
		</span>
	</Link>
);
