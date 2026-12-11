// Education and spoken languages, side by side on the Home page.
import { Link } from 'react-router-dom';
import { FiBookOpen, FiExternalLink, FiGlobe } from 'react-icons/fi';
import { educationData, formatRange, languagesData } from '../../data/experience';
import { Card, Section } from '../ui';

const PanelTitle = ({ icon, children }) => (
	<h3 className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-[0.18em] text-indigo-300/90">
		<span className="text-base">{icon}</span>
		{children}
	</h3>
);

const EducationLanguages = () => (
	<Section id="education" eyebrow="Background" title="Education & Languages">
		<div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
			<Card className="p-6 sm:p-7">
				<PanelTitle icon={<FiBookOpen />}>Education</PanelTitle>
				{educationData.map((edu) => (
					<div key={edu.id} className="mt-5">
						<Link
							to={`/experience#${edu.id}`}
							className="text-xl font-semibold text-slate-50 hover:text-indigo-200"
						>
							{edu.school}
						</Link>
						<p className="mt-1 text-sm text-slate-400">
							{edu.location} · {formatRange(edu.start, edu.end)}
						</p>
						<p className="mt-4 text-lg font-medium text-slate-100">{edu.degree}</p>
						{edu.grade && <p className="mt-1 text-slate-300">{edu.grade}</p>}
						{edu.summary?.map((text) => (
							<p key={text} className="mt-4 leading-relaxed text-slate-400">
								{text}
							</p>
						))}
						{edu.thesis && (
							<p className="mt-4 text-slate-300">
								<span className="font-medium text-slate-100">Thesis: </span>
								{edu.thesisUrl ? (
									<a
										href={edu.thesisUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="underline decoration-indigo-400/60 underline-offset-4 hover:text-white"
									>
										{edu.thesis}
										<FiExternalLink className="ml-1 inline h-4 w-4 align-[-2px] opacity-70" aria-hidden="true" />
									</a>
								) : (
									edu.thesis
								)}
							</p>
						)}
					</div>
				))}
			</Card>

			<Card className="p-6 sm:p-7">
				<PanelTitle icon={<FiGlobe />}>Languages</PanelTitle>
				<ul className="mt-5 divide-y divide-white/10">
					{languagesData.map((lang) => (
						<li key={lang.name} className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
							<span className="font-medium text-slate-100">{lang.name}</span>
							<span className="text-right text-sm text-slate-400">{lang.level}</span>
						</li>
					))}
				</ul>
			</Card>
		</div>
	</Section>
);

export default EducationLanguages;
