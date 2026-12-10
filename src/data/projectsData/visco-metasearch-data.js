import howItWorks from '../../images/projects/visco-metasearch/metasearch-how-it-works.jpg';
import architecture from '../../images/projects/visco-metasearch/metasearch-architecture.jpg';
import ocrResults from '../../images/projects/visco-metasearch/metasearch-ocr-results.jpg';

export const viscoMetaSearchData = {
	ProjectId: 'visco-metasearch',
	ProjectHeader: {
		title: 'Visco MetaSearch',
		timeline: 'Oct 2026 - Present',
		tags: 'Windows Desktop, OCR, AI'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'How It Works',
			img: howItWorks
		},
		{
			id: 2,
			type: 'image',
			title: 'Architecture',
			img: architecture
		},
		{
			id: 3,
			type: 'image',
			title: 'OCR Pipeline Results',
			img: ocrResults
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
					'C#', '.NET 10', 'WPF', 'SQLite (FTS5)', 'PaddleOCR (PP-OCRv6)', 'ONNX Runtime', 'TensorRT', 'CUDA',
					'DirectML', 'OpenCV', 'PDFium', 'Python', 'Model Context Protocol (MCP)', 'xUnit', 'Claude Code', 'GitHub Copilot'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `Visco MetaSearch turns folders of unsearchable project files into instant answers. It searches inside every file, whether the text is typed or part of an image, such as a scanned drawing, a photo or a 360° panorama. Built-in viewers open each result at the exact spot, with no switching between programs. A folder is indexed once and shared with the whole team. It runs fully offline and never changes a file. It is an internal tool with product potential, so the app itself is not shown here. The images are illustrations.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: My own initiative · Sole developer, end to end · Working app in its first month · Local GPU OCR: an A4 page in under a second · AI assistants connected over MCP · Grew from an internal tool into a product pitch`
			},
			{
				id: 2,
				details: `Visco is a Norwegian company that builds digital twin software for the oil and gas industry. When I was working there, bringing an existing (brownfield) facility into the digital twin started with enrichment. Every part of the 3D model must be linked to the right equipment tag and its data. The tagging team did this by hand, searching thousands of mixed client files.`
			},
			{
				id: 3,
				details: `The Challenge: The files are drawings, scans, spreadsheets, documents and 360° photos. One tag can be written several ways, such as 20-PT-1001 or 20PT1001. Many files are scans, which ordinary search can't read. Each file type also needs its own program to open. Finding information took more time than using it.`
			},
			{
				id: 4,
				details: `What I did:`
			},
			{
				id: 5,
				details: `1. Understanding the Problem, Bringing the Effort Together: First, I learned how enrichment works and where the team's time goes. Several people were working on separate pieces of enrichment automation. I brought them together and documented what each of them was doing. Then I worked out which problem would save the team the most time if solved first: finding information across client files. Visco MetaSearch is my answer to it.`
			},
			{
				id: 6,
				details: `2. Building the App: In its first month, I took the app from idea to a working tool. You index a folder once, then search every file in it in under a second. Built-in viewers open PDFs, images, Word, Excel and panoramas at the match, so there is no switching between programs. A whole list of tags can be searched at once into an Excel report.`
			},
			{
				id: 7,
				details: `3. Search and Index Design: The index is a SQLite full-text database stored inside the project folder, so it travels with the files. One person builds a network folder's index and publishes it. Colleagues download a local copy, so search stays fast even over a slow network. "Similar" search scores other spellings and OCR misreads, so a tag is found however it was written. I built the app with Claude Code and GitHub Copilot, working from written specs and a step-by-step plan. I made the architecture and design decisions and reviewed every change.`
			},
			{
				id: 8,
				details: `4. Making OCR Several Times More Efficient: Optical character recognition (OCR) reads text off images. Visco already used an OCR pipeline in other apps, and I made it several times faster, more accurate and lighter on memory. I started with a benchmark of over 7,000 hand-checked texts, so every change was measured. Then I profiled the whole path: preparing images on the CPU, moving them to the GPU, memory use on the GPU and copying results back. I modified the PP-OCRv6 models (ONNX) to take 8-bit images and return compact results, so far less data crosses to and from the GPU. On a laptop, an A4 page now takes under a second and a 221 MB 360° panorama under 10 seconds. One instance of each model needs under 1.5 GB of GPU memory on NVIDIA TensorRT, and the OCR also runs on CUDA, DirectML or the CPU.`
			},
			{
				id: 9,
				details: `5. AI on Top, Safely: I added a Model Context Protocol (MCP) server, so AI assistants such as Claude Desktop can search the projects a user shares and answer in plain language. Results appear as an interactive panel in the chat, and the assistant can show a zoomed-in picture of a match. It is read-only, off by default and logged. Search itself stays exact and repeatable, and AI is an option on top.`
			},
			{
				id: 10,
				details: `Beyond Engineering: Seeing the Industry Need: I saw that the tagging team's problem is the whole industry's problem. I studied how it is solved today: desktop search tools, oil and gas document platforms, data and digital twin platforms, and AI tools for engineering drawings. Each covers a part. None searches a raw folder of client files offline, reads the text inside scans, and opens each result at the spot. Operators handing over brownfield and modification projects face the same folders, and so do engineering contractors working in the field, often offline. So I designed MetaSearch for any file type and any folder, with no upload and no changes to client files.`
			},
			{
				id: 11,
				details: `Outcome: Visco MetaSearch is released to colleagues inside Visco. I presented it to the whole company and pitched it as a product Visco could sell to its clients: from an internal tool to an answer for the industry. Development continues.`
			},
		],
	},
};
