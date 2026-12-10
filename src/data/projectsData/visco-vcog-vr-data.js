import vcogVr1 from '../../images/projects/visco-vcog-vr/vcog-vr-1.jpg';
import vcogVr2 from '../../images/projects/visco-vcog-vr/vcog-vr-2.jpg';
import vcogVr3 from '../../images/projects/visco-vcog-vr/vcog-vr-3.png';

export const viscoVcogVrData = {
	ProjectId: 'visco-vcog-vr',
	ProjectHeader: {
		title: 'Visco VCog VR',
		timeline: 'Jun 2024 - May 2026',
		tags: 'Unity, VR, Backend'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Visco VCog VR',
			img: vcogVr1
		},
		{
			id: 2,
			type: 'image',
			title: 'Visco VCog VR',
			img: vcogVr2
		},
		{
			id: 3,
			type: 'image',
			title: 'Visco VCog VR',
			img: vcogVr3
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'Unity 6', 'Data-Oriented Technology Stack (DOTS)', 'Netcode for GameObjects', 'Meta Avatars', 'Compute Shaders', 'Meta Quest 3', 'RenderDoc'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `Standalone VR version of Visco's VCog digital twin for the process industry: oil and gas platforms, plants and refineries.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Technical lead and de facto senior developer · Meta Quest 3 · Data-Oriented Technology Stack (DOTS) · 1 to 1.5 million objects per facility · 20 → 72 FPS`
			},
			{
				id: 2,
				details: `Visco is a Norwegian company that builds digital twin software for the process industry. When I was working there, I was the technical lead on VCog VR. A digital twin is a detailed 3D replica of a real facility, such as an offshore oil and gas platform, linked to its engineering and maintenance data. VCog VR runs this twin on a standalone Meta Quest 3 headset, with no PC needed. Planners and field operators can walk through the facility, look up any piece of equipment and plan work before going on site, alone or together.`
			},
			{
				id: 3,
				details: `The Challenge: When I joined Visco in June 2024, the prototype ran at around 20 frames per second (FPS), even with Application SpaceWarp, a Meta technique where the app renders every other frame and the headset generates the rest. VR needs 72 FPS to feel smooth and avoid motion sickness, and each facility has 1 to 1.5 million objects that must stay accurate on mobile hardware.`
			},
			{
				id: 4,
				details: `What I did:`
			},
			{
				id: 5,
				details: `1. Engineering Foundations: Refactored most of the codebase, owned the architecture and data models, introduced cleaner programming patterns and team conventions, and upgraded the project to Unity 6. Acted as the team's de facto senior developer, mentoring two junior developers and guiding how the team built the app.`
			},
			{
				id: 6,
				details: `2. Architecture and Performance: We moved rendering to Unity's Data-Oriented Technology Stack (DOTS), which is built for very large numbers of objects. DOTS is sparsely documented and lacks key optimizations, so I studied frames step by step in RenderDoc, a graphics debugger, and built a custom GPU occlusion culling system with compute shaders that uses a low-resolution depth map to skip objects hidden behind others. Together with batching, instancing, dynamic resolution and optimized shaders, the app now runs at a steady 72 FPS without Application SpaceWarp.`
			},
			{
				id: 7,
				details: `3. Interaction, Tools and Information: Rebuilt the VR interaction system, the UI and the tools engineers use to examine a facility, such as selection, isolation, cutting away surrounding structure, measurement, annotations and saved sessions, all within a single click. We also added equipment information, engineering documents linked to the 3D model, a searchable equipment hierarchy, and 2D and 3D maps.`
			},
			{
				id: 8,
				details: `4. Multiplayer and Backend: We built multiplayer with Netcode for GameObjects and Meta Avatars, so teams in different locations can meet inside the same facility with synchronized tools. I led the backend integration that brings in live data from SAP, the system many industrial companies use to manage assets and maintenance, including equipment details, documents and work orders. On top of it, we added inspection and maintenance planning that works online and offline.`
			},
			{
				id: 9,
				details: `Beyond Engineering: Proposed product and process improvements, such as treating VR as a product with its own roadmap, validating features with customers before building them, keeping a single source of truth for requirements, and moving to quarterly planning with sprints.`
			},
			{
				id: 10,
				details: `Outcome: By May 2026, VCog VR had grown from an early prototype into a stable, feature-rich application that runs smoothly on a standalone headset.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
			{
				id: 1,
				name: 'VCog MetaTwin',
				url: 'https://visco.no/vcog-metatwin/'
			}
		]
	}
}
