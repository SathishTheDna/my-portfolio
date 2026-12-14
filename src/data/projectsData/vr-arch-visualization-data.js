import vrArchVisualization from '../../images/projects/vr-architecture-visualization/vr-architecture.jpg';

export const vrArchVizData = {
	ProjectId: 'vr-architecture-visualization',
	ProjectHeader: {
		title: 'VR Architecture Visualization App',
		timeline: 'May 2018 - Jun 2018',
		tags: 'Unity, VR'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'How the App Works',
			img: vrArchVisualization
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Lenovo Mirage Solo'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A VR app for the Lenovo Mirage Solo headset that lets people walk through an apartment design and furnish it themselves, choosing the furniture, materials and colours.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Internship project at Focuz AR · Standalone VR headset · Interactive interior design · Working demo`
			},
			{
				id: 2,
				details: `Focuz AR is an AR and VR company in Chennai, India. Buyers and designers usually judge an apartment from drawings or renders. During my internship there, I built a VR app that lets them stand inside the apartment instead, on the Lenovo Mirage Solo, a standalone headset that needs no PC.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Walking Through the Apartment: Users move freely through a full-size virtual apartment to get a real sense of its space.`
			},
			{
				id: 5,
				details: `2. Furnishing It: Users pick furniture from a gallery and place it in the rooms.`
			},
			{
				id: 6,
				details: `3. Changing the Look: Users change the textures and colours of surfaces, to try out different styles.`
			}
			,
			{
				id: 7,
				details: `Outcome: A working demo of interior design in VR. The planned next step was saving and sharing designs, so buyers could get feedback from friends or work with interior designers.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
            {
                id: 1,
                name: 'Internship Completion Certificate',
                url: 'https://drive.google.com/file/d/14slPKimp-Pmo7-03GF90lpv1uFO6ex_m/view?usp=sharing'
            }
        ]
	}
}
