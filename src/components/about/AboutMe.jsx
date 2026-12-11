// The About Me text shown on the Home page. See CONTENT-GUIDE.md at the repository root.
import { Section } from '../ui';

const paragraphs = [
	"I'm a software engineer with 6+ years of experience, now focused on using AI to solve real business problems and leading AI initiatives. I start with the problem, not the ticket: what the business does, who its clients are, and how the work will improve their day-to-day.",
	"Before I build, I look at the bigger picture: the company's goals, where the market is going and what competitors are doing. I weigh all of that in every decision, from the overall direction down to a single small feature, and take the initiative to act on it.",
	"My background is in hands-on engineering, from AI and full-stack software to immersive VR, and my projects show the details. I still write code, design the architecture and work through the hard technical problems. AI now speeds up much of that work, which gives me room for the higher-level decisions too: what to build and why, and leading the way there. I'm not tied to one kind of problem. I learn fast, stay open to change, and take on whatever matters most.",
	"I see AI as trading a small car for a Ferrari: the destination hasn't changed, but the driver now carries more responsibility. I decide where we are going and the checkpoints along the way, speed up where the road is clear, slow down where it isn't, and review and stand behind every result. I train my mind for this new kind of work the way I train my body for a new sport. I read a lot, build mental models and reflect on how I think, so I keep reimagining my own workflow as AI gets better.",
	"I work closely with teams, mentor developers and lead projects end to end. I ask questions early, raise concerns when I see them and speak up when something needs to change, which brings clarity to the whole team. I deliver on what I promise, with courage, craftsmanship and an old-school work ethic.",
	"Outside work, I play badminton actively and train regularly. I used to be a regular archer and archery instructor, competing in national and regional championships and winning several medals. These days I go to archery now and then, and I love hiking and exploring nature in Norway.",
];

const AboutMe = () => {
	const [lead, ...rest] = paragraphs;
	return (
		<Section id="about" eyebrow="About" title="About Me">
			<div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
				<p className="text-xl sm:text-2xl leading-relaxed text-slate-100 lg:sticky lg:top-28 lg:self-start">
					{lead}
				</p>
				<div className="space-y-5">
					{rest.map((text) => (
						<p key={text} className="text-base sm:text-lg leading-relaxed text-slate-300">
							{text}
						</p>
					))}
				</div>
			</div>
		</Section>
	);
};

export default AboutMe;
