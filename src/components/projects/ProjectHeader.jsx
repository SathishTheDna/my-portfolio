import { useContext } from 'react';
import { FiArrowLeft, FiBriefcase, FiCalendar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { findProjectOrigins } from '../../data/experience';
import SingleProjectContext from '../../context/SingleProjectContext';

const ProjectSingleHeader = () => {
	const { singleProjectData } = useContext(SingleProjectContext);
	const { title, timeline, tags } = singleProjectData.ProjectHeader;
	const origins = findProjectOrigins(singleProjectData.ProjectId);
	const tagList = tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [];

	return (
		<header className="animate-fade-up">
			<Link
				to="/projects"
				className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
			>
				<FiArrowLeft aria-hidden="true" /> All projects
			</Link>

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
