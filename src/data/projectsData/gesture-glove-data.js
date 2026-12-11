import gestureGlove1 from '../../images/projects/glove-gesture-recognition/glove-gesture-1.webp';
import gestureGlove2 from '../../images/projects/glove-gesture-recognition/glove-gesture-2.webp';
import gestureGlove3 from '../../images/projects/glove-gesture-recognition/glove-gesture-3.webp';

export const gestureGloveData = {
	ProjectId: 'gesture-recognition-glove',
	ProjectHeader: {
		title: 'Real-time Numerical Gesture Recognition Using MPU9250 Motion Sensor',
		timeline: 'Aug 2019 - May 2020',
		tags: 'AI, IoT, Unity'
	},
	ProjectMedia: [
		{
			id: 1,
			type: 'image',
			title: 'Data Glove',
			img: gestureGlove2
		},
        {
			id: 2,
			type: 'image',
			title: 'System Pipeline',
			img: gestureGlove1
		},
        {
			id: 3,
			type: 'image',
			title: 'Glove in Use',
			img: gestureGlove3
		},
	],
	ProjectInfo: {
		Technologies: [
			{
				title: 'Tools & Technologies',
				techs: [
                    'TensorFlow', 'TensorFlow Lite', 'Neural Networks', 'Unity', 'C#', 'ESP8266 NodeMCU', 'MPU9250 Motion Sensor', 'Arduino'
				],
			},
		],
		ObjectivesHeading: 'Overview',
		ObjectivesDetails: `A low-cost data glove that recognises number gestures in real time with a neural network, at 98.41% accuracy and 2 ms per prediction. Published as a conference paper.`,
		ProjectDetailsHeading: 'Project Details',
		ProjectDetails: [
			{
				id: 1,
				details: `At a Glance: Published research (Springer) · Team of three · Neural network on motion-sensor data · 98.41% accuracy · 2 ms inference · Low-cost IoT glove`
			},
			{
				id: 2,
				details: `Hand gesture recognition usually relies on cameras or depth sensors, which are expensive and sensitive to lighting and surroundings. At Amrita University, our team of three proposed a cheaper alternative: a glove with a single motion sensor, with the main focus on recognising number gestures in real time.`
			},
			{
				id: 3,
				details: `What I did:`
			},
			{
				id: 4,
				details: `1. The Glove (IoT): We built the glove around an MPU9250 motion sensor on the back of the hand, which measures movement (accelerometer) and rotation (gyroscope). An ESP8266 NodeMCU board reads the sensor and streams the data to a PC, and a small switch on the finger marks when a gesture starts and ends.`
			},
			{
				id: 5,
				details: `2. Choosing the Model (AI): We collected gesture data with the glove and compared several machine learning and neural network models on it. I led the choice and training of the final neural network, tuning it for both accuracy and speed.`
			},
			{
				id: 6,
				details: `3. Real-time Inference: I converted the trained model to TensorFlow Lite, a lightweight format for running models on devices, and ran it inside a Unity app for Windows using the TensorFlow Lite C API. Each reading is cleaned up, turned into features and passed to the model, which predicts the gesture in about 2 ms.`
			},
			{
				id: 7,
				details: `4. A Game to Prove It: We built a small car lane-changing game in Unity, controlled by number gestures, to show the glove working live.`
			},
			{
				id: 8,
				details: `Outcome: We published the work at the International Conference on Intelligent Computing, Information and Control Systems (Springer, 2021), with a best accuracy of 98.41%. I later used the same approach, a TensorFlow Lite model running inside Unity, for my hands-only VR locomotion system.`
			},
			{
				id: 9,
				details: `Publication: Bommannan, S. R., Vineeth, C., Uma Hema Sri, M., Sri Vidya, B., and Vidhya, S. (2021). Real-Time Numerical Gesture Recognition Using MPU9250 Motion Sensor. In Proceedings of International Conference on Intelligent Computing, Information and Control Systems, Advances in Intelligent Systems and Computing, pp. 39-55. Springer, Singapore. DOI: 10.1007/978-981-15-8443-5_4`
			}
		],
		ExternalLinksHeading: 'Useful Links',
		ExternalLinks: [
            {
                id: 1,
                name: 'Research Publication (Springer)',
                url: 'https://link.springer.com/chapter/10.1007/978-981-15-8443-5_4'
            },
            {
                id: 2,
                name: 'Certificate and Documents',
                url: 'https://drive.google.com/drive/folders/1HVtepCSkabNUFUkSdx7smFGBIIoIpSMe?usp=sharing'
            },
        ]
	}
}
