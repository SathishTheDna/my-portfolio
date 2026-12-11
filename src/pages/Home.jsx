import AppBanner from '../components/shared/AppBanner';
import AboutMe from '../components/about/AboutMe';
import ExperienceSummary from '../components/experience/ExperienceSummary';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import Skills from '../components/skills/Skills';
import EducationLanguages from '../components/experience/EducationLanguages';
import { ProjectsProvider } from '../context/ProjectsContext';
import usePageMeta from '../hooks/usePageMeta';
import { SITE_DESCRIPTION } from '../data/seo';

const Home = () => {
	usePageMeta({ description: SITE_DESCRIPTION });

	return (
		<>
			<AppBanner />
			<AboutMe />
			<ExperienceSummary />
			<ProjectsProvider>
				<ProjectsGrid showAll={false} />
			</ProjectsProvider>
			<Skills />
			<EducationLanguages />
		</>
	);
};

export default Home;
