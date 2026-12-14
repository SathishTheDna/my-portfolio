import jarvisArchitecture from '../../images/projects/jarvis/jarvis-architecture.jpg';
import jarvisKnowledgeFlow from '../../images/projects/jarvis/jarvis-knowledge-flow.jpg';

export const jarvisData = {
	ProjectId: 'jarvis',
	ProjectHeader: {
		title: 'Jarvis: Self-Hosted AI Knowledge Platform',
		timeline: 'Jul 2026',
		tags: 'AI, Full-Stack, Web'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Jarvis Architecture',
			img: jarvisArchitecture
		},
		{
			id: 2,
			type: 'image',
			title: 'Live Knowledge Bases',
			img: jarvisKnowledgeFlow
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'Next.js', 'React', 'TypeScript', 'Vercel AI SDK', 'Model Context Protocol (MCP)', 'OpenRouter',
					'Supabase', 'PostgreSQL', 'pgvector', 'Docker', 'SearXNG', 'Tailwind CSS', 'NotebookLM', 'GitHub Copilot'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A self-hosted AI assistant that answers questions from a company's own documents and the web. Company data stays on its own servers, and IT manages role-based access to it from a central dashboard. I built it alone over a weekend.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Solo weekend project · Working prototype · Full-stack web app · Model Context Protocol (MCP) · Retrieval-augmented generation (RAG) · Self-hosted in Docker`
			},
			{
				id: 2,
				details: `Visco is a Norwegian company that builds digital twin software for the process industry. When I joined in 2024, I saw how much knowledge was spread across documents, code and notes. Finding an answer often took longer than the work itself. Microsoft 365 includes a basic Copilot chat. But connecting it to company data means building an agent, and every employee who uses that agent needs an extra paid Copilot license. It also runs on Microsoft's cloud and terms, and many companies are cautious about sharing all their data that way. On my own initiative, I built Jarvis: an AI assistant the company runs itself, which answers from its own knowledge.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Planning and Architecture: Before writing any code, I used NotebookLM to research existing solutions and plan the architecture. I chose the tech stack based on what the app needed to do, code quality and room to scale, and wrote a detailed specification. I then built Jarvis one tested step at a time.`
			},
			{
				id: 5,
				details: `2. AI Chat with Pluggable Tools: The chat streams answers from the AI model as they are written. It is built on the Model Context Protocol (MCP), an open standard for connecting AI to tools and data. Each capability runs as its own MCP server. Adding a new source, such as GitHub or a database, means adding a server, not changing the app. For the AI itself, I chose the Vercel AI SDK, which offers one provider-agnostic API for chat. The model or the AI provider can change without rewriting the app.`
			},
			{
				id: 6,
				details: `3. Live Knowledge Bases: Admins connect existing folders instead of uploading files. Jarvis notices new, edited, renamed and deleted files in real time. It reads PDF, Word, Excel and PowerPoint files and splits them into passages. Each passage is stored as an embedding, a numeric fingerprint of its meaning, in PostgreSQL with pgvector. When someone asks a question, Jarvis finds the most relevant passages and the AI answers from them. This approach is called retrieval-augmented generation (RAG). A second server adds web search through self-hosted SearXNG.`
			},
			{
				id: 7,
				details: `4. Security by Design: Sign-in, user data, files and embeddings all stay in Docker on the company's own servers. Only the AI calls, for chat and embeddings, go to the cloud, through OpenRouter with zero data retention. I used OpenRouter for the prototype because a laptop GPU cannot run a model large enough for good answers, around 30 billion parameters or more. The plan is to replace it with an inference endpoint the company hosts itself, managed by IT, so no data leaves at all. Sign-in requires multi-factor authentication (MFA). New users have no access, and an admin grants each tool one by one. These rules are enforced in both the app and the database, using PostgreSQL Row Level Security. If a check fails, Jarvis denies access rather than allowing it. API keys never reach the browser, and web search refuses requests to internal network addresses.`
			},
			{
				id: 8,
				details: `Built with AI: I built Jarvis quickly with GitHub Copilot in VS Code. I made the architecture, security and design decisions myself, and tested each step before moving on.`
			},
			{
				id: 9,
				details: `Outcome: I presented a working Jarvis to Visco the following Monday. Soon after, I was asked to lay the groundwork for an AI assistant across Visco's product lines. Building Jarvis brought back the excitement for technology I had at university, and I have kept building with AI since.`
			},
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
			{
				id: 1,
				name: 'Jarvis on GitHub',
				url: 'https://github.com/SathishTheDna/jarvis'
			},
			{
				id: 2,
				name: 'Slide: Meet Jarvis',
				url: 'https://drive.google.com/file/d/16PphIrpj1MfgCkv_tBpbULtSGRphi-KG/view?usp=sharing'
			},
			{
				id: 3,
				name: 'Slide: Jarvis Architecture',
				url: 'https://drive.google.com/file/d/1KtjV49P4hwNRss-Hx9JT5HQpQGwtUmu3/view?usp=sharing'
			},
			{
				id: 4,
				name: 'Slide: Beyond Microsoft 365 Copilot',
				url: 'https://drive.google.com/file/d/1sSP7LmcLxo9uTi83PpZDOdAIttDEXNFm/view?usp=sharing'
			}
		]
	}
};
