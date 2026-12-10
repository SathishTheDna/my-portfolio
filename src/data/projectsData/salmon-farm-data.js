import salmonFarmShowcase1 from '../../images/projects/salmon-farm-showcase/salmon-1.png';
import salmonFarmShowcase2 from '../../images/projects/salmon-farm-showcase/salmon-2.jpg';
import salmonFarmShowcase3 from '../../images/projects/salmon-farm-showcase/salmon-3.jpg';
import salmonFarmShowcase4 from '../../images/projects/salmon-farm-showcase/salmon-4.jpg';
import salmonFarmShowcase5 from '../../images/projects/salmon-farm-showcase/salmon-5.jpg';
import salmonFarmShowcase6 from '../../images/projects/salmon-farm-showcase/salmon-6.jpg';
import salmonFarmShowcase7 from '../../images/projects/salmon-farm-showcase/salmon-7.jpg';

export const salmonFarmShowcaseData = {
	ProjectId: 'salmon-farm-showcase',
	ProjectHeader: {
		title: 'Salmon Farm Showcase App',
		timeline: 'Oct 2022 - Jun 2023',
		tags: 'Unity, Touch Screen'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Facility Overview',
			img: salmonFarmShowcase1
		},
        {
			id: 2,
			type: 'image',
			title: 'Inside the Facility',
			img: salmonFarmShowcase3
		},
        {
			id: 3,
			type: 'image',
			title: 'Equipment Details',
			img: salmonFarmShowcase2
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Compute Shaders', 'Cinemachine', 'TouchScript'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `An interactive touch-screen app that lets Sterner walk clients through a land-based salmon farm and the equipment inside it.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Client app for Sterner · Touch screen · Interactive 3D facility tour · Fish schools simulated on the GPU`
			},
			{
				id: 2,
				details: `Mount Visual is a Norwegian studio in Bergen that makes technical animation and interactive apps for industries such as maritime and aquaculture. When I was working there, I built this app for Sterner, to present their land-based salmon farm unit and its key equipment to clients.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Facility Overview: The main view shows the whole building in 3D, with pins on the key areas, such as the fish tanks, pumps, particle removal, biofilter, ozone and CO2 removal.`
			},
			{
				id: 5,
				details: `2. Touch Navigation: Tapping a pin moves the camera smoothly into that room, using Cinemachine, and panels show details about each piece of equipment. The app is built for touch screens with TouchScript.`
			},
			{
				id: 6,
				details: `3. Living Fish: I simulated schools of salmon swimming in the tanks using boids, an algorithm where each fish follows a few simple rules so the group moves like a real school. It runs on the GPU with compute shaders, together with particle effects in the water, so the scene stays smooth.`
			},
			{
				id: 7,
				details: `Outcome: The app gave Sterner an interactive way to present a full salmon farm and their equipment to clients.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
