// Education card for the Home page: the same row layout as Work Experience.
// Left: logo, university and location. Right: degree with grade below, dates on the far right.
// The thesis, summary and linked projects are on the Experience page ("Thesis and projects" link).
import { Link } from 'react-router-dom';
import { educationData, formatDuration, formatRange } from '../../data/experience';
import { OrgLogo } from '../ui';

const Education = () => (
	<ol className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
		{educationData.map((edu) => (
			<li key={edu.id}>
				<Link
					to={`/experience#${edu.id}`}
					className="group grid gap-x-6 gap-y-3 px-5 py-4 sm:px-6 sm:py-5 transition duration-200 hover:bg-white/[0.04] sm:grid-cols-[20rem_1fr]"
				>
					<div className="flex items-start gap-4">
						<OrgLogo src={edu.logo} />
						<div>
							<p className="text-lg font-semibold text-slate-50 group-hover:text-white">{edu.school}</p>
							<p className="mt-0.5 text-sm text-slate-400">{edu.location}</p>
						</div>
					</div>
					<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
						<div>
							<p className="font-medium text-slate-200">{edu.degree}</p>
							{edu.grade && <p className="mt-0.5 text-sm text-slate-400">{edu.grade}</p>}
						</div>
						<span className="text-sm tabular-nums text-slate-400">
							{edu.type && `${edu.type}: `}{formatRange(edu.start, edu.end)} · {formatDuration(edu.start, edu.end)}
						</span>
					</div>
				</Link>
			</li>
		))}
	</ol>
);

export default Education;
