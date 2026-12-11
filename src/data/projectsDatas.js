// Registry of all project detail files in projectsData/. Each file exports one project:
// ProjectHeader (title, timeline, tags), ProjectMedia, and ProjectInfo (tools, Overview, details, links).
// See CONTENT-GUIDE.md at the repository root for what each field means.

import { viscoMetaSearchData } from "./projectsData/visco-metasearch-data";
import { seaqBridgeVrData } from "./projectsData/seaq-bridge-vr-data";
import { jarvisData } from "./projectsData/jarvis-data";
import { arDigitalTwinData } from "./projectsData/ar-digital-twin-data";
import { arPongalGreetingsData } from "./projectsData/ar-pongal-greeting-data";
import { emergencySearchDroneData } from "./projectsData/esr-drone-data";
import { gestureGloveData } from "./projectsData/gesture-glove-data";
import { hullCleanerData } from "./projectsData/hull-cleaner-data";
import { arTrollDetectorData } from "./projectsData/ar-troll-detector-data";
import { magipaintData } from "./projectsData/magipaint-ar-data";
import { magistackData } from "./projectsData/magistack-ar-data";
import { manomotionAddonData } from "./projectsData/manomotion-addon-plugins-data";
import { manomotionShowcaseData } from "./projectsData/manomotion-sdk-showcase-data";
import { multiTouchProductShowcaseData } from "./projectsData/multi-touch-products-data";
import { salmonFarmShowcaseData } from "./projectsData/salmon-farm-data";
import { storybitsData } from "./projectsData/storybits-data";
import { multiTouchInputToolkitData } from "./projectsData/multi-touch-input-toolkit-data";
import { vrArchVizData } from "./projectsData/vr-arch-visualization-data";
import { vrDevToolkitData } from "./projectsData/vr-dev-toolkit-data";
import { vrHandKeypadData } from "./projectsData/vr-hand-keypad-data";
import { vrLocomotionData } from "./projectsData/vr-locomotion-data";
import { vrShipSimulatorData } from "./projectsData/vr-ship-simulator-data";
import { xrPresentationsData } from "./projectsData/xr-presentation-rooms-data";
import { viscoVcogVrData } from "./projectsData/visco-vcog-vr-data";
import { panoramaViewerConverterData } from "./projectsData/panorama-viewer-converter-data";

export const projectsData = [
    viscoMetaSearchData,
    seaqBridgeVrData,
	jarvisData,
    panoramaViewerConverterData,
    viscoVcogVrData,
    xrPresentationsData,
    vrShipSimulatorData,
    arTrollDetectorData,
    vrLocomotionData,
    vrHandKeypadData,
    magistackData,
    magipaintData,
    emergencySearchDroneData,
    salmonFarmShowcaseData,
    vrArchVizData,
    multiTouchProductShowcaseData,
    gestureGloveData,
    vrDevToolkitData,
    multiTouchInputToolkitData,
    storybitsData,
    manomotionAddonData,
    manomotionShowcaseData,
    hullCleanerData,
    arPongalGreetingsData,
    arDigitalTwinData
];
