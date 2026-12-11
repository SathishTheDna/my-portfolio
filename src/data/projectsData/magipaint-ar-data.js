import magipaint1 from '../../images/projects/magipaint-ar/magipaint-1.webp';
import magipaint2 from '../../images/projects/magipaint-ar/magipaint-2.webp';
import magipaint3 from '../../images/projects/magipaint-ar/magipaint-3.webp';

export const magipaintData = {
	ProjectId: 'magipaint-ar',
	ProjectHeader: {
		title: 'MagiPaint AR',
		timeline: 'Feb 2019 - May 2019',
		tags: 'Unity, AR'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'MagiPaint AR',
			img: magipaint1
		},
        {
			id: 2,
			type: 'image',
			title: 'Cube Menu and Brush',
			img: magipaint2
		},
        {
			id: 3,
			type: 'image',
			title: 'Drawing in AR',
			img: magipaint3
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Vuforia', 'Android Studio', 'Android Plugins'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `An Android AR drawing app: draw in 3D around a printed marker, using a six-sided cube as both menu and brush, then save and share your drawings. Built for Ludenso's MagiMask headset.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Part-time role at Ludenso · Android AR app · Vuforia marker tracking · Custom Android plugin · Published on Google Play`
			},
			{
				id: 2,
				details: `Ludenso is an AR company in Oslo that makes the MagiMask, an AR headset: you slot your phone into the front, and special lenses make the view immersive. As a part-time developer there, I built MagiPaint, which turns a printed marker into a canvas for drawing in 3D.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Drawing in 3D: Each stroke is recorded as a series of points in 3D space, relative to the base marker, and joined with line renderers. Drawings stay in place as you move around them.`
			},
			{
				id: 5,
				details: `2. Cube as Menu and Brush: A six-sided cube marker works as the menu, with each face selecting a different option. A virtual brush comes out of the cube to point at exactly where you want to draw.`
			},
			{
				id: 6,
				details: `3. Save, Load and Share: I wrote an Android plugin in Android Studio that saves, loads and shares drawings in a custom file format.`
			},
			{
				id: 7,
				details: `4. Headset Mode: The app works with the phone slotted into the MagiMask. The phone's camera shows the real world, with the drawing placed on top of the marker, and the headset's lenses make it immersive.`
			},
			{
				id: 8,
				details: `Outcome: MagiPaint AR was published on Google Play for Ludenso's users.`
			}
		],
	}
}
