// The About Me text shown on the Home page. See CONTENT-GUIDE.md at the repository root.
import { FiCompass } from 'react-icons/fi';
import { Section } from '../ui';

// Left column: short lead lines, each shown as its own paragraph.
const lead = [
	"I'm a Software Engineer with 6+ years of experience, focused on building solutions that create clear business value and reimagining workflows with Applied AI.",
	'I naturally work like a one-person company providing a service to the company I work for, and I seek domain and industry knowledge as much as technical depth.',
	"I make every decision with leadership's direction, clients' needs, and competitors in mind, be it a system architecture or a small feature.",
];

// Right column: titled blocks. `text` is one paragraph, or a list of paragraphs.
// A block with empty text shows only its title. Wrap words in **double asterisks** to highlight them.
const sections = [
	{
		title: 'How I Approach Technology',
		text: 'My motto since I began my career has always been to **redefine how humans interact with computers**. Earlier in my career, I saw XR redefining the physical interface. Now I see AI redefining the cognitive interface. Both help me chase the same goal.',
	},
	{
		title: 'How I Build',
		text: [
			// Breadth
			"With AI in my daily workflow, picking up a new technology has become much easier. I'm not tied to any one tech stack. I pick what fits the problem, whether that's .NET, React, or something I haven't used before. With every stack I work on, I keep building my depth and understanding, which helps me in the next project.",
			// Depth
			'My experience with XR taught me to respect every millisecond, as we have only 13.9 ms to render each frame. When performance matters, I go right down to the hardware level, be it CPU and GPU load, memory bandwidth or latency. But I never build more than what the problem needs. If the goal is 10 miles away, I walk 10, not 20.',
			// Building with AI
			'For me, building with AI is like trading a small car for a Ferrari. The destination is the same, but the speed brings more responsibility. I set the checkpoints, and I make sure I meet them by slowing down or speeding up when necessary, and I take full accountability for what I ship.',
		],
	},
	{
		title: 'What I Bring to a Team',
		text: [
			"I love hiking and archery. Archery taught me the difference between a thought and thinking. Thoughts and distractions will come. I don't get pulled into thinking about them. I consciously bring my attention back to the task at hand instead of engaging with those thoughts. That built my mental toughness. Hiking Norway's steep trails taught me to keep pushing when things get tough. I look within and focus on the next step. It built my resilience and pain tolerance. I carry these qualities with me to work.",
			"I lead work end to end. I'm known for my structured way of working. I document all the work on one canvas, so stakeholders can track progress and everyone stays on the same page. I don't like limiting myself to one box. I love working with people across departments and disciplines. When I spot a real risk, inefficiency or organizational problem, I raise it boldly and early with the right people. We either align or fix it before it costs us.",
		],
	},
];

// Keeps the last three words together, so a paragraph never ends with one or two words on their own line.
const keepEndTogether = (text) => text.replace(/ (\S+) (\S+)$/, '\u00a0$1\u00a0$2');

// Turns **marked** words into highlighted text.
const withHighlights = (text) =>
	keepEndTogether(text).split(/\*\*(.+?)\*\*/).map((part, i) =>
		i % 2 ? (
			<strong key={i} className="font-semibold text-indigo-200">
				{part}
			</strong>
		) : (
			part
		)
	);

const AboutMe = () => {
	return (
		<Section id="about" icon={<FiCompass />} title="About Me">
			<div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
				<div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
					{lead.map((text) => (
						<p key={text} className="text-xl sm:text-2xl leading-relaxed text-slate-100">
							{keepEndTogether(text)}
						</p>
					))}
				</div>
				<div className="space-y-10">
					{sections.map((section) => (
						<div key={section.title}>
							<h3 className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-indigo-300/90">{section.title}</h3>
							{[].concat(section.text || []).map((text) => (
								<p key={text} className="mt-3 text-base sm:text-lg leading-relaxed text-slate-300">
									{withHighlights(text)}
								</p>
							))}
						</div>
					))}
				</div>
			</div>
		</Section>
	);
};

export default AboutMe;
