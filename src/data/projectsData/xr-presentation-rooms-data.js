import xrPresentations1 from '../../images/projects/xr-presentations/xr-presentations-1.png';
import xrPresentations2 from '../../images/projects/xr-presentations/xr-presentations-2.png';
import xrPresentations3 from '../../images/projects/xr-presentations/xr-presentations-3.png';
import xrPresentations4 from '../../images/projects/xr-presentations/xr-presentations-4.png';

export const xrPresentationsData = {
	ProjectId: 'xr-presentation-rooms',
	ProjectHeader: {
		title: 'XR Presentation Rooms',
		timeline: 'Jun 2020 - Dec 2021',
		tags: 'Unity, VR, Multiplayer'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Garden Meeting Room',
			img: xrPresentations1
		},
        {
			id: 2,
			type: 'video',
			title: 'XR Presentation Rooms Demo',
			url: 'https://www.youtube.com/watch?v=ZlqbBMvFOp8?start=872'
		},
        {
			id: 3,
			type: 'image',
			title: 'Desert Meeting Room',
			img: xrPresentations2
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Unity', 'C#', 'Photon Unity Networking', 'WebRTC', 'Ant Media Server', 'OpenXR', 'OpenVR', 'Oculus LipSync', 'Meta Quest', 'HTC Vive', 'RenderDoc'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A multiplayer VR meeting app where teams meet, present and work together, whether they join from a VR headset, a PC or a web browser.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Breach VR product · Multiplayer and cross-platform: Meta Quest, HTC Vive, Windows and web browsers · Custom avatars with lip sync · Steady 72 FPS on standalone headsets · Weekly releases`
			},
			{
				id: 2,
				details: `Breach VR is a Trondheim studio that builds VR and AR apps. I worked on XR Presentation Rooms (first called BreachLab) there, with the team and on my own, from development through maintenance. Users book a themed meeting room and invite others with a meeting code. Before the meeting, they upload images, videos, documents and 3D models through a web dashboard. Inside the room, they present on an HD screen, place 3D models and leave sticky notes that are still there in the next session. The app was built on Breach VR's VR Development Toolkit.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Avatar System: I compared third-party avatar systems and, for better performance, built a custom one with a 3D artist. It has many customization options, lip sync with Oculus LipSync, and facial expressions triggered by hand gestures, such as one thumbs-up for happy and two for very happy.`
			},
			{
				id: 5,
				details: `2. Productivity Tools: I built the tools people use in meetings: persistent 3D models, sticky notes, the HD presentation screen and a cloud file browser that presents files directly in the room.`
			},
			{
				id: 6,
				details: `3. Joining from a Browser: Using an Ant Media WebRTC server and Unity's WebRTC package, I made it possible to join meetings from any web browser with video and audio, and to stream meetings out to social platforms.`
			},
			{
				id: 7,
				details: `4. Performance: I kept the app at a steady 72 FPS on standalone headsets, using Unity's Profiler, Memory Profiler and Frame Debugger, RenderDoc, and code optimizations.`
			},
			{
				id: 8,
				details: `5. Weekly Releases: The whole company tested the app in a weekly meeting held inside it. Each week, I prepared the build, gathered feedback after the meeting, fixed bugs and shipped a new build with more features.`
			},
			{
				id: 9,
				details: `Outcome: XR Presentation Rooms became Breach VR's own meeting space for its weekly company meetings, improved week by week from real use.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: []
	}
}
