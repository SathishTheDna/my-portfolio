import vrDevToolkit from '../../images/projects/vr-dev-toolkit/vr-dev-toolkit.jpg';

export const vrDevToolkitData = {
	ProjectId: 'vr-dev-toolkit',
	ProjectHeader: {
		title: 'VR Development Toolkit',
		timeline: 'May 2020 - Dec 2020',
		tags: 'Unity, VR, Multiplayer'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'How the Toolkit Works',
			img: vrDevToolkit
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'OpenVR', 'Meta Quest', 'HTC Vive', 'Windows'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `Breach VR's in-house Unity toolkit for building multiplayer VR apps that run on Meta Quest, HTC Vive and Windows from one codebase. I refactored and extended it.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Internal toolkit · Multiplayer · Cross-platform: Meta Quest, HTC Vive and Windows · Base for the studio's VR apps`
			},
			{
				id: 2,
				details: `Breach VR is a Trondheim studio that builds VR and AR apps. So that each new VR app didn't start from scratch, the studio kept its own toolkit for the parts every app needs, such as multiplayer sessions and support for different headsets. With it, the same app could run on Meta Quest, HTC Vive and Windows.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Refactoring: I refactored several of the toolkit's subsystems, making the code cleaner and easier to reuse across projects.`
			},
			{
				id: 5,
				details: `2. New Features: I added features that the studio's projects needed, extending what the toolkit could do.`
			},
			{
				id: 6,
				details: `Outcome: The toolkit became the base for Breach VR projects such as XR Presentation Rooms and VR fire training simulations.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
