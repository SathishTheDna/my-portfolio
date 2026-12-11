import { useContext } from 'react';
import { FiSearch } from 'react-icons/fi';
import ProjectSingle from './ProjectSingle';
import { ProjectsContext } from '../../context/ProjectsContext';
import { ArrowLink, Section } from '../ui';
// Category filter temporarily hidden.
// import ProjectsFilter from './ProjectsFilter';

const FEATURED_COUNT = 6;

// showAll: the full Projects page with search. Otherwise: the first projects, for the Home page.
const ProjectsGrid = ({ showAll }) => {
	const { projects, searchProject, setSearchProject, searchProjectsByTitle } = useContext(ProjectsContext);

	const visibleProjects = showAll
		? searchProject
			? searchProjectsByTitle
			: projects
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
				eyebrow="Selected work"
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
					<p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-indigo-300/90">Portfolio</p>
					<h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50">Projects</h1>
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

			{visibleProjects.length > 0 ? (
				grid
			) : (
				<p className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-slate-400">
					No projects match “{searchProject}”.
				</p>
			)}
		</Section>
	);
};

export default ProjectsGrid;
