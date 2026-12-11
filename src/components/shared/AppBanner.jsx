import { MapPinIcon } from '@heroicons/react/24/solid';
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { contactLinks, profile } from '../../data/profile';
import { projectsData } from '../../data/projects';
import profileImage from '../../images/my-pic.png';
import { ButtonLink, Container } from '../ui';

const contactIcons = { linkedin: FiLinkedin, github: FiGithub, email: FiMail };

// Quick facts drawn from the rest of the site.
const stats = [
	{ value: '6+', label: 'years of experience' },
	{ value: String(projectsData.length), label: 'projects' },
	{ value: '1', label: 'research publication' },
];

const [firstName, ...familyParts] = profile.name.split(' ');
const familyName = familyParts.join(' ');

const AppBanner = () => (
	<section className="relative pt-10 sm:pt-16 pb-14 sm:pb-20">
		<Container className="grid items-center gap-8 lg:gap-12 lg:grid-cols-[1.35fr_1fr]">
			<div className="animate-fade-up">
				<p className="text-lg sm:text-xl text-slate-300">{profile.greeting}</p>
				<h1 className="mt-3 text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.05] tracking-tight text-gradient">
					{/* First name on line 1, family name (Raja Bommannan) together on line 2. */}
					<span className="block">{firstName}</span>{' '}
					<span className="block whitespace-nowrap">{familyName}</span>
				</h1>
				<p className="mt-5 text-xl sm:text-2xl font-medium text-slate-200">{profile.title}</p>
				<p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2.5 pr-4 text-base sm:text-lg font-semibold text-slate-100">
					<MapPinIcon className="h-5 w-5 text-red-500" aria-hidden="true" />
					{profile.location}
				</p>

				<div className="mt-8 flex flex-wrap items-center gap-3">
					<ButtonLink to="/projects">
						View projects <FiArrowRight aria-hidden="true" />
					</ButtonLink>
					<ButtonLink to="/experience" variant="secondary">
						Experience
					</ButtonLink>
					<div className="flex items-center gap-1 sm:ml-2">
						{contactLinks.map((link) => {
							const Icon = contactIcons[link.id];
							const external = !link.url.startsWith('mailto:');
							return (
								<a
									key={link.id}
									href={link.url}
									aria-label={link.label}
									title={link.label}
									{...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
									className="rounded-xl p-3 text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
								>
									<Icon className="h-5 w-5" />
								</a>
							);
						})}
					</div>
				</div>

				<ul className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
					{stats.map((stat) => (
						<li key={stat.label}>
							<p className="text-2xl sm:text-3xl font-semibold text-slate-50">{stat.value}</p>
							<p className="mt-1 text-xs sm:text-sm text-slate-400">{stat.label}</p>
						</li>
					))}
				</ul>
			</div>

			<div className="relative order-first mx-0 w-32 sm:w-44 lg:order-none lg:mx-auto lg:w-80 animate-fade-up [animation-delay:150ms]">
				<div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/40 via-cyan-400/20 to-transparent blur-2xl" aria-hidden="true" />
				<div className="relative rounded-[2rem] bg-gradient-to-br from-indigo-400/70 via-white/20 to-cyan-300/60 p-[2px]">
					<img
						src={profileImage}
						alt={profile.name}
						width="360"
						height="360"
						className="block aspect-square w-full rounded-[calc(2rem-2px)] object-cover"
					/>
				</div>
			</div>
		</Container>
	</section>
);

export default AppBanner;
