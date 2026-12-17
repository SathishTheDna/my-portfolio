import { useContext, useState } from 'react';
import { FiGrid, FiSearch } from 'react-icons/fi';
import ProjectSingle from './ProjectSingle';
import { ProjectsContext } from '../../context/ProjectsContext';
import { educationData, experienceData } from '../../data/experience';
import { ArrowLink, Section } from '../ui';
// Category filter temporarily hidden.
// import ProjectsFilter from './ProjectsFilter';

const FEATURED_COUNT = 6;

// A project is Professional when a job in Experience lists it, and Academic when a degree in
// Education lists it. A project listed in both shows under both filters.
const professionalIds = new Set(
	experienceData.flatMap((company) => company.roles.flatMap((role) => role.projects))
);
const academicIds = new Set(
	educationData.flatMap((edu) => edu.projectGroups.flatMap((group) => group.projects))
);
const FILTERS = [
	{ id: 'all', label: 'All', matches: () => true },
	{ id: 'professional', label: 'Professional', matches: (id) => professionalIds.has(id) },
	{ id: 'academic', label: 'Academic', matches: (id) => academicIds.has(id) },
];

// showAll: the full Projects page with search. Otherwise: the first projects, for the Home page.
const ProjectsGrid = ({ showAll }) => {
	const { projects, searchProject, setSearchProject, searchProjectsByTitle } = useContext(ProjectsContext);
	const [filterId, setFilterId] = useState('all');
	const filter = FILTERS.find((f) => f.id === filterId);

	const visibleProjects = showAll
		? (searchProject ? searchProjectsByTitle : projects).filter((project) => filter.matches(project.id))
		: projects.slice(0, FEATURED_COUNT);

	const grid = (
		<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{visibleProjects.map((project) => (
				<ProjectSingle key={project.id} id={project.id} title={project.title} image={project.img} />
			))}
		</div>
	);

	if (!showAll) {
		return (
			<Section
				id="projects"
				icon={<FiGrid />}
				title="Featured Projects"
				action={<ArrowLink to="/projects">All {projects.length} projects</ArrowLink>}
			>
				{grid}
			</Section>
		);
	}

	return (
		<Section className="pt-10 sm:pt-14">
			<div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50">Projects</h1>
					<p className="mt-3 text-slate-400">
						{projects.length} projects across AI, XR, IoT and full-stack software.
					</p>
				</div>
				<label className="relative block w-full sm:w-80">
					<span className="sr-only">Search projects</span>
					<FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
					<input
						type="search"
						value={searchProject}
						onChange={(e) => setSearchProject(e.target.value)}
						placeholder="Search projects"
						className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-2.5 pl-10 pr-4 text-slate-100 placeholder-slate-500 outline-none transition focus:border-indigo-400/60 focus:bg-white/[0.06] focus:ring-2 focus:ring-indigo-500/20"
					/>
				</label>
			</div>

			{/* Category filter temporarily hidden. */}
			{/* <ProjectsFilter setSelectProject={setSelectProject} /> */}

			<div role="group" aria-label="Filter projects" className="mb-8 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
				{FILTERS.map((f) => {
					const active = f.id === filterId;
					const count = projects.filter((project) => f.matches(project.id)).length;
					return (
						<button
							key={f.id}
							type="button"
							aria-pressed={active}
							onClick={() => setFilterId(f.id)}
							className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
								active ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-slate-200'
							}`}
						>
							{f.label} <span className={active ? 'text-slate-300' : 'text-slate-500'}>{count}</span>
						</button>
					);
				})}
			</div>

			{visibleProjects.length > 0 ? (
				grid
			) : (
				<p className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-slate-400">
					{searchProject ? `No ${filterId === 'all' ? '' : `${filter.label.toLowerCase()} `}projects match “${searchProject}”.` : 'No projects here yet.'}
				</p>
			)}
		</Section>
	);
};

export default ProjectsGrid;
