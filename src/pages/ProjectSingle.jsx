import { useContext } from 'react';
import ProjectGallery from '../components/projects/ProjectGallery';
import ProjectHeader from '../components/projects/ProjectHeader';
import ProjectInfo from '../components/projects/ProjectInfo';
import SingleProjectContext, { SingleProjectProvider } from '../context/SingleProjectContext';
import { Container } from '../components/ui';
import usePageMeta, { toDescription } from '../hooks/usePageMeta';

const ProjectMeta = () => {
	const { singleProjectData } = useContext(SingleProjectContext);
	usePageMeta({
		title: singleProjectData.ProjectHeader.title,
		description: toDescription(singleProjectData.ProjectInfo.ObjectivesDetails),
		path: `projects/${singleProjectData.ProjectId}`,
	});
	return null;
};

const ProjectSingle = () => (
	<SingleProjectProvider>
		<ProjectMeta />
		<Container className="pt-8 sm:pt-12 pb-10">
			<ProjectHeader />
			<ProjectGallery />
			<ProjectInfo />
		</Container>
	</SingleProjectProvider>
);

export default ProjectSingle;
