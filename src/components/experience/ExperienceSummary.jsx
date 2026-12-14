// Compact work-experience list for the Home page's Work Experience section. Full details live on the Experience page.
import { Link } from 'react-router-dom';
import { experienceData, formatDuration, formatRange } from '../../data/experience';
import { OrgLogo, TypeBadge } from '../ui';

const ExperienceSummary = () => (
	<ol className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
		{experienceData.map((company) => {
			const current = company.roles.some((role) => !role.end);
			return (
				<li key={company.id}>
					<Link
						to={`/experience#${company.id}`}
						className="group grid gap-x-6 gap-y-3 px-5 py-4 sm:px-6 sm:py-5 transition duration-200 hover:bg-white/[0.04] sm:grid-cols-[20rem_1fr]"
					>
						<div className="flex items-start gap-4">
							<OrgLogo src={company.logo} />
							<div>
								<p className="flex items-center gap-2 text-lg font-semibold text-slate-50 group-hover:text-white">
									{company.company}
									{current && (
										<span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
											Present
										</span>
									)}
								</p>
								<p className="mt-0.5 text-sm text-slate-400">{company.location}</p>
							</div>
						</div>
						<ul className="space-y-2">
							{company.roles.map((role) => (
								<li
									key={role.title + role.start}
									className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
								>
									<span className="flex flex-wrap items-center gap-2">
										<span className="font-medium text-slate-200">{role.title}</span>
										<TypeBadge>{role.type}</TypeBadge>
									</span>
									<span className="text-sm tabular-nums text-slate-400">
										{formatRange(role.start, role.end)} · {formatDuration(role.start, role.end)}
									</span>
								</li>
							))}
						</ul>
					</Link>
				</li>
			);
		})}
	</ol>
);

export default ExperienceSummary;
