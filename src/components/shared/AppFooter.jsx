import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { contactLinks, profile } from '../../data/profile';
import { Container } from '../ui';

const icons = { linkedin: FiLinkedin, github: FiGithub, email: FiMail };

// Month the site content was last updated.
const LAST_UPDATED = 'December 2026';

const AppFooter = () => (
	<footer className="mt-10 border-t border-white/10">
		<Container className="flex flex-col items-center gap-5 py-8 text-sm text-slate-500 sm:flex-row sm:justify-between">
			<p>
				Copyright © {new Date().getFullYear()}{' '}
				<a
					href="https://www.linkedin.com/in/sathish-raja-bommannan/"
					target="_blank"
					rel="noopener noreferrer"
					className="text-slate-300 hover:text-white"
				>
					{profile.name}
				</a>
			</p>

			<ul className="flex items-center gap-1">
				{contactLinks.map((link) => {
					const Icon = icons[link.id];
					const external = !link.url.startsWith('mailto:');
					return (
						<li key={link.id}>
							<a
								href={link.url}
								aria-label={link.label}
								title={link.label}
								{...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
								className="block rounded-lg p-2.5 text-slate-400 transition hover:bg-white/[0.06] hover:text-white"
							>
								<Icon className="h-5 w-5" />
							</a>
						</li>
					);
				})}
			</ul>

			<p>
				Last Updated: <span className="text-slate-300">{LAST_UPDATED}</span>
			</p>
		</Container>
	</footer>
);

export default AppFooter;
