import { useContext } from 'react';
import SingleProjectContext from '../../context/SingleProjectContext';
import { Card, Chip } from '../ui';
import { DocLink, LinkIcon } from '../shared/DocumentViewer';

// Project details are plain strings that start with a label, such as "At a Glance:",
// "What I did:", "1. Title: text" or "Outcome:". This turns them into typed blocks
// so each kind can be laid out on its own. The text itself is shown unchanged.
const NUMBERED = /^(\d+)\.\s+([^:]{1,90}):\s+([\s\S]+)$/;
const LABELLED = /^([A-Z][A-Za-z0-9 '&()-]{1,40}):\s+([\s\S]+)$/;

const parseDetails = (details) => {
	const blocks = [];
	details.forEach(({ id, details: text }) => {
		const trimmed = text.trim();
		if (/^What I did:?$/i.test(trimmed)) {
			blocks.push({ kind: 'heading', id, text: trimmed.replace(/:$/, '') });
			return;
		}
		const numbered = trimmed.match(NUMBERED);
		if (numbered) {
			const item = { id, number: numbered[1], title: numbered[2], text: numbered[3] };
			const last = blocks[blocks.length - 1];
			if (last?.kind === 'steps') last.items.push(item);
			else blocks.push({ kind: 'steps', id, items: [item] });
			return;
		}
		const labelled = trimmed.match(LABELLED);
		if (labelled) {
			const [, label, body] = labelled;
			if (label === 'At a Glance') {
				blocks.push({ kind: 'glance', id, items: body.split(' · ').map((s) => s.trim()).filter(Boolean) });
			} else if (label === 'Outcome') {
				blocks.push({ kind: 'outcome', id, label, text: body });
			} else if (label === 'Publication' || label === 'Thesis') {
				blocks.push({ kind: 'reference', id, label, text: body });
			} else {
				blocks.push({ kind: 'labelled', id, label, text: body });
			}
			return;
		}
		blocks.push({ kind: 'text', id, text: trimmed });
	});
	return blocks;
};

const Block = ({ block }) => {
	switch (block.kind) {
		case 'glance':
			return (
				<Card className="p-5 sm:p-6">
					<h3 className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-300/90">At a Glance</h3>
					<ul className="mt-4 flex flex-wrap gap-2">
						{block.items.map((item) => (
							<li
								key={item}
								className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200"
							>
								{item}
							</li>
						))}
					</ul>
				</Card>
			);
		case 'heading':
			return <h2 className="pt-4 text-2xl font-semibold tracking-tight text-slate-50">{block.text}</h2>;
		case 'steps':
			return (
				<ol className="space-y-4">
					{block.items.map((item) => (
						<li key={item.id} className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 sm:pl-16">
							<span
								aria-hidden="true"
								className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-sm font-semibold text-indigo-200 ring-1 ring-inset ring-indigo-400/30 sm:absolute sm:left-5 sm:top-6 sm:mb-0"
							>
								{item.number}
							</span>
							<h3 className="text-lg font-semibold text-slate-50">
								<span className="sr-only">{item.number}. </span>
								{item.title}
							</h3>
							<p className="mt-2 leading-relaxed text-slate-300">{item.text}</p>
						</li>
					))}
				</ol>
			);
		case 'outcome':
			return (
				<div className="rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-400/[0.08] to-transparent p-5 sm:p-6">
					<h3 className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-300">{block.label}</h3>
					<p className="mt-3 text-lg leading-relaxed text-slate-100">{block.text}</p>
				</div>
			);
		case 'reference':
			return (
				<div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
					<h3 className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">{block.label}</h3>
					<p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">{block.text}</p>
				</div>
			);
		case 'labelled':
			return (
				<div>
					<h3 className="text-lg font-semibold text-slate-50">{block.label}</h3>
					<p className="mt-2 text-base sm:text-lg leading-relaxed text-slate-300">{block.text}</p>
				</div>
			);
		default:
			return <p className="text-base sm:text-lg leading-relaxed text-slate-300">{block.text}</p>;
	}
};

const SideTitle = ({ children }) => (
	<h2 className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">{children}</h2>
);

const ProjectInfo = () => {
	const { singleProjectData } = useContext(SingleProjectContext);
	const info = singleProjectData.ProjectInfo;
	const tools = info.Technologies[0];
	const links = info.ExternalLinks ?? [];
	const blocks = parseDetails(info.ProjectDetails);

	return (
		<div className="mt-12 sm:mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
			<div className="min-w-0">
				<h2 className="text-xs font-medium uppercase tracking-[0.18em] text-indigo-300/90">
					{info.ObjectivesHeading}
				</h2>
				<p className="mt-3 text-xl sm:text-2xl leading-relaxed text-slate-100">{info.ObjectivesDetails}</p>

				<h2 className="sr-only">{info.ProjectDetailsHeading}</h2>
				<div className="mt-10 space-y-6">
					{blocks.map((block) => (
						<Block key={block.id} block={block} />
					))}
				</div>
			</div>

			<aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
				<Card className="p-5 sm:p-6">
					<SideTitle>{tools.title}</SideTitle>
					<div className="mt-4 flex flex-wrap gap-2">
						{tools.techs.map((tech) => (
							<Chip key={tech} className="text-[0.8rem]">
								{tech}
							</Chip>
						))}
					</div>
				</Card>

				{links.length > 0 && (
					<Card className="p-5 sm:p-6">
						<SideTitle>{info.ExternalLinksHeading || 'Useful Links'}</SideTitle>
						<ul className="mt-4 space-y-2">
							{links.map((link) => (
								<li key={link.id}>
									<DocLink
										url={link.url}
										title={link.name}
										className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200 transition hover:border-indigo-400/40 hover:bg-white/[0.06] hover:text-white"
									>
										<span>{link.name}</span>
										<LinkIcon
											url={link.url}
											className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-300"
										/>
									</DocLink>
								</li>
							))}
						</ul>
					</Card>
				)}
			</aside>
		</div>
	);
};

export default ProjectInfo;
