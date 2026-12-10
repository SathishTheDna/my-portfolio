import bridgeScreens from '../../images/projects/seaq-bridge-vr/seaq-bridge-screens.jpg';
import bridgeOverview from '../../images/projects/seaq-bridge-vr/seaq-bridge-overview.jpg';
import bridgeVrControls from '../../images/projects/seaq-bridge-vr/seaq-bridge-vr-controls.jpg';

export const seaqBridgeVrData = {
	ProjectId: 'seaq-bridge-vr',
	ProjectHeader: {
		title: 'Vard Electro SeaQ Bridge VR Viewer',
		timeline: '17 Sep 2026 - 22 Sep 2026',
		tags: 'Unity, VR, Meta Quest'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Bridge Screens',
			img: bridgeScreens
		},
		{
			id: 2,
			type: 'image',
			title: 'VR Controls',
			img: bridgeVrControls
		},
		{
			id: 3,
			type: 'image',
			title: 'Bridge to Side Wing',
			img: bridgeOverview
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'Unity', 'C#', 'Meta Quest 2', 'Meta Quest 3', 'STEP Files', 'Miro'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A standalone VR viewer that lets Vard Electro walk its clients through a new SeaQ ship bridge design before it is built.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Project manager and VR developer · Led a team of four 3D modelers · Delivered in under a week · Built for Meta Quest 2, later upgraded for Meta Quest 3`
			},
			{
				id: 2,
				details: `Visco is a Norwegian company that builds digital twin and XR software. When I was working there, the maritime technology company Vard Electro asked us for a VR version of a new design of its SeaQ integrated ship bridge. They needed it for a client pitch. We met them on a Thursday morning, and the app had to be ready by the following Tuesday morning.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Planning Under Pressure: Vard Electro sent a general arrangement drawing, STEP files (a standard 3D CAD format), textures, photos of the bridge screens and a large library of existing 3D models. Briefing 3D work is harder than briefing code. Each CAD model had to be modified, given the right colors and textures, and aligned correctly in the bridge. Changes are hard to describe in words, so requests usually mean pointing at a model or a photo. With so little time, every request had to be clear the first time. I laid everything out on a Miro board as step-by-step tasks, each with the reference images, models and textures it needed.`
			},
			{
				id: 5,
				details: `2. Leading the Team: I led a team of four 3D modelers and assigned every task myself. STEP files usually arrive with empty placeholders where the equipment should go. Using the general arrangement drawing, I decided which models and textures went where and how the bridge should look. With these decisions made up front, the team could focus on modeling instead of waiting for answers. I owned the deadline and the final delivery.`
			},
			{
				id: 6,
				details: `3. Building for Meta Quest 2: At the same time, I built the Unity app for Meta Quest 2. It runs on the headset alone, with no PC needed, and lets users walk around the full bridge. Quest 2 has limited hardware, so I optimized the lighting and the scene. The goal was a bridge that looks good and keeps a smooth frame rate, which prevents motion sickness.`
			},
			{
				id: 7,
				details: `4. Upgrading for Meta Quest 3: In October 2026, Vard Electro asked us to improve the visuals using the more powerful Meta Quest 3. I upgraded the visuals and optimized the app again, without losing performance.`
			},
			{
				id: 8,
				details: `Outcome: We delivered on time for the client pitch, less than a week after the first meeting. A month later, Vard Electro came back to have the app upgraded for Meta Quest 3. The 3D modeling team appreciated how clear the tasks were, with everything they needed linked on the Miro board. The project also taught me and the team a better way to handle rush requests from clients.`
			}
		]
	}
}
