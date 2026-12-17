// The About Me text shown on the Home page. See CONTENT-GUIDE.md at the repository root.
import { FiCompass } from 'react-icons/fi';
import { Section } from '../ui';

// Left column: short lead lines, each shown as its own paragraph.
const lead = [
	"I'm a Software Engineer with 6+ years of experience, focused on building solutions that create clear business value and reimagining workflows with Applied AI.",
	'I approach my career like a one-person company, where the company I work for is my client. That means I seek to understand its business, industry, clients, competitors and strategic direction as deeply as the technology we use. I make every decision with those in mind, be it a system architecture or a small feature.',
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
			'My experience with XR taught me to respect every millisecond. VR headsets typically need 72 FPS or more to feel smooth, which leaves only 13.9 ms to render each frame. When performance matters, I go right down to the hardware level, be it CPU and GPU load, memory bandwidth or latency. But I never build more than what the problem needs. If the goal is 10 miles away, I walk 10, not 20.',
			// Building with AI
			'For me, building with AI is like trading a small car for a Ferrari. The destination is the same, but the speed brings more responsibility. I set the checkpoints and keep all the work on one canvas, so everyone can see where things stand. I slow down or speed up when necessary, and I take full accountability for what I ship.',
		],
	},
	{
		title: 'Beyond Work',
		text: [
			'I love being active as it recharges me. I play badminton and practice archery, competing in both regularly. I also enjoy hiking.',
			"Sports shape me into a better person. They teach me qualities that can only be built through real experience. Archery taught me the difference between a thought and thinking, and what it really means to stay focused on the task at hand. Hiking Norway's steep trails taught me something I carry into my work. When I face a challenge I've never dealt with before, I sometimes doubt whether I can make it. I treat it like another hike. I look within and focus on one step at a time. Somehow, I always find my way through. These qualities I'm building are becoming second nature to me, both at work and beyond.",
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
