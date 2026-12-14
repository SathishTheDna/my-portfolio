import manomotionShowcase2 from '../../images/projects/manomotion-internship-demo/manomotion-internship-2.webp';
import manomotionShowcase3 from '../../images/projects/manomotion-internship-demo/manomotion-internship-3.webp';

export const manomotionShowcaseData = {
	ProjectId: 'manomotion-sdk-showcase',
	ProjectHeader: {
		title: 'ManoMotion SDK Showcase App',
		timeline: 'Aug 2019 - Sep 2019',
		tags: 'Unity, Hand Tracking'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Mid-air Keypad',
			img: manomotionShowcase3
		},
        {
			id: 2,
			type: 'video',
			title: 'ManoMotion SDK Showcase Demo',
			url: 'https://www.youtube.com/watch?v=xEA3Lun_tRk'
		},
        {
			id: 3,
			type: 'image',
			title: 'Drag-and-Drop Grid',
			img: manomotionShowcase2
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'ManoMotion SDK', 'Hand Tracking'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A mobile demo app for ManoMotion's hand-tracking SDK: you type and move objects in mid-air with your hand, while the app shows the SDK's live performance.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Internship project · Hand tracking with a regular phone camera · Gesture-driven UI · Live performance stats`
			},
			{
				id: 2,
				details: `ManoMotion is a Stockholm company that makes an SDK for tracking hands and recognising gestures in AR and VR apps, using only a phone's regular camera. During my internship there, this was one of the apps I built to show what the SDK can do.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Mid-air Keypad: A number keypad you press by tapping in the air, using the SDK's click gesture.`
			},
			{
				id: 5,
				details: `2. Drag-and-Drop Grid: A grid of numbered tiles you pick up and move by hand, using the SDK's click-and-drag gesture.`
			},
			{
				id: 6,
				details: `3. Live Performance Stats: The app shows the frame rate and the SDK's processing time for each frame on screen, so viewers can see it runs in real time, at around 60 FPS and about 5 ms per frame in the demo.`
			},
			{
				id: 7,
				details: `Outcome: A hands-on demo of the SDK's gestures and speed on an ordinary phone.`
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
