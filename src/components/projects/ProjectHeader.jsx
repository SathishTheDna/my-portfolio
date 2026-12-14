import { useContext, useState } from 'react';
import { FiArrowLeft, FiBriefcase, FiCalendar } from 'react-icons/fi';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getPreviousPath } from '../ScrollToTop';
import { findProjectOrigins } from '../../data/experience';
import SingleProjectContext from '../../context/SingleProjectContext';

// Where the back link goes depends on where the reader came from.
// Came from one of these pages: go back there (keeping the scroll position).
// Landed directly (Google, LinkedIn, a shared link) or came from another project: open the full list.
const backTargets = {
	'/projects': 'Back to projects',
	'/': 'Back to home',
	'/experience': 'Back to experience',
};

const backClass = 'inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white';

const ProjectSingleHeader = () => {
	const { singleProjectData } = useContext(SingleProjectContext);
	const { title, timeline, tags } = singleProjectData.ProjectHeader;
	const origins = findProjectOrigins(singleProjectData.ProjectId);
	const tagList = tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [];
	const { pathname } = useLocation();
	const navigate = useNavigate();
	const [backLabel] = useState(() => backTargets[getPreviousPath(pathname)]);

	return (
		<header className="animate-fade-up">
			{backLabel ? (
				<button type="button" onClick={() => navigate(-1)} className={backClass}>
					<FiArrowLeft aria-hidden="true" /> {backLabel}
				</button>
			) : (
				<Link to="/projects" className={backClass}>
					<FiArrowLeft aria-hidden="true" /> All projects
				</Link>
			)}

			<h1 className="mt-6 max-w-4xl text-3xl sm:text-5xl font-semibold leading-tight tracking-tight text-slate-50">
				{title}
			</h1>

			<div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-base text-slate-300">
				<span className="inline-flex items-center gap-2">
					<FiCalendar className="text-slate-500" aria-hidden="true" />
					{timeline}
				</span>
				{origins.length > 0 && (
					<span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
						<FiBriefcase className="text-slate-500" aria-hidden="true" />
						{origins.map((origin, i) => (
							<span key={origin.anchor + origin.label}>
								{i > 0 && <span className="mr-2 text-slate-600">·</span>}
								<Link
									to={`/experience#${origin.anchor}`}
									className="underline decoration-indigo-400/50 underline-offset-4 hover:text-white hover:decoration-indigo-300"
								>
									{origin.label}
								</Link>
							</span>
						))}
					</span>
				)}
				{tagList.length > 0 && (
					<span className="flex flex-wrap gap-1.5">
						{tagList.map((tag) => (
							<span
								key={tag}
								className="rounded-md bg-indigo-400/10 px-2 py-0.5 text-xs font-medium text-indigo-200 ring-1 ring-inset ring-indigo-400/20"
							>
								{tag}
							</span>
						))}
					</span>
				)}
			</div>
		</header>
	);
};

export default ProjectSingleHeader;
