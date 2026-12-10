import manomotionAddon from '../../images/projects/manomotion-sdk-add-on-plugins/manomotion-addon-plugins.jpg';

export const manomotionAddonData = {
	ProjectId: 'manomotion-addon-plugins',
	ProjectHeader: {
		title: 'ManoMotion SDK add-on plugins',
		timeline: 'May 2019 - Sep 2019',
		tags: 'Unity, AR'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'ManoMotion Add-on Plugins',
			img: manomotionAddon
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'ManoMotion SDK', 'ARFoundation', 'Wikitude', 'Vuforia'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: 'Developed ManoMotion add-on plugins for ARFoundation, Wikitude, and Vuforia SDKs.',
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details:
                    `During my internship at ManoMotion, I contributed to the development of Vuforia, Wikitude, and ARFoundation add-on plugins for the ManoMotion SDK. The ManoMotion SDK enables hand tracking and gesture recognition in AR and VR applications, addressing the challenge of accurately detecting and interpreting hand movements and gestures in real-time. By enhancing user interaction and immersion in AR and VR experiences, the ManoMotion SDK plays a crucial role in advancing the capabilities of interactive digital environments.`    
            },
			{
				id: 2,
				details:
                    `My contribution to the development of add-on plugins aimed to extend the functionality of the ManoMotion SDK, enabling seamless integration with popular AR platforms and empowering developers to create more immersive and interactive AR applications. I collaborated with the community manager at ManoMotion aimed to enhance hand tracking and gesture recognition capabilities in AR and VR applications, facilitating smoother development workflows and accelerating the adoption of advanced interaction features in AR experiences.`
            }
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
