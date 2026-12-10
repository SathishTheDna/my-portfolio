import vrShipSimulator1 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-1.png';
import vrShipSimulator2 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-2.png';
import vrShipSimulator3 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-3.png';
import vrShipSimulator4 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-4.png';
import vrShipSimulator5 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-5.png';
import vrShipSimulator6 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-6.png';
import vrShipSimulator7 from '../../images/projects/vr-ship-bridge-simulator/vr-ship-7.png';

export const vrShipSimulatorData = {
	ProjectId: 'vr-ship-and-bridge-simulator',
	ProjectHeader: {
		title: 'VR Ship and Bridge Simulator',
		timeline: 'Nov 2022 - Feb 2023',
		tags: 'Unity, VR, Training'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Bridge Controls',
			img: vrShipSimulator1
		},
        {
			id: 2,
			type: 'image',
			title: 'Steering with Bare Hands',
			img: vrShipSimulator2
		},
        {
			id: 3,
			type: 'image',
			title: 'Crew on the Bridge',
			img: vrShipSimulator7
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Unity Visual Scripting', 'Meta Quest 2', 'Hand Tracking'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A hands-only VR training demo for Sayfr that teaches safe ship navigation on a virtual bridge, guided by animated crew members.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Client demo for Sayfr · Built solo · Meta Quest 2 hand tracking, no controllers · Branching training modules · Animated, lip-synced crew`
			},
			{
				id: 2,
				details: `Mount Visual is a Norwegian studio in Bergen that makes technical animation and interactive apps for industries such as maritime and aquaculture. Training people in safe ship navigation usually happens in person, which is costly and hard to arrange. When I was working there, we proposed a VR bridge simulator to Sayfr to show that this training can be done in VR at much lower cost, and I built it on my own.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Hands-only Bridge Controls: Users operate the ship with their real hands, using the speed lever, the rudder control and the horn, with no controllers needed.`
			},
			{
				id: 5,
				details: `2. Branching Training Modules: I scripted the training with Unity Visual Scripting. Each module branches on the user's choices, and users move on by completing the steps of the safety procedure.`
			},
			{
				id: 6,
				details: `3. Crew That Guides You: I reused full-body, lip-synced avatars from another Mount Visual project and connected them to the training modules, so the crew talks to users and reacts to what they do.`
			},
			{
				id: 7,
				details: `Outcome: A working demo that showed Sayfr how VR can make navigation safety training cheaper and easier to run.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
