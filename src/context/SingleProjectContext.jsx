import { useParams, Navigate } from 'react-router-dom';
import { createContext } from 'react';
import { projectsData as projectsDataJson } from '../data/projectsDatas';

const SingleProjectContext = createContext();

// Provides the project named in the URL. An unknown project id sends the visitor Home.
export const SingleProjectProvider = ({ children }) => {
	const { projectId } = useParams();
	const singleProjectData = projectsDataJson.find((project) => project.ProjectId.toString() === projectId);

	if (!singleProjectData) return <Navigate to="/" replace />;

	return <SingleProjectContext.Provider value={{ singleProjectData }}>{children}</SingleProjectContext.Provider>;
};

export default SingleProjectContext;
