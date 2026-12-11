// Skills, grouped by category. Content: the `title` of each item. Ignore `icon` (display only).
// See CONTENT-GUIDE.md at the repository root for where all portfolio content lives.

import { FaAws, FaPython, FaJava, FaReact, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import {
	SiCsharp, SiCplusplus, SiTypescript, SiJavascript, SiVercel, SiOnnx, SiNvidia, SiOpencv,
	SiTensorflow, SiUnity, SiThreedotjs, SiOpengl, SiTailwindcss, SiDotnet, SiWebrtc, SiPostgresql,
	SiSqlite, SiSupabase, SiDocker, SiLinux, SiGithub, SiAnthropic, SiGithubcopilot, SiGoogle,
	SiAframe, SiAzuredevops, SiSubversion, SiJira,
} from 'react-icons/si';
import {
	TbDatabase, TbTopologyStar3, TbBrain, TbVectorTriangle, TbRobot, TbWand, TbPlugConnected,
	TbBrandOpenSource, TbCloudComputing, TbServer, TbDeviceDesktop, TbBrowser, TbBrandWindows,
	TbHexagonLetterCFilled, TbScan, TbCube, TbSparkles, TbPalette, TbBug, TbApi, TbCardboards,
	TbLayoutKanban,
} from 'react-icons/tb';
import { VscAzure } from 'react-icons/vsc';
import { ReactComponent as BabylonIcon } from '../images/skills/babylon.svg';
import { ReactComponent as TortoiseSVNIcon } from '../images/skills/tortoise-svn.svg';
import { ReactComponent as MetaIcon } from '../images/skills/meta.svg';
import { ReactComponent as OpenXRIcon } from '../images/skills/openxr.svg';
import { ReactComponent as ARCoreIcon } from '../images/skills/arcore.svg';
import { ReactComponent as VuforiaIcon } from '../images/skills/vuforia.svg';
import { ReactComponent as WebXRIcon } from '../images/skills/webxr.svg';
import { ReactComponent as AspDotNetIcon } from '../images/skills/aspdotnet.svg';
import { ReactComponent as SQLServerIcon } from '../images/skills/sql-server.svg';
import { ReactComponent as SignalRIcon } from '../images/skills/signalr.svg';
import { ReactComponent as PostmanIcon } from '../images/skills/postman.svg';

// Categories in order of relevance. Items are ordered by strength within each category.
// A category has either data (a flat list) or groups (titled sub-lists).
export const skillsData = [
	{
		id: 'languages',
		title: 'Programming Languages',
		data: [
			{ title: 'C#', icon: <SiCsharp /> },
			{ title: 'C++', icon: <SiCplusplus /> },
			{ title: 'Python', icon: <FaPython /> },
			{ title: 'Java', icon: <FaJava /> },
			{ title: 'C', icon: <TbHexagonLetterCFilled /> },
			{ title: 'TypeScript', icon: <SiTypescript /> },
			{ title: 'JavaScript', icon: <SiJavascript /> },
			{ title: 'SQL', icon: <TbDatabase /> },
			{ title: 'Cypher', icon: <TbTopologyStar3 /> },
		],
	},
	{
		id: 'ai',
		title: 'AI',
		groups: [
			{
				title: 'Building with LLMs',
				data: [
					{ title: 'LLM Integration', icon: <TbBrain /> },
					{ title: 'Vercel AI SDK', icon: <SiVercel /> },
					{ title: 'RAG and Embeddings', icon: <TbVectorTriangle /> },
					{ title: 'AI Agents', icon: <TbRobot /> },
					{ title: 'Agent Skills', icon: <TbWand /> },
					{ title: 'MCP', icon: <TbPlugConnected /> },
					{ title: 'Microsoft Foundry', icon: <VscAzure /> },
				],
			},
			{
				title: 'Models and Inference',
				data: [
					{ title: 'Open-Source Models (Hugging Face)', icon: <TbBrandOpenSource /> },
					{ title: 'Local and Cloud Deployment', icon: <TbCloudComputing /> },
					{ title: 'Ollama', icon: <TbServer /> },
					{ title: 'LM Studio', icon: <TbDeviceDesktop /> },
					{ title: 'WebLLM', icon: <TbBrowser /> },
					{ title: 'ONNX Runtime', icon: <SiOnnx /> },
					{ title: 'TensorFlow Lite', icon: <SiTensorflow /> },
					{ title: 'TensorRT', icon: <SiNvidia /> },
					{ title: 'CUDA', icon: <SiNvidia /> },
					{ title: 'DirectML', icon: <TbBrandWindows /> },
				],
			},
			{
				title: 'Vision',
				data: [
					{ title: 'OCR', icon: <TbScan /> },
					{ title: 'OpenCV', icon: <SiOpencv /> },
				],
			},
		],
	},
	{
		id: 'xr',
		title: 'XR and 3D',
		data: [
			{ title: 'Unity', icon: <SiUnity /> },
			{ title: 'Unity DOTS/ECS', icon: <TbCube /> },
			{ title: 'AI in Unity', icon: <TbSparkles /> },
			{ title: 'Meta Quest', icon: <MetaIcon /> },
			{ title: 'Pico', icon: <TbCardboards /> },
			{ title: 'OpenXR', icon: <OpenXRIcon /> },
			{ title: 'AR Foundation', icon: <SiUnity /> },
			{ title: 'ARCore', icon: <ARCoreIcon /> },
			{ title: 'Vuforia', icon: <VuforiaIcon /> },
			{ title: 'WebXR', icon: <WebXRIcon /> },
			{ title: 'three.js', icon: <SiThreedotjs /> },
			{ title: 'Babylon.js', icon: <BabylonIcon /> },
			{ title: 'A-Frame', icon: <SiAframe /> },
			{ title: 'Shaders and Compute Shaders', icon: <TbPalette /> },
			{ title: 'OpenGL', icon: <SiOpengl /> },
			{ title: 'RenderDoc', icon: <TbBug /> },
		],
	},
	{
		id: 'frontend',
		title: 'Frontend',
		data: [
			{ title: 'React', icon: <FaReact /> },
			{ title: 'Tailwind CSS', icon: <SiTailwindcss /> },
			{ title: 'HTML', icon: <FaHtml5 /> },
			{ title: 'CSS', icon: <FaCss3Alt /> },
		],
	},
	{
		id: 'backend',
		title: 'Backend and Data',
		data: [
			{ title: 'ASP.NET', icon: <AspDotNetIcon /> },
			{ title: 'ASP.NET Web API', icon: <AspDotNetIcon /> },
			{ title: 'WPF', icon: <SiDotnet /> },
			{ title: 'WinForms', icon: <SiDotnet /> },
			{ title: 'REST APIs', icon: <TbApi /> },
			{ title: 'SignalR', icon: <SignalRIcon /> },
			{ title: 'WebRTC', icon: <SiWebrtc /> },
			{ title: 'PostgreSQL', icon: <SiPostgresql /> },
			{ title: 'Neo4j', icon: <TbTopologyStar3 /> },
			{ title: 'SQL Server', icon: <SQLServerIcon /> },
			{ title: 'SQLite', icon: <SiSqlite /> },
			{ title: 'Supabase', icon: <SiSupabase /> },
		],
	},
	{
		id: 'devops',
		title: 'Cloud, DevOps and Tools',
		data: [
			{ title: 'Azure', icon: <VscAzure /> },
			{ title: 'AWS', icon: <FaAws /> },
			{ title: 'Docker', icon: <SiDocker /> },
			{ title: 'Linux', icon: <SiLinux /> },
			{ title: 'Git and GitHub', icon: <SiGithub /> },
			{ title: 'Azure DevOps', icon: <SiAzuredevops /> },
			{ title: 'Subversion (SVN)', icon: <SiSubversion /> },
			{ title: 'TortoiseSVN', icon: <TortoiseSVNIcon /> },
			{ title: 'Jira', icon: <SiJira /> },
			{ title: 'GitHub Projects', icon: <TbLayoutKanban /> },
			{ title: 'Postman', icon: <PostmanIcon /> },
			{ title: 'Claude Code', icon: <SiAnthropic /> },
			{ title: 'GitHub Copilot', icon: <SiGithubcopilot /> },
			{ title: 'Google Antigravity', icon: <SiGoogle /> },
		],
	},
];
