import trollDetector1 from '../../images/projects/ar-troll-detector/itrollheimen-1.png';
import trollDetector2 from '../../images/projects/ar-troll-detector/itrollheimen-2.png';
import trollDetector3 from '../../images/projects/ar-troll-detector/itrollheimen-3.png';

export const arTrollDetectorData = {
	ProjectId: 'ar-troll-detector',
	ProjectHeader: {
		title: 'AR Troll-detector',
		timeline: 'Apr 2022 - Jul 2022',
		tags: 'Unity, AR'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Trolls on the iPad',
			img: trollDetector1
		},
		{
			id: 2,
			type: 'image',
			title: 'Boll and Bøllu in AR',
			img: trollDetector2
		},
		{
			id: 3,
			type: 'image',
			title: 'Families on the Trail',
			img: trollDetector3
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'Unity', 'C#', 'AR Foundation', 'ARKit', 'Unity Visual Scripting', 'Mapbox'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A GPS-based AR adventure on iPad that lets families hunt for trolls while hiking in Trollheimen, guided by two troll storytellers.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Client app for iTrollheimen · Built with Home of the Trolls · iPad · Location-based AR with Mapbox maps`
			},
			{
				id: 2,
				details: `When I was working at Breach VR, a Trondheim studio that builds VR and AR apps, we made the AR Troll-detector for iTrollheimen, in collaboration with Home of the Trolls. Families carry an iPad on the trail through the Trollheimen mountains. As they reach set GPS locations, the app reveals signs of troll activity in AR, and two troll characters, Boll and Bøllu, narrate the adventure. The AR is designed to add to the hike, not take over from it.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Location-based Stories: I scripted the narrated story with Unity Visual Scripting, so each part unfolds when the family reaches the right place on the trail.`
			},
			{
				id: 5,
				details: `2. Maps and Navigation: I integrated Mapbox to show detailed trail maps, so families can find the next troll location.`
			},
			{
				id: 6,
				details: `Outcome: The app turned a hike in Trollheimen into a troll safari, helping families explore the area and its folklore.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
