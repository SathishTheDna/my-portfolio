// A project card: image, title, timeline and tags.
import { Link } from 'react-router-dom';
import { projectsData as projectDetails } from '../../data/projectsDatas';

const detailsById = Object.fromEntries(projectDetails.map((p) => [p.ProjectId, p]));

const ProjectSingle = ({ id, title, image }) => {
	const header = detailsById[id]?.ProjectHeader;
	const tags = header?.tags ? header.tags.split(',').map((t) => t.trim()).filter(Boolean) : [];

	return (
		<Link
			to={`/projects/${id}`}
			aria-label={title}
			className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-indigo-950/50"
		>
			<div className="relative aspect-video overflow-hidden bg-slate-900">
				<img
					src={image}
					alt=""
					loading="lazy"
					className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
				/>
				<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
			</div>
			<div className="flex flex-1 flex-col p-5">
				<h3 className="text-lg font-semibold leading-snug text-slate-50 group-hover:text-white">{title}</h3>
				{header?.timeline && <p className="mt-1.5 text-sm text-slate-400">{header.timeline}</p>}
				{tags.length > 0 && (
					<div className="mt-auto flex flex-wrap gap-1.5 pt-4">
						{tags.map((tag) => (
							<span
								key={tag}
								className="rounded-md bg-indigo-400/10 px-2 py-0.5 text-xs font-medium text-indigo-200 ring-1 ring-inset ring-indigo-400/20"
							>
								{tag}
							</span>
						))}
					</div>
				)}
			</div>
		</Link>
	);
};

export default ProjectSingle;
