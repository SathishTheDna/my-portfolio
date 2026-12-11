import hullCleaner1 from '../../images/projects/hull-cleaner/hull-cleaner-1.jpg';
import hullCleaner2 from '../../images/projects/hull-cleaner/hull-cleaner-2.webp';
import hullCleaner3 from '../../images/projects/hull-cleaner/hull-cleaner-3.webp';

export const hullCleanerData = {
	ProjectId: 'hull-cleaning-robot-simulator',
	ProjectHeader: {
		title: 'Ship Hull Cleaning Robot Simulator',
		timeline: 'Jul 2023 - Aug 2023',
		tags: 'Unity, Simulation, macOS'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'How the Simulator Works',
			img: hullCleaner1
		},
		{
			id: 2,
			type: 'image',
			title: 'Robot on the Hull',
			img: hullCleaner2
		},
		{
			id: 3,
			type: 'image',
			title: 'Robot at Work',
			img: hullCleaner3
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Inverse Kinematics', 'Cinemachine', 'macOS'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A macOS simulator, built solo for EcoSubsea, that shows how their robot crawls along a ship's hull underwater and how much of it gets cleaned.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Client app for EcoSubsea · Built solo · macOS · Inverse kinematics and real-time painting in Unity`
			},
			{
				id: 2,
				details: `Mount Visual is a Norwegian studio in Bergen that makes technical animation and interactive apps for industries such as maritime and aquaculture. When I was working there, EcoSubsea, a company that cleans ship hulls underwater with robots, asked for a simulator to show how their robot works on different ships.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Realistic Robot Movement: The robot is a chain of linked modules. I used inverse kinematics (IK), a technique that works out how each joint should bend, so every module stays on the hull and follows its curves as the robot moves.`
			},
			{
				id: 5,
				details: `2. Cleaning in Real Time: As the robot moves, the area it passes over turns from dirty to clean on the hull in real time, so viewers can see how much it has covered. I did this with Paint in 3D, a Unity package for painting on 3D models while the app runs.`
			},
			{
				id: 6,
				details: `3. Several Ships: Users can choose from several ship hulls and watch the robot work on each one, with Cinemachine camera views.`
			},
			{
				id: 7,
				details: `Outcome: I delivered the simulator on my own, giving EcoSubsea a clear way to show clients how their robot cleans different hulls.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
