import { useCallback, useContext, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import SingleProjectContext from '../../context/SingleProjectContext';
import MediaLightbox from './MediaLightbox';
import { getYouTubeId, getYouTubeStart, getYouTubeThumbnail } from './youtube';

const ProjectGallery = () => {
	const { singleProjectData } = useContext(SingleProjectContext);
	const [openIndex, setOpenIndex] = useState(null);

	// Images and videos, in page order, as the full-screen viewer shows them.
	const items = singleProjectData.ProjectMedia.map((media) => {
		if (media.type === 'video') {
			const videoId = getYouTubeId(media.url);
			return {
				type: 'video',
				title: media.title,
				videoId,
				start: getYouTubeStart(media.url),
				thumbnail: getYouTubeThumbnail(videoId),
			};
		}
		return { type: 'image', title: media.title, img: media.img };
	});

	const close = useCallback(() => setOpenIndex(null), []);
	const showPrev = useCallback(
		() => setOpenIndex((i) => (i - 1 + items.length) % items.length),
		[items.length]
	);
	const showNext = useCallback(
		() => setOpenIndex((i) => (i + 1) % items.length),
		[items.length]
	);

	return (
		<>
			<div className={`mt-10 grid gap-4 sm:gap-5 ${items.length === 1 ? 'max-w-4xl' : items.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
				{items.map((item, index) => {
					const isVideo = item.type === 'video';
					return (
						// Every image and video sits in the same 16:9 frame, so thumbnails line up on every page.
						<div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900" key={index}>
							<button
								type="button"
								onClick={() => setOpenIndex(index)}
								className={`group relative block w-full h-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 ${isVideo ? 'cursor-pointer' : 'cursor-zoom-in'}`}
								aria-label={isVideo ? `Play ${item.title} video` : `View ${item.title} image full screen`}
							>
								<img
									src={isVideo ? item.thumbnail : item.img}
									className="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]"
									alt={item.title}
								/>
								{isVideo && (
									<span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 duration-300">
										<span className="flex items-center justify-center w-14 h-14 rounded-full bg-white/90 text-slate-900 shadow-lg group-hover:scale-110 duration-300">
											<FiPlay className="w-6 h-6 ml-1" />
										</span>
									</span>
								)}
							</button>
						</div>
					);
				})}
			</div>

			<AnimatePresence>
				{openIndex !== null && (
					<MediaLightbox
						items={items}
						index={openIndex}
						onClose={close}
						onPrev={showPrev}
						onNext={showNext}
					/>
				)}
			</AnimatePresence>
		</>
	);
};

export default ProjectGallery;
