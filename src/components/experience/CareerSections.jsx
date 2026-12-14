// Home page career sections: Work Experience, Education and Languages, each its own section.
import { FiBookOpen, FiBriefcase, FiGlobe } from 'react-icons/fi';
import { ArrowLink, Section } from '../ui';
import Education from './Education';
import ExperienceSummary from './ExperienceSummary';
import Languages from './Languages';

const CareerSections = () => (
	<>
		<Section
			id="experience"
			icon={<FiBriefcase />}
			title="Work Experience"
			action={<ArrowLink to="/experience">Details and projects</ArrowLink>}
		>
			<ExperienceSummary />
		</Section>
		<Section
			id="education"
			icon={<FiBookOpen />}
			title="Education"
			action={<ArrowLink to="/experience#education">Thesis and projects</ArrowLink>}
		>
			<Education />
		</Section>
		<Section id="languages" icon={<FiGlobe />} title="Languages">
			<Languages />
		</Section>
	</>
);

export default CareerSections;
