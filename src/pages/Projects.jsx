import ProjectsGrid from '../components/projects/ProjectsGrid';
import { ProjectsProvider } from '../context/ProjectsContext';
import usePageMeta from '../hooks/usePageMeta';
import { PROJECTS_DESCRIPTION } from '../data/seo';

const Projects = () => {
	usePageMeta({ title: 'Projects', description: PROJECTS_DESCRIPTION, path: 'projects' });

	return (
		<ProjectsProvider>
			<ProjectsGrid showAll={true} />
		</ProjectsProvider>
	);
};

export default Projects;
