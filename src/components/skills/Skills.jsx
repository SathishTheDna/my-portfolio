import React from 'react';
import { skillsData } from '../../data/skills';

const SkillChips = ({ items }) => (
	<div className="flex flex-wrap gap-2.5">
		{items.map((skill) => (
			<span
				key={skill.title}
				className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-secondary-light dark:bg-secondary-dark text-sm sm:text-base text-primary-dark dark:text-ternary-light shadow-sm"
			>
				{skill.icon && <span className="skill-chip-icon text-lg shrink-0">{skill.icon}</span>}
				{skill.title}
			</span>
		))}
	</div>
);

const Skills = () => {
	return (
		<section className="py-5 sm:py-10 mt-2 sm:mt-4">
			<div className="text-center">
				<p className="font-general-medium text-2xl sm:text-4xl mb-1 text-ternary-dark dark:text-ternary-light">
					Skills
				</p>
			</div>

			<div className="mt-5 sm:mt-12 space-y-6">
				{skillsData.map((category) => (
					<div
						key={category.id}
						className="bg-primary-light dark:bg-ternary-dark p-5 sm:p-6 rounded-xl shadow-md"
					>
						<h3 className="font-general-medium text-lg sm:text-xl mb-4 text-secondary-dark dark:text-ternary-light">
							{category.title}
						</h3>
						{category.data && <SkillChips items={category.data} />}
						{category.groups && (
							<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
								{category.groups.map((group) => (
									<div key={group.title}>
										<p className="font-general-medium text-sm uppercase tracking-wide mb-3 text-ternary-dark dark:text-ternary-light opacity-70">
											{group.title}
										</p>
										<SkillChips items={group.data} />
									</div>
								))}
							</div>
						)}
					</div>
				))}
			</div>
		</section>
	);
};

export default Skills;
