// Project cards, in display order. `id` is the URL slug and links to the matching detail file
// in projectsData/ (its ProjectId) and to Experience/Education. `category` is legacy and not shown on the site.
// See CONTENT-GUIDE.md at the repository root for the full content structure.

import ARDigitalTwin from '../images/projects/ar-digital-twin/ar-digital-twin-3.png';
import ARPongalGreetings from '../images/projects/ar-pongal-greetings/pongal-1.webp';
import Drone from '../images/projects/emergency-rescue-drone/drone-3.webp';
import GloveGesture from '../images/projects/glove-gesture-recognition/glove-gesture-2.webp';
import HandsOnlyLocomotion from '../images/projects/hands-only-locomotion-system/locomotion-1.webp';
import HullCleaner from '../images/projects/hull-cleaner/hull-cleaner-1.jpg';
import Trollheimen from '../images/projects/ar-troll-detector/itrollheimen-2.png';
import KongsbergDisplay from '../images/projects/kongsberg-product-display/product-showcase.jpg';
import MagiPaint from '../images/projects/magipaint-ar/magipaint-2.webp';
import MagiStack from '../images/projects/magistack-ar/stack-3.webp';
import ManomotionInternship from '../images/projects/manomotion-internship-demo/manomotion-internship-1.png';
import ManomotionAddOn from '../images/projects/manomotion-sdk-add-on-plugins/manomotion-addon-plugins.jpg';
import SalmonFarm from '../images/projects/salmon-farm-showcase/salmon-1.webp';
import StoryBits from '../images/projects/storybits/storybits.jpg';
import TuioClient from '../images/projects/multi-touch-input-toolkit/tuio-client-package.jpg';
import VRArchitecture from '../images/projects/vr-architecture-visualization/vr-architecture.jpg';
import VRDevKit from '../images/projects/vr-dev-toolkit/vr-dev-toolkit.jpg';
import VRHandKeypad from '../images/projects/vr-hand-keypad/vr-hand-keypad-1.png';
import ViscoMetaSearch from '../images/projects/visco-metasearch/metasearch-how-it-works.jpg';
import VRShipSimulator from '../images/projects/vr-ship-bridge-simulator/vr-ship-2.webp';
import XRPresentations from '../images/projects/xr-presentations/xr-presentations-2.png';
import ViscoVcogVr from '../images/projects/visco-vcog-vr/vcog-vr-2.webp';
import PanoramaViewerConverter from '../images/projects/panorama-viewer-converter/panorama-pipeline.jpg';
import Jarvis from '../images/projects/jarvis/jarvis-architecture.jpg';
import SeaqBridgeVr from '../images/projects/seaq-bridge-vr/seaq-bridge-screens.jpg';

export const projectsData = [
	{
		id: 'visco-metasearch',
		title: 'Visco MetaSearch',
		category: 'Desktop Application',
		img: ViscoMetaSearch,
	},
	{
		// When declaring id remember that this id will be used to route to the specific project pages.
		// Eg. /projects/xr-presentation-rooms/
		id: 'seaq-bridge-vr',
		title: 'Vard Electro SeaQ Bridge VR Viewer',
		category: 'Unity VR Application',
		img: SeaqBridgeVr,
	},
	{
		id: 'jarvis',
		title: 'Jarvis: Self-Hosted AI Knowledge Platform',
		category: 'AI Application',
		img: Jarvis,
	},
	{
		id: 'panorama-viewer-converter',
		title: 'Panorama Viewer and Converter',
		category: 'Unity Non-XR Application',
		img: PanoramaViewerConverter,
	},
	{
		id: 'visco-vcog-vr',
		title: 'Visco VCog VR',
		category: 'Unity VR Application',
		img: ViscoVcogVr,
	},
	{
		id: 'xr-presentation-rooms', 
		title: 'XR Presentation Rooms',
		category: 'Unity VR Application',
		img: XRPresentations,
	},
	{
		id: 'vr-ship-and-bridge-simulator',
		title: 'VR Ship and Bridge Simulator',
		category: 'Unity VR Application',
		img: VRShipSimulator,
	},
	{
		id: 'ar-troll-detector',
		title: 'AR Troll-detector',
		category: 'Unity AR Application',
		img: Trollheimen,
	},
	{
		id: 'vr-locomotion-hand-tracking',
		title: 'Virtual Reality Locomotion using Oculus Quest Hand Tracking Technology',
		category: 'Unity VR Application',
		img: HandsOnlyLocomotion,
	},
	{
		id: 'vr-hand-keypad',
		title: 'VR Hand Keypad',
		category: 'Unity VR Application',
		img: VRHandKeypad,
	},
	{
		id: 'magistack-ar',
		title: 'MagiStack AR',
		category: 'Unity AR Application',
		img: MagiStack,
	},
	{
		id: 'magipaint-ar',
		title: 'MagiPaint AR',
		category: 'Unity AR Application',
		img: MagiPaint,
	},
	{
		id: 'emergency-search-rescue-drone',
		title: 'Emergency Search and Rescue Drone',
		category: 'IoT Project',
		img: Drone,
	},
	{
		id: 'gesture-recognition-glove',
		title: 'Real-time Numerical Gesture Recognition Using MPU9250 Motion Sensor',
		category: 'Unity Non-XR Application',
		img: GloveGesture,
	},	
	{
		id: 'vr-architecture-visualization',
		title: 'VR Architecture Visualization App',
		category: 'Unity VR Application',
		img: VRArchitecture,
	},
	{
		id: 'multi-touch-product-showcase',
		title: 'Multi-touch Product Showcase with Object Recognition',
		category: 'Unity Non-XR Application',
		img: KongsbergDisplay,
	},
	{
		id: 'salmon-farm-showcase',
		title: 'Salmon Farm Showcase App',
		category: 'Unity Non-XR Application',
		img: SalmonFarm,
	},	
	{
		id: 'vr-dev-toolkit',
		title: 'VR Development Toolkit',
		category: 'Unity VR Application',
		img: VRDevKit,
	},
	{
		id: 'multi-touch-input-toolkit',
		title: 'Multi-touch Input Toolkit for Unity',
		category: 'Unity Non-XR Application',
		img: TuioClient,
	},
	{
		id: 'storybits',
		title: 'Storybits AR',
		category: 'Unity AR Application',
		img: StoryBits,
	},
	{
		id: 'manomotion-addon-plugins',
		title: 'ManoMotion SDK Add-On Plugins',
		category: 'Unity AR Application',
		img: ManomotionAddOn,
	},
	{
		id: 'manomotion-sdk-showcase',
		title: 'ManoMotion SDK Showcase App',
		category: 'Unity AR Application',
		img: ManomotionInternship,
	},
	{
		id: 'hull-cleaning-robot-simulator',
		title: 'Ship Hull Cleaning Robot Simulator',
		category: 'Unity Non-XR Application',
		img: HullCleaner,
	},
	{
		id: 'pongal-greetings',
		title: 'AR Pongal Greetings',
		category: 'Unity AR Application',
		img: ARPongalGreetings,
	},
	{
		id: 'ar-digital-twin',
		title: 'AR Digital Twin',
		category: 'Unity AR Application',
		img: ARDigitalTwin,
	}	
];

/* {
		id: 1,
		title: 'Google Health Platform',
		category: 'Web Application',
		img: WebImage2,
		ProjectHeader: {
			title: 'Project Management UI - From Context',
			publishDate: 'Jul 26, 2021',
			tags: 'UI / Frontend',
		},
	}, */
