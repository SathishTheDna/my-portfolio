import storybitsAR from '../../images/projects/storybits/storybits.jpg';

export const storybitsData = {
	ProjectId: 'storybits',
	ProjectHeader: {
		title: 'Storybits AR',
		timeline: 'Jan 2022 - Mar 2022',
		tags: 'Unity, AR'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'How Storybits AR Works',
			img: storybitsAR
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'AR Foundation', 'Mapbox'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A location-based storytelling app: players follow a story across a real map and solve AR and 2D puzzles at each spot to unlock the next part.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Team project at Breach VR · Location-based AR · Mapbox maps · AR and 2D puzzles`
			},
			{
				id: 2,
				details: `When I was working at Breach VR, a Trondheim studio that builds VR and AR apps, I joined the team already building Storybits AR. The story is spread across real places on a map. Players go to each place, solve a puzzle there and unlock the next part of the story, so they take part in it instead of only reading it.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. The Story Map: I helped build the Mapbox map that shows where each part of the story is hidden and guides players to it.`
			},
			{
				id: 5,
				details: `2. AR and 2D Puzzles: I worked on the puzzles players solve at each location, some in AR and some in 2D, which unlock the hidden stories.`
			},
			{
				id: 6,
				details: `Outcome: My first location-based AR app. A few months later, I built on that experience for the AR Troll-detector.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
