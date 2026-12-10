import arPongalGreetings1 from '../../images/projects/ar-pongal-greetings/pongal-1.png';
import arPongalGreetings2 from '../../images/projects/ar-pongal-greetings/pongal-2.png';
import arPongalGreetings3 from '../../images/projects/ar-pongal-greetings/pongal-3.png';
import arPongalGreetings4 from '../../images/projects/ar-pongal-greetings/pongal-4.png';
import arPongalGreetings5 from '../../images/projects/ar-pongal-greetings/pongal-5.png';

export const arPongalGreetingsData = {
	ProjectId: 'pongal-greetings',
	ProjectHeader: {
		title: 'AR Pongal Greetings',
		timeline: 'Dec 2017 - Jan 2018',
		tags: 'Unity, AR'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Festival Scene in AR',
			img: arPongalGreetings1
		},
        {
			id: 2,
			type: 'video',
			title: 'AR Pongal Greetings Demo',
			url: 'https://www.youtube.com/watch?v=2tIktbYM9Nc'
		},
        {
			id: 3,
			type: 'image',
			title: 'Festival Scene Close-up',
			img: arPongalGreetings3
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Vuforia', 'Android'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `My first AR app: scan any Indian rupee note with a phone, and a 3D Pongal festival scene comes to life on it. Built solo and published on Google Play in 2018.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Solo project · My first AR app · Marker-based AR with Vuforia · Published on Google Play · Led to my XR partnership with Ludenso`
			},
			{
				id: 2,
				details: `Pongal is a harvest festival celebrated in South India. In early 2018, AR was new to most people, and I wanted to show them what it could do, using something everyone carries: a currency note. The app works as an AR greeting card for the festival.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Marker-based AR: I set up Indian rupee notes as Vuforia image targets, so scanning any note anchors the scene on top of it.`
			},
			{
				id: 5,
				details: `2. The Festival Scene: I built a 3D scene with Pongal traditions, such as a kolam (rangoli), a bonfire, a decorated bull, a cart and coconut trees, with fireworks made from particle effects. I used free 3D assets to keep it a fast solo build.`
			},
			{
				id: 6,
				details: `3. Release: I built the app for Android and published it on Google Play.`
			},
			{
				id: 7,
				details: `Outcome: This app started my XR career. Ludenso, an AR company in Oslo, saw it and asked me to become their developer partner. That led to my AR work for Ludenso and ManoMotion, and to my first connection with Norway, where I now live and work.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
