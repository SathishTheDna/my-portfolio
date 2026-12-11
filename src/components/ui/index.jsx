// Shared building blocks for the site's layout and look.
import { Link } from 'react-router-dom';

// Page-width wrapper used by every section.
export const Container = ({ className = '', children }) => (
	<div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

// A titled page section. `eyebrow` is the small label above the title.
export const Section = ({ id, eyebrow, title, action, className = '', children }) => (
	<section id={id} className={`py-14 sm:py-20 ${className}`}>
		<Container>
			{(title || eyebrow) && (
				<div className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
					<div>
						{eyebrow && (
							<p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-indigo-300/90">
								{eyebrow}
							</p>
						)}
						{title && (
							<h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight text-slate-50">
								{title}
							</h2>
						)}
					</div>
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
		'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400',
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
