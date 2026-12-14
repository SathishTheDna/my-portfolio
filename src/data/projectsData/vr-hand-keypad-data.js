import vrHandKeypad1 from '../../images/projects/vr-hand-keypad/vr-hand-keypad-1.png';
import vrHandKeypad3 from '../../images/projects/vr-hand-keypad/vr-hand-keypad-3.webp';

export const vrHandKeypadData = {
	ProjectId: 'vr-hand-keypad',
	ProjectHeader: {
		title: 'VR Hand Keypad',
		timeline: 'Apr 2020 - May 2020',
		tags: 'AI, VR, Unity'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Keypad on the Fingers',
			img: vrHandKeypad1
		},
        {
			id: 2,
			type: 'video',
			title: 'VR Hand Keypad Demo',
			url: 'https://www.youtube.com/watch?v=tIxtW-0DnGU'
		},
        {
			id: 3,
			type: 'image',
			title: 'Model Conversion Pipeline',
			img: vrHandKeypad3
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'Python', 'TensorFlow', 'Keras', 'TensorFlow Lite', 'Neural Networks', 'Unity', 'C#', 'Meta Quest Hand Tracking'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A number keypad on your own fingers in VR: a neural network reads Meta Quest hand-tracking data and detects which key you press, in real time.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: My own idea during my Breach VR internship · Neural network on hand-tracking data · TensorFlow Lite inside Unity · Runs in real time on the headset`
			},
			{
				id: 2,
				details: `Typing in VR usually means pointing a controller at a floating keyboard. Meta Quest's hand tracking made it possible to use bare hands instead. During my internship at Breach VR, I came up with the idea of turning the segments of the fingers, between the joints, into the buttons of a number keypad.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. Choosing the Data: I worked out which of the Quest's hand-tracking data best tells the key presses apart, and recorded examples of every key being pressed.`
			},
			{
				id: 5,
				details: `2. Training the Model: I trained a neural network in Python with TensorFlow and Keras to detect which key is pressed. I tuned it to avoid false presses, so normal hand movement doesn't type anything.`
			},
			{
				id: 6,
				details: `3. Running It on the Headset: I converted the model to TensorFlow Lite, a lightweight format for running models on devices. To run it in Unity, I built the TensorFlow Lite C library myself, with very little documentation to go on. The model then runs inside the VR app in real time, well under a millisecond per prediction in the demo.`
			},
			{
				id: 7,
				details: `Outcome: A working prototype of typing numbers in VR without controllers. The same TensorFlow Lite setup also powered my hands-only VR locomotion system.`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
			{
				id: 1,
				name: 'Internship Completion Certificate',
				url: 'https://drive.google.com/file/d/1DMTig1rJikueTTTvQ2a9tWE3hj_dGfzc/view?usp=sharing'
			}
		]
	}
}
