import manomotionAddon from '../../images/projects/manomotion-sdk-add-on-plugins/manomotion-addon-plugins.jpg';

export const manomotionAddonData = {
	ProjectId: 'manomotion-addon-plugins',
	ProjectHeader: {
		title: 'ManoMotion SDK Add-On Plugins',
		timeline: 'May 2019 - Sep 2019',
		tags: 'Unity, AR, SDK'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'ManoMotion SDK Add-On Plugins',
			img: manomotionAddon
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'ManoMotion SDK', 'AR Foundation', 'Vuforia', 'Wikitude'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `Plugins that let the ManoMotion hand-tracking SDK work alongside three popular AR SDKs, AR Foundation, Vuforia and Wikitude, so outside developers can add hand gestures to the AR apps they build with them.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Internship project · SDK-to-SDK integration · AR Foundation, Vuforia and Wikitude · Shared camera feed · Built for outside developers`
			},
			{
				id: 2,
				details: `ManoMotion is a Stockholm company that makes an SDK for tracking hands and recognising gestures in AR and VR apps, using only a phone's regular camera. Many developers build their AR apps on another AR SDK, such as Unity's AR Foundation, Vuforia or Wikitude, which tracks the world around the phone. To add ManoMotion's hand tracking to those apps, both SDKs have to run side by side and share the same camera feed.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. One Plugin per AR SDK: During my internship, I helped build add-on plugins for AR Foundation, Vuforia and Wikitude. Each plugin is the interface between the ManoMotion SDK and that AR SDK: it shares the camera feed between them, so hand tracking and world tracking run together. Developers can add hand gestures without changing how they build their AR app.`
			},
			{
				id: 5,
				details: `2. Built for Developers: I worked closely with ManoMotion's community manager, so the plugins were easy for outside developers to pick up and use.`
			},
			{
				id: 6,
				details: `Outcome: The plugins made the ManoMotion SDK easier to adopt, letting developers use hand tracking with the AR SDK they already knew.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
			{
				id: 1,
				name: 'Internship Completion Certificate',
				url: 'https://drive.google.com/file/d/1QWmCdDqo_--UidhnzJXd9lKji3j1f0vm/view?usp=sharing'
			}
		]
	}
}
