import { useContext } from 'react';
import { FiBriefcase, FiClock, FiTag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { findProjectOrigins } from '../../data/experience';
import SingleProjectContext from '../../context/SingleProjectContext';

const ProjectSingleHeader = () => {
	const { singleProjectData } = useContext(SingleProjectContext);
	const origins = findProjectOrigins(singleProjectData.ProjectId);

	return (
		<div>
			<p className="font-general-medium text-left text-3xl sm:text-4xl font-bold text-primary-dark dark:text-primary-light mt-14 sm:mt-20 mb-7">
				{singleProjectData.ProjectHeader.title}
			</p>
			<div className="flex flex-wrap gap-y-3">
				<div className="flex items-center mr-10">
					<FiClock className="text-lg text-ternary-dark dark:text-ternary-light" />
					<span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
						{singleProjectData.ProjectHeader.timeline}
					</span>
				</div>
				<div className="flex items-center mr-10">
					<FiTag className="text-lg text-ternary-dark dark:text-ternary-light" />
					<span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
						{singleProjectData.ProjectHeader.tags}
					</span>
				</div>
				{origins.length > 0 && (
					<div className="flex items-center">
						<FiBriefcase className="text-lg text-ternary-dark dark:text-ternary-light shrink-0" />
						<span className="font-general-regular ml-2 leading-none text-primary-dark dark:text-primary-light">
							{origins.map((origin, i) => (
								<span key={origin.anchor + origin.label}>
									{i > 0 && ', '}
									<Link
										to={`/experience#${origin.anchor}`}
										className="underline decoration-indigo-400 underline-offset-4 hover:text-indigo-500 dark:hover:text-indigo-400"
									>
										{origin.label}
									</Link>
								</span>
							))}
						</span>
					</div>
				)}
			</div>
		</div>
	);
};

export default ProjectSingleHeader;
