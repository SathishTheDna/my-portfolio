import AppBanner from '../components/shared/AppBanner';
import AboutMe from '../components/about/AboutMe';
import CareerSections from '../components/experience/CareerSections';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import Skills from '../components/skills/Skills';
import { ProjectsProvider } from '../context/ProjectsContext';
import usePageMeta from '../hooks/usePageMeta';
import { SITE_DESCRIPTION } from '../data/seo';

const Home = () => {
	usePageMeta({ description: SITE_DESCRIPTION });

	return (
		<>
			<AppBanner />
			<AboutMe />
			<CareerSections />
			<ProjectsProvider>
				<ProjectsGrid showAll={false} />
			</ProjectsProvider>
			<Skills />
		</>
	);
};

export default Home;
