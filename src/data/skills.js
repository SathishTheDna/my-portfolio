// Skills, grouped by category. Content: the `title` of each item. Ignore `icon` (display only).
// See CONTENT-GUIDE.md at the repository root for where all portfolio content lives.

import { FaAws, FaPython, FaJava, FaReact, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import {
	SiCsharp, SiCplusplus, SiTypescript, SiJavascript, SiVercel, SiOnnx, SiNvidia, SiOpencv,
	SiTensorflow, SiUnity, SiThreedotjs, SiOpengl, SiVulkan, SiTailwindcss, SiDotnet, SiBlazor,
	SiNextdotjs, SiNodedotjs, SiWebrtc, SiMysql, SiPostgresql, SiSqlite, SiSupabase, SiDocker, SiLinux,
	SiGit, SiGithub, SiAnthropic, SiGithubcopilot, SiGoogle, SiAframe, SiAzuredevops, SiSubversion,
	SiSourcetree, SiObsidian, SiPhoton, SiMiro, SiFigma, SiJira, SiBitbucket, SiAndroidstudio, SiMapbox,
} from 'react-icons/si';
import {
	TbDatabase, TbTopologyStar3, TbBrain, TbVectorTriangle, TbRobot, TbPlugConnected, TbSearch,
	TbBrandOpenSource, TbMoodSmile, TbServer, TbDeviceDesktop, TbBrowser, TbBrandWindows, TbRoute,
	TbHexagonLetterCFilled, TbScan, TbCube, TbPalette, TbBug, TbApi, TbCardboards, TbHandStop,
	TbAppWindow, TbBolt, TbSparkles,
} from 'react-icons/tb';
import { VscAzure } from 'react-icons/vsc';
import { ReactComponent as BabylonIcon } from '../images/skills/babylon.svg';
import { ReactComponent as TortoiseSVNIcon } from '../images/skills/tortoise-svn.svg';
import { ReactComponent as MetaIcon } from '../images/skills/meta.svg';
import { ReactComponent as OpenXRIcon } from '../images/skills/openxr.svg';
import { ReactComponent as ARCoreIcon } from '../images/skills/arcore.svg';
import { ReactComponent as VuforiaIcon } from '../images/skills/vuforia.svg';
import { ReactComponent as WebXRIcon } from '../images/skills/webxr.svg';
import { ReactComponent as EighthWallIcon } from '../images/skills/eighthwall.svg';
import { ReactComponent as AspDotNetIcon } from '../images/skills/aspdotnet.svg';
import { ReactComponent as SQLServerIcon } from '../images/skills/sql-server.svg';
import { ReactComponent as SignalRIcon } from '../images/skills/signalr.svg';
import { ReactComponent as PostmanIcon } from '../images/skills/postman.svg';
import { ReactComponent as VisualStudioIcon } from '../images/skills/visual-studio.svg';
import { ReactComponent as VSCodeIcon } from '../images/skills/visual-studio-code.svg';

// Categories in display order. A category has either data (a flat list) or groups (titled sub-lists).
// Mark a skill with `level: 'core'` to highlight it as Core Expertise. Core skills are shown first;
// all other skills are plain chips in the order listed here.
export const skillsData = [
	{
		id: 'languages',
		title: 'Programming Languages',
		data: [
			{ title: 'C#', icon: <SiCsharp />, level: 'core' },
			{ title: 'C++', icon: <SiCplusplus /> },
			{ title: 'Python', icon: <FaPython /> },
			{ title: 'JavaScript', icon: <SiJavascript /> },
			{ title: 'TypeScript', icon: <SiTypescript /> },
			{ title: 'SQL', icon: <TbDatabase /> },
			{ title: 'Cypher', icon: <TbTopologyStar3 /> },
			{ title: 'C', icon: <TbHexagonLetterCFilled /> },
			{ title: 'Java', icon: <FaJava /> },
		],
	},
	{
		id: 'ai',
		title: 'AI & Machine Learning',
		groups: [
			{
				title: 'LLMs & AI Applications',
				data: [
					{ title: 'LLM Integration', icon: <TbBrain />, level: 'core' },
					{ title: 'RAG', icon: <TbSearch /> },
					{ title: 'AI Agents', icon: <TbRobot /> },
					{ title: 'MCP', icon: <TbPlugConnected />, level: 'core' },
					{ title: 'Embeddings', icon: <TbVectorTriangle /> },
					{ title: 'Vector Search', icon: <TbVectorTriangle /> },
					{ title: 'Vercel AI SDK', icon: <SiVercel /> },
				],
			},
			{
				title: 'Models & Platforms',
				data: [
					{ title: 'Hugging Face', icon: <TbMoodSmile />, level: 'core' },
					{ title: 'Open-source LLMs', icon: <TbBrandOpenSource />, level: 'core' },
					{ title: 'Microsoft AI Foundry', icon: <VscAzure /> },
					{ title: 'OpenRouter', icon: <TbRoute />, level: 'core' },
				],
			},
			{
				title: 'Inference & GPU',
				data: [
					{ title: 'WebLLM', icon: <TbBrowser /> },
					{ title: 'Ollama', icon: <TbServer />, level: 'core' },
					{ title: 'LM Studio', icon: <TbDeviceDesktop />, level: 'core' },
					{ title: 'LM Studio Bionic', icon: <TbBolt />, level: 'core' },
					{ title: 'ONNX Runtime', icon: <SiOnnx />, level: 'core' },
					{ title: 'TensorRT', icon: <SiNvidia />, level: 'core' },
					{ title: 'TensorFlow Lite', icon: <SiTensorflow /> },
					{ title: 'CUDA', icon: <SiNvidia /> },
					{ title: 'DirectML', icon: <TbBrandWindows /> },
				],
			},
			{
				title: 'Computer Vision',
				data: [
					{ title: 'OpenCV', icon: <SiOpencv /> },
					{ title: 'OCR', icon: <TbScan />, level: 'core' },
				],
			},
		],
	},
	{
		id: 'appdev',
		title: 'Application Development',
		groups: [
			{
				title: 'Web Development',
				data: [
					{ title: 'React', icon: <FaReact />, level: 'core' },
					{ title: 'ASP.NET Core', icon: <AspDotNetIcon />, level: 'core' },
					{ title: 'Next.js', icon: <SiNextdotjs /> },
					{ title: 'Blazor', icon: <SiBlazor /> },
					{ title: 'HTML', icon: <FaHtml5 />, level: 'core' },
					{ title: 'CSS', icon: <FaCss3Alt />, level: 'core' },
					{ title: 'Tailwind CSS', icon: <SiTailwindcss /> },
					{ title: 'Node.js', icon: <SiNodedotjs /> },
					{ title: 'REST APIs', icon: <TbApi /> },
					{ title: 'SignalR', icon: <SignalRIcon /> },
					{ title: 'WebRTC', icon: <SiWebrtc /> },
				],
			},
			{
				title: 'Desktop Development',
				data: [
					{ title: '.NET', icon: <SiDotnet />, level: 'core' },
					{ title: 'WPF', icon: <SiDotnet /> },
					{ title: 'Windows Forms (WinForms)', icon: <TbAppWindow /> },
				],
			},
		],
	},
	{
		id: 'xr',
		title: 'XR, 3D & Graphics',
		data: [
			{ title: 'Unity', icon: <SiUnity />, level: 'core' },
			{ title: 'Unity DOTS / ECS', icon: <TbCube />, level: 'core' },
			{ title: 'AI in Unity', icon: <TbSparkles />, level: 'core' },
			{ title: 'Meta Quest', icon: <MetaIcon />, level: 'core' },
			{ title: 'OpenXR', icon: <OpenXRIcon />, level: 'core' },
			{ title: 'Shaders', icon: <TbPalette />, level: 'core' },
			{ title: 'Compute Shaders', icon: <TbPalette />, level: 'core' },
			{ title: 'RenderDoc', icon: <TbBug />, level: 'core' },
			{ title: 'OpenGL', icon: <SiOpengl /> },
			{ title: 'Vulkan', icon: <SiVulkan /> },
			{ title: 'Pico', icon: <TbCardboards /> },
			{ title: 'AR Foundation', icon: <SiUnity /> },
			{ title: 'ARCore', icon: <ARCoreIcon /> },
			{ title: 'Vuforia', icon: <VuforiaIcon /> },
			{ title: 'Wikitude', icon: <TbCube /> },
			{ title: '8th Wall', icon: <EighthWallIcon /> },
			{ title: 'WebXR', icon: <WebXRIcon /> },
			{ title: 'Three.js', icon: <SiThreedotjs /> },
			{ title: 'Babylon.js', icon: <BabylonIcon /> },
			{ title: 'A-Frame', icon: <SiAframe /> },
			{ title: 'Photon PUN', icon: <SiPhoton /> },
			{ title: 'Manomotion', icon: <TbHandStop /> },
			{ title: 'Mapbox', icon: <SiMapbox /> },
		],
	},
	{
		id: 'data-cloud',
		title: 'Databases, Cloud & Infrastructure',
		data: [
			{ title: 'Azure', icon: <VscAzure />, level: 'core' },
			{ title: 'Docker', icon: <SiDocker />, level: 'core' },
			{ title: 'Linux', icon: <SiLinux />, level: 'core' },
			{ title: 'SQLite', icon: <SiSqlite />, level: 'core' },
			{ title: 'Supabase', icon: <SiSupabase /> },
			{ title: 'PostgreSQL', icon: <SiPostgresql /> },
			{ title: 'pgvector', icon: <SiPostgresql /> },
			{ title: 'Neo4j', icon: <TbTopologyStar3 /> },
			{ title: 'MySQL', icon: <SiMysql /> },
			{ title: 'SQL Server', icon: <SQLServerIcon /> },
			{ title: 'AWS', icon: <FaAws /> },
		],
	},
	{
		id: 'tools',
		title: 'Development Tools',
		data: [
			{ title: 'Visual Studio', icon: <VisualStudioIcon />, level: 'core' },
			{ title: 'Visual Studio Code', icon: <VSCodeIcon />, level: 'core' },
			{ title: 'Claude Code', icon: <SiAnthropic />, level: 'core' },
			{ title: 'GitHub Copilot', icon: <SiGithubcopilot />, level: 'core' },
			{ title: 'Git', icon: <SiGit />, level: 'core' },
			{ title: 'GitHub', icon: <SiGithub />, level: 'core' },
			{ title: 'Azure DevOps', icon: <SiAzuredevops />, level: 'core' },
			{ title: 'SourceTree', icon: <SiSourcetree />, level: 'core' },
			{ title: 'SVN', icon: <SiSubversion />, level: 'core' },
			{ title: 'SmartSVN', icon: <SiSubversion />, level: 'core' },
			{ title: 'Postman', icon: <PostmanIcon />, level: 'core' },
			{ title: 'Miro', icon: <SiMiro />, level: 'core' },
			{ title: 'Android Studio', icon: <SiAndroidstudio /> },
			{ title: 'Google Antigravity', icon: <SiGoogle /> },
			{ title: 'Bitbucket', icon: <SiBitbucket /> },
			{ title: 'TortoiseSVN', icon: <TortoiseSVNIcon /> },
			{ title: 'Jira', icon: <SiJira /> },
			{ title: 'Figma', icon: <SiFigma /> },
			{ title: 'Obsidian', icon: <SiObsidian /> },
		],
	},
];
