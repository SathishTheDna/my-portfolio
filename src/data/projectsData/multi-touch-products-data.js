import multiTouchProductShowcase1 from '../../images/projects/kongsberg-product-display/product-showcase.jpg';
import multiTouchProductShowcase2 from '../../images/projects/kongsberg-product-display/kongsberg-1.jpeg';

export const multiTouchProductShowcaseData = {
	ProjectId: 'multi-touch-product-showcase',
	ProjectHeader: {
		title: 'Multi-touch Product Showcase with Object Recognition',
		timeline: 'Feb 2023 - May 2023',
		tags: 'Unity, Multi-touch'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'How the Showcase Works',
			img: multiTouchProductShowcase1
		},
        {
			id: 2,
			type: 'image',
			title: 'Object on the Table',
			img: multiTouchProductShowcase2
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'TUIO', 'TouchScript'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A product showcase app for Kongsberg Digital's conference stands, built for a 55" touch table with multi-touch and object recognition support.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Client app for Kongsberg Digital · 55" touch table · Multi-touch and object recognition · Built on my Multi-touch Input Toolkit`
			},
			{
				id: 2,
				details: `Mount Visual is a Norwegian studio in Bergen that makes technical animation and interactive apps for industries such as maritime and aquaculture. When I was working there, Kongsberg Digital wanted visitors at their conference stands to explore their products on a large touch table. The table, a Scape Lab from Interactive Scape, recognises both fingers and tagged objects placed on it.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Multi-touch UI: Visitors browse the products with touch gestures, and several people can use the table at the same time.`
			},
			{
				id: 5,
				details: `2. Object Recognition: Placing a tagged object on the table brings up the matching product.`
			},
			{
				id: 6,
				details: `3. Built on the Toolkit: The app gets its touch and object input through my Multi-touch Input Toolkit for Unity, which uses TUIO and TouchScript.`
			},
			{
				id: 7,
				details: `Outcome: Kongsberg Digital used the app to showcase their products at conferences.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
