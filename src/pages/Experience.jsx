import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookOpen, FiBriefcase, FiExternalLink, FiGlobe, FiMapPin } from 'react-icons/fi';
import {
	educationData,
	experienceData,
	languagesData,
	formatDuration,
	formatRange,
} from '../data/experience';
import { projectsData } from '../data/projects';

const projectById = Object.fromEntries(projectsData.map((p) => [p.id, p]));

const SectionTitle = ({ children }) => (
	<p className="font-general-medium text-center text-2xl sm:text-4xl mb-10 sm:mb-14 text-ternary-dark dark:text-ternary-light">
		{children}
	</p>
);

const LinkedProjects = ({ ids, title = 'Projects' }) => {
	const projects = ids.map((id) => projectById[id]).filter(Boolean);
	if (!projects.length) return null;
	return (
		<div className="mt-5">
			<p className="font-general-medium text-sm uppercase tracking-wide text-ternary-dark dark:text-ternary-light opacity-70 mb-3">
				{title}
			</p>
			<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
				{projects.map((project) => (
					<Link
						key={project.id}
						to={`/projects/${project.id}`}
						aria-label={project.title}
						className="group rounded-lg overflow-hidden bg-secondary-light dark:bg-secondary-dark shadow-sm hover:shadow-lg duration-300"
					>
						<img
							src={project.img}
							alt={project.title}
							className="w-full aspect-video object-cover group-hover:scale-105 duration-300"
						/>
						<p className="font-general-regular text-sm px-3 py-2 text-primary-dark dark:text-ternary-light group-hover:text-indigo-500 dark:group-hover:text-indigo-400">
							{project.title}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
};

const Paragraphs = ({ items }) =>
	items.map((text) => (
		<p
			key={text}
			className="font-general-regular mt-3 text-primary-dark dark:text-ternary-light leading-relaxed"
		>
			{text}
		</p>
	));

const DateLine = ({ start, end, extra }) => (
	<p className="font-general-regular text-sm text-ternary-dark dark:text-ternary-light opacity-80">
		{[extra, formatRange(start, end), formatDuration(start, end)]
			.filter(Boolean)
			.join(' · ')}
	</p>
);

const Role = ({ role, nested }) => (
	<div className={nested ? 'relative pl-6 pb-8 last:pb-0' : ''}>
		{nested && (
			<>
				<span className="absolute left-0 top-2 w-2.5 h-2.5 rounded-full bg-indigo-500" />
				<span className="absolute left-[4px] top-6 bottom-0 w-0.5 bg-indigo-200 dark:bg-ternary-light dark:opacity-20" />
			</>
		)}
		<div className="flex flex-wrap items-center gap-3">
			<p className="font-general-medium text-lg sm:text-xl text-primary-dark dark:text-primary-light">
				{role.title}
			</p>
			{!role.end && (
				<span className="text-xs font-general-medium px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200">
					Present
				</span>
			)}
		</div>
		<DateLine start={role.start} end={role.end} extra={role.type} />
		<Paragraphs items={role.summary} />
		{role.highlights && (
			<ol className="font-general-regular mt-4 space-y-3 list-decimal pl-5 text-primary-dark dark:text-ternary-light leading-relaxed">
				{role.highlights.map((item) => (
					<li key={item.title}>
						<span className="font-general-medium">{item.title}</span>{' '}
						{item.text}
					</li>
				))}
			</ol>
		)}
		{role.closing && <Paragraphs items={role.closing} />}
		<LinkedProjects ids={role.projects} />
	</div>
);

const TimelineItem = ({ id, icon, children }) => (
	<motion.li
		id={id}
		initial={{ opacity: 0, y: 20 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ duration: 0.5, ease: 'easeOut' }}
		className="relative pl-12 sm:pl-16 pb-10 last:pb-0 scroll-mt-8"
	>
		<span className="absolute left-[15px] sm:left-[19px] top-10 bottom-0 w-0.5 bg-indigo-200 dark:bg-ternary-dark" />
		<span className="absolute left-0 top-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center text-base sm:text-lg shadow-md">
			{icon}
		</span>
		<div className="bg-primary-light dark:bg-ternary-dark p-5 sm:p-7 rounded-xl shadow-md">
			{children}
		</div>
	</motion.li>
);

const Heading = ({ title, website, subtitle }) => (
	<div className="mb-5">
		<p className="font-general-medium text-xl sm:text-2xl text-primary-dark dark:text-primary-light">
			{website ? (
				<a
					href={website}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`${title} website (opens in a new tab)`}
					className="inline-flex items-center gap-2 hover:text-indigo-500 dark:hover:text-indigo-400 duration-300"
				>
					{title}
					<FiExternalLink className="text-base opacity-70" />
				</a>
			) : (
				title
			)}
		</p>
		{subtitle && (
			<p className="font-general-regular text-sm mt-1 flex items-center gap-1 text-ternary-dark dark:text-ternary-light opacity-80">
				{subtitle}
			</p>
		)}
	</div>
);

const Experience = () => {
	const { hash } = useLocation();

	// Scroll to the company or school a project page linked to.
	useEffect(() => {
		if (!hash) return;
		const timer = setTimeout(() => {
			document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
		}, 150);
		return () => clearTimeout(timer);
	}, [hash]);

	return (
		<div className="container mx-auto mt-10 sm:mt-16 mb-10">
			<section>
				<SectionTitle>Experience</SectionTitle>
				<ol className="max-w-4xl mx-auto">
					{experienceData.map((company) => {
						const first = company.roles[company.roles.length - 1];
						const last = company.roles[0];
						const nested = company.roles.length > 1;
						return (
							<TimelineItem key={company.id} id={company.id} icon={<FiBriefcase />}>
								<Heading
									title={company.company}
									website={company.website}
									subtitle={
										<>
											<FiMapPin className="shrink-0" />
											{company.location}
											{nested && ` · ${formatDuration(first.start, last.end)}`}
										</>
									}
								/>
								{company.roles.map((role) => (
									<Role key={role.title + role.start} role={role} nested={nested} />
								))}
							</TimelineItem>
						);
					})}
				</ol>
			</section>

			<section className="mt-16 sm:mt-24">
				<SectionTitle>Education</SectionTitle>
				<ol className="max-w-4xl mx-auto">
					{educationData.map((edu) => (
						<TimelineItem key={edu.id} id={edu.id} icon={<FiBookOpen />}>
							<Heading
								title={edu.school}
								website={edu.website}
								subtitle={
									<>
										<FiMapPin className="shrink-0" />
										{edu.location}
									</>
								}
							/>
							<p className="font-general-medium text-lg sm:text-xl text-primary-dark dark:text-primary-light">
								{edu.degree}
								{edu.grade && (
									<span className="font-general-regular text-ternary-dark dark:text-ternary-light">
										{' · '}
										{edu.grade}
									</span>
								)}
							</p>
							<DateLine start={edu.start} end={edu.end} />
							{edu.thesis && (
								<p className="font-general-regular text-lg text-ternary-dark dark:text-ternary-light mt-2">
									<span className="font-general-medium">Thesis:</span>{' '}
									{edu.thesisUrl ? (
										<a
											href={edu.thesisUrl}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={`${edu.thesis}, thesis document (opens in a new tab)`}
											className="inline-flex items-center gap-1 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-500 dark:hover:text-indigo-400 duration-300"
										>
											{edu.thesis}
											<FiExternalLink className="text-base opacity-70 shrink-0" />
										</a>
									) : (
										edu.thesis
									)}
								</p>
							)}
							<Paragraphs items={edu.summary} />
							{edu.projectGroups.map((group) => (
								<LinkedProjects key={group.title} title={group.title} ids={group.projects} />
							))}
						</TimelineItem>
					))}
				</ol>
			</section>

			<section className="mt-16 sm:mt-24">
				<SectionTitle>Languages</SectionTitle>
				<ol className="max-w-4xl mx-auto">
					<TimelineItem id="languages" icon={<FiGlobe />}>
						<ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
							{languagesData.map((lang) => (
								<li
									key={lang.name}
									className="rounded-lg border border-indigo-100 dark:border-secondary-dark px-4 py-3"
								>
									<p className="font-general-medium text-lg text-primary-dark dark:text-primary-light">
										{lang.name}
									</p>
									<p className="font-general-regular text-sm text-ternary-dark dark:text-ternary-light opacity-80">
										{lang.level}
									</p>
								</li>
							))}
						</ul>
					</TimelineItem>
				</ol>
			</section>
		</div>
	);
};

export default Experience;
