import magistack1 from '../../images/projects/magistack-ar/stack-1.png';
import magistack2 from '../../images/projects/magistack-ar/stack-2.png';
import magistack3 from '../../images/projects/magistack-ar/stack-3.png';
import magistack4 from '../../images/projects/magistack-ar/stack-4.png';
import magistack5 from '../../images/projects/magistack-ar/stack-5.png';
import magistack6 from '../../images/projects/magistack-ar/stack-6.png';

export const magistackData = {
	ProjectId: 'magistack-ar',
	ProjectHeader: {
		title: 'MagiStack AR',
		timeline: 'Aug 2018 - Jan 2020',
		tags: 'Unity, AR, Hand Tracking'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Three Themed Islands',
			img: magistack1
		},
        {
			id: 2,
			type: 'image',
			title: 'Snow Theme and High Score',
			img: magistack3
		},
        {
			id: 3,
			type: 'image',
			title: 'Desert Theme',
			img: magistack4
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Vuforia', 'ARCore', 'AR Foundation', 'ManoMotion SDK'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `An AR block-stacking game built for Ludenso, later extended with hand-gesture controls together with ManoMotion, who showcased it at CES 2019 (Consumer Electronics Show) and AWE 2019 (Augmented World Expo).`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Built for Ludenso and ManoMotion · Marker-based, then markerless AR · Hand-gesture controls · Showcased at CES and AWE 2019 · Published on Google Play`
			},
			{
				id: 2,
				details: `MagiStack was my first project with Ludenso, the Oslo AR company that contacted me after seeing my AR Pongal Greetings app. You stack moving blocks as high as you can, on a small 3D island placed in the real world.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. The Game: I built the whole game, with three themed islands (snow, desert and water), different block textures, haptic feedback, sound and high scores.`
			},
			{
				id: 5,
				details: `2. From Markers to Any Surface: Version 1 tracked Ludenso's printed markers with Vuforia. I then moved the game to markerless AR with ARCore, so players can place it on any table or floor.`
			},
			{
				id: 6,
				details: `3. Hand Gestures: For version 2, I worked with ManoMotion to add hand-gesture controls using their SDK, which tracks hands with a regular phone camera. Players pinch in the air to place and play the game.`
			},
			{
				id: 7,
				details: `Outcome: ManoMotion used MagiStack to showcase their hand-tracking SDK at two major industry events in 2019: CES, the Consumer Electronics Show in Las Vegas, one of the world's largest technology trade shows, and AWE, the Augmented World Expo, one of the largest conferences for AR and VR.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
            {
                id: 1,
                name: 'AWE 2019 Showcase',
                url: 'https://www.youtube.com/watch?v=dKYBUwtnUVY'
            },
            {
                id: 2,
                name: 'CES 2019 Showcase',
                url: 'https://www.youtube.com/watch?v=xZeq9I6Cw_k'
            },
        ]
	}
}
