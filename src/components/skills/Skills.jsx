import { FiCpu } from 'react-icons/fi';
import { skillsData } from '../../data/skills';
import { Card, Section } from '../ui';

// Core Expertise skills get a small star and come first. All chips share the same plain style.
const CORE_LABEL = 'Core Expertise';
const isCore = (skill) => skill.level === 'core';

const CoreStar = () => (
	<span aria-hidden="true" className="shrink-0 text-sm leading-none text-slate-100">
		✦
	</span>
);

const SkillChip = ({ core, icon, children }) => (
	<span
		title={core ? CORE_LABEL : undefined}
		className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-slate-300"
	>
		{icon && <span className="skill-chip-icon shrink-0 text-base text-slate-400">{icon}</span>}
		{children}
		{core && <CoreStar />}
		{core && <span className="sr-only">, {CORE_LABEL}</span>}
	</span>
);

// Core first. The sort is stable, so skills keep their order from skills.js otherwise.
const SkillChips = ({ items }) => (
	<div className="flex flex-wrap gap-2">
		{[...items]
			.sort((a, b) => isCore(b) - isCore(a))
			.map((skill) => (
				<SkillChip key={skill.title} core={isCore(skill)} icon={skill.icon}>
					{skill.title}
				</SkillChip>
			))}
	</div>
);

const Legend = () => (
	<p className="mb-6 flex items-center gap-1.5 text-sm text-slate-400">
		<CoreStar /> {CORE_LABEL}
		<span aria-hidden="true" className="mx-2 text-slate-600">
			·
		</span>
		Unmarked: Hands-on Experience
	</p>
);

// Categories keep their order from skills.js. Each card takes the full width, and
// sub-groups sit side by side in columns on wide screens.
const groupColumns = (count) => (count >= 4 ? 'md:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-[3fr_1fr]');

const Skills = () => (
	<Section id="skills" icon={<FiCpu />} title="Skills">
		<Legend />
		<div className="grid gap-5">
			{skillsData.map((category) => (
				<Card key={category.id} className="p-6 sm:p-7">
					<h3 className="text-lg font-semibold text-slate-50">{category.title}</h3>
					<div className="mt-4">
						{category.data && <SkillChips items={category.data} />}
						{category.groups && (
							<div className={`grid gap-6 ${groupColumns(category.groups.length)}`}>
								{category.groups.map((group) => (
									<div key={group.title}>
										<p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
											{group.title}
										</p>
										<SkillChips items={group.data} />
									</div>
								))}
							</div>
						)}
					</div>
				</Card>
			))}
		</div>
	</Section>
);

export default Skills;
