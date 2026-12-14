import vrLocomotion1 from '../../images/projects/hands-only-locomotion-system/locomotion-1.webp';
import vrLocomotion4 from '../../images/projects/hands-only-locomotion-system/locomotion-4.png';
import vrLocomotion5 from '../../images/projects/hands-only-locomotion-system/locomotion-5.png';

export const vrLocomotionData = {
	ProjectId: 'vr-locomotion-hand-tracking',
	ProjectHeader: {
		title: 'Virtual Reality Locomotion using Oculus Quest Hand Tracking Technology',
		timeline: 'Feb 2020 - May 2020',
		tags: 'AI, VR, Unity'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Teleporting by Hand',
			img: vrLocomotion1
		},
        {
			id: 2,
			type: 'image',
			title: 'Dynamic Gesture Recognition',
			img: vrLocomotion4
		},
        {
			id: 3,
			type: 'image',
			title: 'Locomotion Types Covered',
			img: vrLocomotion5
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Python', 'TensorFlow', 'TensorFlow Lite', 'Neural Networks', 'Unity', 'C#', 'Meta Quest Hand Tracking'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `My bachelor's thesis: a complete VR locomotion system controlled only by hand gestures on Meta Quest, with a neural network recognising moving gestures in real time.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Bachelor's thesis · Internship at Breach VR · Static and dynamic hand gestures · Neural network with TensorFlow Lite · Sitting and standing, continuous and teleport`
			},
			{
				id: 2,
				details: `Moving around in VR usually needs controllers, which makes it feel less natural. Meta Quest's hand tracking made it possible to use real hands instead. During my internship at Breach VR, which was also my bachelor's thesis at Amrita University, I set out to build a locomotion system driven only by hand gestures.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Designing the Gestures: I studied many hand gestures and movements to find the most natural one for each way of moving, and refined them over several rounds of user feedback.`
			},
			{
				id: 5,
				details: `2. Recognising Gestures with AI: Static gestures, which are hand poses, are detected from the hand-tracking data. Dynamic gestures, which are movements such as swimming strokes, are recognised by a neural network I trained and ran inside Unity with TensorFlow Lite, in under a millisecond per prediction.`
			},
			{
				id: 6,
				details: `3. A Complete Locomotion System: I built modules for every case: teleportation for jumping between spots, single-hand static gestures for moving while seated, and dynamic gestures to walk, jump, swim and fly while standing. I designed them to avoid false positives, because moving by accident is worse than not moving at all.`
			},
			{
				id: 7,
				details: `Findings: Static gestures worked better than dynamic ones. Teleportation was best for jumping between spots, and single-hand static gestures were best for moving while seated. Dynamic gestures worked, but gave more false positives because of noise in the first Meta Quest's hand tracking.`
			},
			{
				id: 8,
				details: `Outcome: The locomotion modules can be dropped into any VR app and adapted to any headset with hand tracking. The thesis showed that hands-only locomotion is practical, and that it will only get more reliable as hand tracking improves.`
			},
			{
				id: 9,
				details: `Thesis: "Virtual Reality Locomotion using Oculus Quest Hand Tracking Technology", Bachelor of Technology in Computer Science and Engineering, Amrita University, June 2020.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
            {
                id: 1,
                name: 'Demo Videos',
                url: 'https://www.youtube.com/playlist?list=PLukur2Itr38hjYYz4604G7Fd1-_hWbd7E'
            },
            {
                id: 2,
                name: 'Thesis Document',
                url: 'https://drive.google.com/file/d/192Tr0xyf0VZ-t1fR2DG1v0fAXGDa55Ns/view?usp=sharing'
            },
            {
                id: 3,
                name: 'Thesis Presentation Slides',
                url: 'https://drive.google.com/file/d/1axVOE93FXMX0g8TGMnzWTQ4URV47VeI-/view?usp=sharing'
            },
            {
                id: 4,
                name: 'Internship Completion Certificate',
                url: 'https://drive.google.com/file/d/1DMTig1rJikueTTTvQ2a9tWE3hj_dGfzc/view?usp=sharing'
            }
        ]
	}
}
