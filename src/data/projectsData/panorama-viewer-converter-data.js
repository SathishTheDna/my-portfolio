import panoramaPipeline from '../../images/projects/panorama-viewer-converter/panorama-pipeline.jpg';
import converterApp from '../../images/projects/panorama-viewer-converter/panorama-converter-app.jpg';
import converterReadme from '../../images/projects/panorama-viewer-converter/panorama-converter-readme.webp';
import panoramaCubemap from '../../images/projects/panorama-viewer-converter/panorama-cubemap.jpg';

export const panoramaViewerConverterData = {
	ProjectId: 'panorama-viewer-converter',
	ProjectHeader: {
		title: 'Panorama Viewer and Converter',
		timeline: 'Jun 2026',
		tags: 'Unity, Windows, Python'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Panorama Viewer and Converter',
			img: panoramaPipeline
		},
		{
			id: 2,
			type: 'image',
			title: 'Panorama Converter',
			img: converterApp
		},
		{
			id: 3,
			type: 'image',
			title: 'Panorama Converter Read Me',
			img: converterReadme
		},
		{
			id: 4,
			type: 'image',
			title: 'Cube Map to Panorama',
			img: panoramaCubemap
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'Unity', 'C#', 'Shaders', 'Python', 'ImageMagick', 'NumPy', 'Tkinter', 'PyInstaller'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `Prototype 360° panorama viewer for Visco's Unity-based inspection and maintenance app. It also includes a Windows tool that converts raw cube map captures into optimized panoramas.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Solo project · One-month prototype · Unity viewer · Python and ImageMagick converter · 360° color and depth panoramas`
			},
			{
				id: 2,
				details: `Offshore facilities are often captured as 360° panoramas: photos of the real site taken from positions covering the entire platform. Visco is a Norwegian company that builds digital twin software for the process industry. When I was working there, Visco wanted to show these panoramas in its inspection and maintenance app. Field crews carry this app on tablets and phones, and panoramas let them compare the 3D model with the real site. Working alone, I built a prototype viewer and laid the groundwork for adding panoramas to the app.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Panorama Viewer: Panoramas appear as bubbles at their real capture positions in the 3D facility. Users select a bubble to step into its panorama, and can jump to neighboring panoramas from inside it. An opacity slider fades between the photo and the 3D model to show how well they line up.`
			},
			{
				id: 5,
				details: `2. Depth-Based Occlusion: Each color panorama comes with a matching depth panorama. The viewer uses it to hide the parts of 3D objects that sit behind real surfaces in the photo. This makes the model and the panorama blend correctly.`
			},
			{
				id: 6,
				details: `3. Format and Delivery Research: I compared cube maps with equirectangular panoramas, the flat 2:1 format of a 360° image. I also compared regular and progressive JPEGs. I evaluated each option on file size, memory use, quality and loading speed in Unity. I also studied how Cintoo, a cloud platform for reality-capture data, splits panoramas into tiles at several levels of detail. These findings set the format the converter produces.`
			},
			{
				id: 7,
				details: `4. Panorama Converter: The captures arrived as DDS files (a GPU texture format) holding six cube map faces, each 200–300 MB. I built a drag-and-drop Windows tool that converts them in batches. Color captures become progressive JPEG panoramas, and depth captures become depth images the viewer can read. A precomputed mapping makes each conversion about three times faster. The tool ships as a single .exe with a built-in guide, clear error messages and a full rollback on cancel, so non-technical colleagues can use it safely.`
			},
			{
				id: 8,
				details: `Outcome: A working viewer prototype, a converter tool and a clear plan for the data format and delivery. Visco already had panorama viewing in some products, but not on mobile, web or VR. This research gives it a starting point for bringing panoramas to its digital twin apps on all three.`
			}
		]
	}
}
