import { Link } from 'react-router-dom';
import { FiBookOpen, FiBriefcase, FiExternalLink, FiFileText, FiMapPin } from 'react-icons/fi';
import { educationData, experienceData, formatDuration, formatRange } from '../data/experience';
import { projectsData } from '../data/projects';
import { Container, IconHeading, OrgLogo, TypeBadge } from '../components/ui';
import usePageMeta from '../hooks/usePageMeta';
import { EXPERIENCE_DESCRIPTION } from '../data/seo';
import { DocLink } from '../components/shared/DocumentViewer';

const projectById = Object.fromEntries(projectsData.map((p) => [p.id, p]));

const LinkedProjects = ({ ids, title = 'Projects' }) => {
	const projects = ids.map((id) => projectById[id]).filter(Boolean);
	if (!projects.length) return null;
	return (
		<div className="mt-6">
			<p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">{title}</p>
			<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
				{projects.map((project) => (
					<Link
						key={project.id}
						to={`/projects/${project.id}`}
						aria-label={project.title}
						className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition hover:border-indigo-400/40"
					>
						<div className="aspect-video overflow-hidden bg-slate-900">
							<img
								src={project.img}
								alt=""
								loading="lazy"
								className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
							/>
						</div>
						<p className="px-3 py-2.5 text-sm leading-snug text-slate-300 group-hover:text-white">{project.title}</p>
					</Link>
				))}
			</div>
		</div>
	);
};

const Paragraphs = ({ items }) =>
	items.map((text) => (
		<p key={text} className="mt-3 leading-relaxed text-slate-300">
			{text}
		</p>
	));

const DateLine = ({ start, end, badge }) => (
	<p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-400">
		<span>
			{formatRange(start, end)} · {formatDuration(start, end)}
		</span>
		<TypeBadge>{badge}</TypeBadge>
	</p>
);

const Role = ({ role, nested }) => (
	<div className={nested ? 'relative pl-6 pb-8 last:pb-0' : ''}>
		{nested && (
			<>
				<span className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full bg-indigo-400 ring-4 ring-indigo-400/15" />
				<span className="absolute left-[4px] top-6 bottom-0 w-px bg-white/10" />
			</>
		)}
		<div className="flex flex-wrap items-center gap-3">
			<h3 className="text-lg sm:text-xl font-semibold text-slate-50">{role.title}</h3>
			{!role.end && (
				<span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
					Present
				</span>
			)}
			<TypeBadge>{role.type}</TypeBadge>
		</div>
		<DateLine start={role.start} end={role.end} />
		{role.certificate && (
			<DocLink
				url={role.certificate.url}
				title={role.certificate.name}
				className="mt-2 inline-flex items-center gap-1.5 text-sm text-indigo-300 underline-offset-4 hover:text-indigo-200 hover:underline"
			>
				<FiFileText className="h-4 w-4" />
				{role.certificate.name}
			</DocLink>
		)}
		<Paragraphs items={role.summary} />
		{role.highlights && (
			<ol className="mt-5 grid gap-3 sm:grid-cols-2">
				{role.highlights.map((item) => (
					<li
						key={item.title}
						className="rounded-xl border border-white/10 bg-white/[0.02] p-4 leading-relaxed text-slate-300"
					>
						<span className="block font-medium text-slate-100">{item.title}</span>
						<span className="mt-1 block text-[0.95rem]">{item.text}</span>
					</li>
				))}
			</ol>
		)}
		{role.closing && <Paragraphs items={role.closing} />}
		<LinkedProjects ids={role.projects} />
	</div>
);

const TimelineItem = ({ id, children }) => (
	<li id={id} className="relative scroll-mt-28 pb-6 pl-8 sm:pl-10 last:pb-0">
		<span className="absolute left-[7px] top-8 bottom-0 w-px bg-gradient-to-b from-indigo-400/40 to-white/5" />
		<span className="absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 border-indigo-400 bg-ink" />
		<div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">{children}</div>
	</li>
);

const Heading = ({ title, website, logo, subtitle }) => (
	<div className="mb-5 flex items-center gap-4">
		<OrgLogo src={logo} size="h-12 w-12 sm:h-14 sm:w-14" />
		<div>
			<p className="text-xl sm:text-2xl font-semibold text-slate-50">
				{website ? (
					<a
						href={website}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`${title} website (opens in a new tab)`}
						className="inline-flex items-center gap-2 hover:text-indigo-200"
					>
						{title}
						<FiExternalLink className="text-base opacity-60" />
					</a>
				) : (
					title
				)}
			</p>
			{subtitle && <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">{subtitle}</p>}
		</div>
	</div>
);

const Experience = () => {
	usePageMeta({
		title: 'Experience',
		description: EXPERIENCE_DESCRIPTION,
		path: 'experience',
	});

	return (
		<Container className="pt-10 sm:pt-14 pb-10">
			<header className="mb-12 animate-fade-up">
				<h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50">Experience</h1>
			</header>

			<section>
				<IconHeading icon={<FiBriefcase />}>Work Experience</IconHeading>
				<ol>
					{experienceData.map((company) => {
						const first = company.roles[company.roles.length - 1];
						const last = company.roles[0];
						const nested = company.roles.length > 1;
						return (
							<TimelineItem key={company.id} id={company.id}>
								<Heading
									title={company.company}
									website={company.website}
									logo={company.logo}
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

			<section id="education" className="mt-16 sm:mt-20 scroll-mt-28">
				<IconHeading icon={<FiBookOpen />}>Education</IconHeading>
				<ol>
					{educationData.map((edu) => (
						<TimelineItem key={edu.id} id={edu.id}>
							<Heading
								title={edu.school}
								website={edu.website}
								logo={edu.logo}
								subtitle={
									<>
										<FiMapPin className="shrink-0" />
										{edu.location}
									</>
								}
							/>
							<p className="text-lg sm:text-xl font-medium text-slate-100">
								{edu.degree}
								{edu.grade && <span className="font-normal text-slate-400"> · {edu.grade}</span>}
							</p>
							<DateLine start={edu.start} end={edu.end} badge={edu.type} />
							{edu.thesis && (
								<p className="mt-3 text-slate-300">
									<span className="font-medium text-slate-100">Thesis:</span>{' '}
									{edu.thesisUrl ? (
										<DocLink
											url={edu.thesisUrl}
											title={`Thesis: ${edu.thesis}`}
											ariaLabel={`${edu.thesis}, open the thesis document`}
											className="underline decoration-indigo-400/60 underline-offset-4 hover:text-white"
										>
											{edu.thesis}
											<FiFileText className="ml-1 inline h-4 w-4 align-[-2px] opacity-70" />
										</DocLink>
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
		</Container>
	);
};

export default Experience;
