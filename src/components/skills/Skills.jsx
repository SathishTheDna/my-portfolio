import { FiCpu } from 'react-icons/fi';
import { skillsData } from '../../data/skills';
import { Card, Chip, Section } from '../ui';

const SkillChips = ({ items }) => (
	<div className="flex flex-wrap gap-2">
		{items.map((skill) => (
			<Chip key={skill.title} icon={skill.icon}>
				{skill.title}
			</Chip>
		))}
	</div>
);

// Categories with sub-groups (AI) come first and take the full width. If an odd number
// of plain categories is left over, the last one also takes the full width.
const ordered = [...skillsData.filter((c) => c.groups), ...skillsData.filter((c) => !c.groups)];
const flatIds = skillsData.filter((c) => !c.groups).map((c) => c.id);
const isWide = (category) =>
	Boolean(category.groups) ||
	(flatIds.length % 2 === 1 && category.id === flatIds[flatIds.length - 1]);

const Skills = () => (
	<Section id="skills" icon={<FiCpu />} title="Skills">
		<div className="grid gap-5 md:grid-cols-2">
			{ordered.map((category) => (
				<Card
					key={category.id}
					className={`p-6 sm:p-7 ${isWide(category) ? 'md:col-span-2' : ''}`}
				>
					<h3 className="text-lg font-semibold text-slate-50">{category.title}</h3>
					<div className="mt-4">
						{category.data && <SkillChips items={category.data} />}
						{category.groups && (
							<div className="grid gap-6 lg:grid-cols-3">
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
