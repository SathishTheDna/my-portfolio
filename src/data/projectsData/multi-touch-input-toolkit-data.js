import touchInput from '../../images/projects/multi-touch-input-toolkit/tuio-client-package.jpg';
import touchBrowser from '../../images/projects/multi-touch-input-toolkit/multi-touch-browser.jpg';

export const multiTouchInputToolkitData = {
	ProjectId: 'multi-touch-input-toolkit',
	ProjectHeader: {
		title: 'Multi-touch Input Toolkit for Unity',
		timeline: 'Feb 2023 - Dec 2023',
		tags: 'Unity, Multi-touch'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Multi-touch Input Toolkit',
			img: touchInput
		},
		{
			id: 2,
			type: 'image',
			title: 'Web Apps on Touch Screens',
			img: touchBrowser
		}
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'Unity', 'C#', 'C++', 'TUIO', 'TouchScript', 'Vuplex WebViews', 'Mapbox'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A reusable Unity toolkit that makes large multi-touch screens, and the web apps shown on them, work smoothly with touch.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Internal toolkit · Reusable Unity package · TUIO, TouchScript and Vuplex WebViews · Base for the company's multi-touch apps`
			},
			{
				id: 2,
				details: `Mount Visual is a Norwegian studio in Bergen that makes technical animation and interactive apps for industries such as maritime and aquaculture. When I was working there, we built Unity apps for large multi-touch screens, such as touch tables at trade shows. Most of these screens send touches, and the tagged objects placed on them, using TUIO, an open protocol for multi-touch hardware. Unity's UI and Input System don't understand TUIO out of the box, so every app needed a bridge.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. A Reusable Input Package: I built a Unity package that receives TUIO data for both touches and tagged objects, and feeds it into Unity's Input System. Standard Unity UI, such as buttons, scrolling and dragging, then works with touch, and apps can react when an object is placed on the screen. New apps get multi-touch support by adding the package, with no extra input code.`
			},
			{
				id: 5,
				details: `2. Multi-touch Gestures: I connected the package to TouchScript, a gesture library for Unity. This gives apps gestures such as pinch, rotate and swipe, and lets several people use the screen at the same time.`
			},
			{
				id: 6,
				details: `3. Web Apps on the Touch Screen: Building on the package, I led a demo that runs web apps such as Google Maps and Mapbox inside Unity, using Vuplex WebViews (a browser embedded in Unity). On a large screen, touches have to be shared correctly between the Unity app and the web page. I wrote custom TouchScript gestures that decide which touches reach the page, and integrated them with Vuplex. Panning, zooming and tapping on the map then work without glitches.`
			},
			{
				id: 7,
				details: `Outcome: The package became a drop-in base for Mount Visual's multi-touch apps, including a product showcase app for a 55" touch table with multi-touch and object recognition support. The browser demo laid the groundwork for adding web content to future apps.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
