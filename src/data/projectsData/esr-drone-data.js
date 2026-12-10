import esrDrone1 from '../../images/projects/emergency-rescue-drone/drone-1.png';
import esrDrone2 from '../../images/projects/emergency-rescue-drone/drone-2.png';
import esrDrone3 from '../../images/projects/emergency-rescue-drone/drone-3.png';

export const emergencySearchDroneData = {
	ProjectId: 'emergency-search-rescue-drone',
	ProjectHeader: {
		title: 'Emergency Search and Rescue Drone',
		timeline: '2018 - 2019',
		tags: 'IoT, Drones'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'The Hexacopter',
			img: esrDrone3
		},
        {
			id: 2,
			type: 'video',
			title: 'Project Demo',
			url: 'https://www.youtube.com/watch?v=zR30gRxc1-o?start=125'
		},
        {
			id: 3,
			type: 'image',
			title: 'Raspberry Pi and Flight Controller',
			img: esrDrone2
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Python', 'Raspberry Pi', 'PiHawk Flight Controller', 'Live Video Transmission'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A hexacopter prototype that streams live video from flood zones, so rescuers can find trapped people in places they can't easily reach. Built by a team I led in Cisco's thingQbator programme.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Team lead · Team of four · Cisco thingQbator programme · Raspberry Pi hexacopter · Live video feed`
			},
			{
				id: 2,
				details: `Floods are a common disaster in South India, and rescuers often can't see into hard-to-reach places, such as small rooftops, areas under trees and buildings where people are trapped. Cisco thingQbator is a programme that helps students turn ideas into prototypes and start-ups. In its second cohort at Amrita University, I led a team of four: two software engineering students, an aerospace engineering student and me.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Leading the Team: I led the project from idea to working prototype, bringing software and aerospace skills together.`
			},
			{
				id: 5,
				details: `2. Choosing the Design: We chose a hexacopter over a quadcopter. With six motors, it can keep flying if one fails, and it is more stable, carries more and flies longer, all of which matter over a flood zone.`
			},
			{
				id: 6,
				details: `3. The Build: The drone runs on a Raspberry Pi with a PiHawk flight controller, programmed in Python. An RGB camera and a video transmitter stream live footage to the team on the ground.`
			},
			{
				id: 7,
				details: `Next Steps We Planned: Day-night and thermal cameras, lower video delay, computer vision to detect people automatically, and victim locations tagged on one shared map for first responders and authorities.`
			},
			{
				id: 8,
				details: `Outcome: A working proof of concept, built and presented as part of the thingQbator programme.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
            {
                id: 1,
                name: 'Cisco thingQbator Certificate',
                url: 'https://drive.google.com/drive/folders/1Tarfjzbklv95NnfM1i37UV1w71RnjO0a?usp=sharing'
            }
        ]
	}
}
