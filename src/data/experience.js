// Experience and education.
// Each role lists project ids, and each degree lists groups of project ids, (from projects.js) it links to.
// Project pages use findProjectOrigins() to link back here.
// Text follows LinkedIn. summary is a list of paragraphs; highlights are optional titled points.
// certificate ({ name, url }, optional) is a Google Drive file shown in the site's document viewer.
// Dates use 'Mon YYYY'; end: null means Present. logo is a square image shown next to the name.
// See CONTENT-GUIDE.md at the repository root for where all portfolio content lives.

// Logos: square 160px tiles on white, taken from each organisation's own website (Dec 2026).
import amritaLogo from '../images/logos/amrita.png';
import breachLogo from '../images/logos/breach.png';
import focuzArLogo from '../images/logos/focuz-ar.png';
import ludensoLogo from '../images/logos/ludenso.png';
import manomotionLogo from '../images/logos/manomotion.png';
import mountVisualLogo from '../images/logos/mount-visual.png';
import viscoLogo from '../images/logos/visco.png';

export const experienceData = [
	{
		id: 'visco',
		logo: viscoLogo,
		company: 'Visco',
		website: 'https://visco.no',
		location: 'Bergen, Norway',
		roles: [
			{
				title: 'Software Engineer - AI and XR',
				type: 'Full-time',
				start: 'Jun 2024',
				end: null,
				summary: [
					"Shaping and delivering AI and XR solutions for Visco's digital twin platform, which provides operational support for oil and gas and other industrial facilities. The focus goes beyond building technology, to making sure it solves the right business problems at the right time.",
				],
				highlights: [
					{
						title: 'Making large industrial data easy to explore.',
						text: 'Standalone VR walk-throughs of full-scale facilities and a 360° panorama viewer for mobile, giving teams a clear view of a site from anywhere.',
					},
					{
						title: 'Making engineering information easy to find.',
						text: 'Fast, indexed search across large collections of drawings, documents and panorama images, with a high-performance OCR pipeline that extracts text from scanned and image-based files. Built to production standards and connected to AI, so users can ask questions about their data in plain language.',
					},
					{
						title: 'Bringing AI into everyday use.',
						text: "Integrating and deploying large language models in production applications, both locally and in the cloud. This includes Visco's AI assistant and contributions to a VR cybersecurity training application driven by an AI chatbot.",
					},
					{
						title: 'Making heavy workloads run efficiently.',
						text: 'Recognised for expertise in performance optimisation: taking slow, resource-heavy applications and making them fast, lean and ready for production.',
					},
				],
				closing: [
					'Beyond engineering, working closely with the business side: understanding client needs, following the market and competitors, and helping the company decide where AI can create the most value and when to act. Taking initiative without waiting to be asked, speaking up when something needs to change, and owning the outcome from decision to delivery.',
				],
				projects: [
					'visco-metasearch',
					'seaq-bridge-vr',
					'jarvis',
					'panorama-viewer-converter',
					'visco-vcog-vr',
				],
			},
		],
	},
	{
		id: 'mount-visual',
		logo: mountVisualLogo,
		company: 'Mount Visual',
		website: 'https://www.mountvisual.no',
		location: 'Bergen, Norway',
		roles: [
			{
				title: 'XR Developer',
				type: 'Full-time',
				start: 'Oct 2022',
				end: 'Jun 2024',
				summary: [
					'Developed and delivered XR and non-XR projects for diverse industries, specializing in the maritime and aquaculture sectors. Notable clients include Kongsberg Digital AS, Sayfr AS, Sterner AS and Ecosubsea AS.',
					'Additionally, created internal packages and demos with versatile applications for future projects.',
				],
				projects: [
					'multi-touch-input-toolkit',
					'hull-cleaning-robot-simulator',
					'multi-touch-product-showcase',
					'salmon-farm-showcase',
					'vr-ship-and-bridge-simulator',
				],
			},
		],
	},
	{
		id: 'breach',
		logo: breachLogo,
		company: 'Breach',
		website: 'https://breachvr.com',
		location: 'Trondheim, Norway',
		roles: [
			{
				title: 'XR Developer',
				type: 'Full-time',
				start: 'Aug 2020',
				end: 'Jul 2022',
				summary: [
					'Developed XR Presentation Rooms and AR storytelling apps, integrating cutting-edge technologies.',
					'Engineered avatar systems with facial animations and crafted productivity tools for enhanced collaboration, optimizing performance for seamless user experiences.',
				],
				projects: [
					'ar-troll-detector',
					'storybits',
					'xr-presentation-rooms',
					'vr-dev-toolkit',
				],
			},
			{
				title: 'XR Developer Intern',
				type: 'Full-time',
				start: 'Feb 2020',
				end: 'Jul 2020',
				summary: [
					'Developed a robust hands-only locomotion system for the Meta Quest VR headset, integrating real-time static and dynamic hand gestures, leveraging the TensorFlow Lite Unity SDK.',
					'Prototyped a VR Hand Keypad using a neural network model for intuitive interaction.',
				],
				projects: ['vr-locomotion-hand-tracking', 'vr-hand-keypad'],
				certificate: { name: 'Internship Completion Certificate', url: 'https://drive.google.com/file/d/1DMTig1rJikueTTTvQ2a9tWE3hj_dGfzc/view?usp=sharing' },
			},
		],
	},
	{
		id: 'manomotion',
		logo: manomotionLogo,
		company: 'ManoMotion',
		website: 'https://www.manomotion.com',
		location: 'Stockholm, Sweden',
		roles: [
			{
				title: 'AR Developer Partner',
				type: 'Part-time',
				start: 'Dec 2018',
				end: 'Jan 2020',
				summary: [
					'Developed MagiStack AR v2.0, an augmented reality iteration of the renowned Stack game, featuring hand gesture inputs.',
					'This app was utilized by ManoMotion to showcase their mobile hand gesture recognition SDK at two major events: the Augmented World Expo (AWE) and the Consumer Electronics Show (CES) in 2019, highlighting its capabilities and functionality.',
					'Additionally, developed several AR demonstrations to showcase the ManoMotion Hand Gesture Recognition SDK capabilities.',
				],
				projects: ['magistack-ar'],
			},
			{
				title: 'XR Developer Intern',
				type: 'Part-time',
				start: 'May 2019',
				end: 'Sep 2019',
				summary: [
					'Contributed to the Vuforia, Wikitude and AR Foundation add-on plugins for the ManoMotion Hand Gesture Recognition SDK.',
				],
				projects: ['manomotion-addon-plugins', 'manomotion-sdk-showcase'],
				certificate: { name: 'Internship Completion Certificate', url: 'https://drive.google.com/file/d/1QWmCdDqo_--UidhnzJXd9lKji3j1f0vm/view?usp=sharing' },
			},
		],
	},
	{
		id: 'ludenso',
		logo: ludensoLogo,
		company: 'Ludenso',
		website: 'https://www.ludenso.com',
		location: 'Oslo, Norway',
		roles: [
			{
				title: 'AR Developer Partner',
				type: 'Part-time',
				start: 'Aug 2018',
				end: 'Dec 2019',
				summary: [
					'Developed MagiStack AR, an AR adaptation of the popular Stack game.',
					'Additionally, developed numerous AR and WebAR demonstrations for diverse applications.',
				],
				projects: ['magistack-ar'],
			},
			{
				title: 'AR Developer',
				type: 'Part-time',
				start: 'Feb 2019',
				end: 'May 2019',
				summary: [
					'Developed an AR drawing app, MagiPaint AR, enabling users to create and share AR drawings.',
				],
				projects: ['magipaint-ar'],
			},
		],
	},
	{
		id: 'focuz-ar',
		logo: focuzArLogo,
		company: 'Focuz AR',
		website: 'https://www.focuzar.com',
		location: 'Chennai, India',
		roles: [
			{
				title: 'XR Developer Intern',
				type: 'Full-time',
				start: 'May 2018',
				end: 'Jun 2018',
				summary: [
					'Developed a VR architecture visualization app targeting the Lenovo Mirage Solo VR headset.',
				],
				projects: ['vr-architecture-visualization'],
				certificate: { name: 'Internship Completion Certificate', url: 'https://drive.google.com/file/d/14slPKimp-Pmo7-03GF90lpv1uFO6ex_m/view?usp=sharing' },
			},
		],
	},
];

export const educationData = [
	{
		id: 'amrita',
		logo: amritaLogo,
		school: 'Amrita Vishwa Vidyapeetham',
		website: 'https://www.amrita.edu',
		location: 'Coimbatore, India',
		degree: 'Bachelor of Technology, Computer Science and Engineering',
		grade: 'CGPA 8.87 / 10.0',
		thesis: 'Virtual Reality Locomotion using Oculus Quest Hand Tracking Technology',
		thesisUrl: 'https://drive.google.com/file/d/192Tr0xyf0VZ-t1fR2DG1v0fAXGDa55Ns/view?usp=sharing',
		type: 'Full-time',
		start: 'Jul 2016',
		end: 'Jun 2020',
		summary: [
			'A four-year programme covering the core of computer science and engineering: programming, data structures and algorithms, operating systems, computer networks, databases and software engineering, built on mathematics for computing and hands-on lab work.',
			'It also covered artificial intelligence, neural networks, digital image processing and computer vision, along with cybersecurity and cloud computing, laying an early foundation for my work in AI.',
		],
		projectGroups: [
			{
				title: 'Projects',
				projects: [
					'vr-locomotion-hand-tracking',
					'gesture-recognition-glove',
					'ar-digital-twin',
					'emergency-search-rescue-drone',
					'pongal-greetings',
				],
			},
		],
	},
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const toMonthIndex = (date) => {
	if (!date) {
		const now = new Date();
		return now.getFullYear() * 12 + now.getMonth();
	}
	const [mon, year] = date.split(' ');
	return Number(year) * 12 + MONTHS.indexOf(mon);
};

// Inclusive month count, formatted like "2 yrs 7 mos".
// Spoken languages. `label` is a plain-word level (Fluent, Intermediate, Basic), with a middle dot
// for extra detail. No CEFR scale except Norwegian's B1, which matches its certificate.
// Don't name a mother tongue (the user's choice).
export const languagesData = [
	{ name: 'English', label: 'Full professional' },
	{
		name: 'Norwegian',
		label: 'Intermediate · B1',
		certificate: { name: 'Norsk B1 certificate (Lingu)', url: 'https://drive.google.com/file/d/14TlGp7sL6qNJ_Kwuff0lJjRn17HDcRtl/view?usp=sharing' },
	},
	{ name: 'Tamil', label: 'Native' },
	{ name: 'Kannada', label: 'Native · Spoken only' },
	{ name: 'Telugu', label: 'Native · Spoken only' },
	{ name: 'Hindi', label: 'Basic' },
];

export const formatDuration = (start, end) => {
	const months = toMonthIndex(end) - toMonthIndex(start) + 1;
	const years = Math.floor(months / 12);
	const rest = months % 12;
	const parts = [];
	if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
	if (rest) parts.push(`${rest} mo${rest > 1 ? 's' : ''}`);
	return parts.join(' ');
};

export const formatRange = (start, end) => `${start} - ${end || 'Present'}`;

// Where a project comes from: one or more roles and/or a degree.
export const findProjectOrigins = (projectId) => {
	const origins = [];
	experienceData.forEach((company) =>
		company.roles.forEach((role) => {
			if (role.projects.includes(projectId)) {
				origins.push({
					anchor: company.id,
					label: `${role.title} · ${company.company}`,
				});
			}
		})
	);
	educationData.forEach((edu) => {
		if (edu.projectGroups.some((group) => group.projects.includes(projectId))) {
			origins.push({ anchor: edu.id, label: edu.school });
		}
	});
	return origins;
};
