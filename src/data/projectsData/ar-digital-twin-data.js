import arDigitalTwin1 from '../../images/projects/ar-digital-twin/ar-digital-twin-1.png';
import arDigitalTwin2 from '../../images/projects/ar-digital-twin/ar-digital-twin-2.png';
import arDigitalTwin3 from '../../images/projects/ar-digital-twin/ar-digital-twin-3.png';

export const arDigitalTwinData = {
	ProjectId: 'ar-digital-twin',
	ProjectHeader: {
		title: 'AR Digital Twin',
		timeline: 'Sep 2019 - Nov 2019',
		tags: 'Unity, AR, IoT'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Live Sensor Data in AR',
			img: arDigitalTwin3
		},
		{
			id: 2,
			type: 'video',
			title: 'AR Digital Twin Demo',
			url: 'https://www.youtube.com/watch?v=L2m9lddwmRQ'
		},
        {
			id: 3,
			type: 'image',
			title: 'Sensor Setup',
			img: arDigitalTwin2
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'ARCore', 'Firebase Realtime Database', 'NodeMCU (ESP8266)', 'Arduino'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A mobile AR app that shows live sensor data on top of a small industrial setup: an end-to-end digital twin, from sensors to the cloud to the phone.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: University team project · IoT course at Amrita University · Sensors → Firebase → Unity AR app · Real-time data`
			},
			{
				id: 2,
				details: `A digital twin is a live digital copy of real equipment, used to monitor how it runs. In our IoT course at Amrita University, our team built a small one. A NodeMCU board read sensors that stood in for industrial equipment: a water tank's fill level (ultrasonic sensor), a boiler's temperature (LM35), and the room's air temperature and humidity (DHT11). It sent the readings to a Firebase Realtime Database in the cloud.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. The AR App: I built the Unity AR app with ARCore. It places 3D models of a water tank and a boiler in the room, with live labels for water level, temperature and humidity next to them.`
			},
			{
				id: 5,
				details: `2. Live Data Link: I connected the app to Firebase, so the labels update in real time as the sensors change, with no refresh needed.`
			},
			{
				id: 6,
				details: `Outcome: A working end-to-end system across hardware, cloud and mobile AR. As a next step, we planned to add predictive maintenance, using the sensor history to warn before equipment fails. It was my first digital twin; today I build digital twin apps for industrial facilities professionally.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
