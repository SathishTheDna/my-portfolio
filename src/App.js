import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import AppFooter from './components/shared/AppFooter';
import AppHeader from './components/shared/AppHeader';
import './css/App.css';

// Pages are bundled together (not lazy-loaded), so a pre-rendered page can be taken over
// by the live app straight away, without waiting for a page to load.
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectSingle from './pages/ProjectSingle.jsx';
import Experience from './pages/Experience';

// The site's layout and pages. The build's pre-render step renders this with a
// server-side router; the browser renders it inside App below.
export const AppLayout = () => (
	<div className="relative min-h-screen overflow-x-clip bg-ink text-slate-300">
		<div className="page-backdrop" aria-hidden="true" />
		<div className="page-grid" aria-hidden="true" />
		<ScrollToTop />
		<AppHeader />
		<main className="relative min-h-[70vh]">
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="projects" element={<Projects />} />
				<Route path="projects/:projectId" element={<ProjectSingle />} />
				<Route path="experience" element={<Experience />} />
				<Route path="*" element={<Navigate to="/" />} />
			</Routes>
		</main>
		<AppFooter />
		<BackToTop />
	</div>
);

function App() {
	return (
		<Router basename="/my-portfolio">
			<AppLayout />
		</Router>
	);
}

export default App;
