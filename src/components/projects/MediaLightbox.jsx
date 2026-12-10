import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { getYouTubeEmbedUrl, YOUTUBE_EMBED_ORIGIN, YT_BUFFERING, YT_PLAYING } from './youtube';

// YouTube's player takes a moment to load and start, so until the video is
// actually playing the frame shows its thumbnail with a spinner on top.
const VideoPlayer = ({ item }) => {
	const [loaded, setLoaded] = useState(false);
	const iframeRef = useRef(null);
	const stateRef = useRef(null);

	// Listen for the player's state reports and drop the overlay once it plays.
	useEffect(() => {
		const handleMessage = (event) => {
			if (event.origin !== YOUTUBE_EMBED_ORIGIN || event.source !== iframeRef.current?.contentWindow) return;
			let data;
			try {
				data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
			} catch {
				return;
			}
			const state = data?.event === 'onStateChange' ? data.info : data?.info?.playerState;
			if (typeof state !== 'number') return;
			stateRef.current = state;
			// Playing, paused, ended or cued all mean the player is showing something;
			// only "not started" (-1) and buffering keep the overlay up.
			if (state === YT_PLAYING || (state !== -1 && state !== YT_BUFFERING)) setLoaded(true);
		};
		window.addEventListener('message', handleMessage);
		// Never leave the spinner up for good.
		const fallback = setTimeout(() => setLoaded(true), 10000);
		return () => {
			window.removeEventListener('message', handleMessage);
			clearTimeout(fallback);
			clearTimeout(blockedTimerRef.current);
		};
	}, []);

	const blockedTimerRef = useRef(null);
	const handleIframeLoad = () => {
		// Ask the player to start sending its state reports.
		iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: item.videoId }), YOUTUBE_EMBED_ORIGIN);
		// If the video still hasn't started several seconds after the player loads,
		// autoplay was probably blocked: show YouTube's own play button instead of the spinner.
		blockedTimerRef.current = setTimeout(() => {
			if (stateRef.current === null || stateRef.current === -1) setLoaded(true);
		}, 6000);
	};

	return (
		// Largest 16:9 frame that fits within 90% of the width and 85% of the height.
		<div
			className="relative aspect-video rounded-lg overflow-hidden shadow-2xl bg-black"
			style={{ width: 'min(90vw, calc(85vh * 16 / 9))' }}
		>
			<iframe
				src={getYouTubeEmbedUrl(item.videoId, item.start)}
				title={item.title}
				allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
				allowFullScreen
				ref={iframeRef}
				onLoad={handleIframeLoad}
				className="w-full h-full"
			></iframe>

			{!loaded && (
				// Solid black behind the dimmed thumbnail, so YouTube's own loading spinner never shows through.
				<div className="absolute inset-0 bg-black pointer-events-none" role="status" aria-label="Loading video">
					<img src={item.thumbnail} alt="" className="w-full h-full object-cover opacity-60" />
					<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
						<span className="w-12 h-12 rounded-full border-4 border-white/30 border-t-white animate-spin"></span>
						<span className="text-sm text-white/90">Loading video…</span>
					</div>
				</div>
			)}
		</div>
	);
};

// Full-screen viewer for project images and YouTube videos, over a dimmed,
// see-through background. Videos start playing as soon as they open.
// Close with the X button, a click outside the media, or Escape.
// Browse with the arrow buttons or the left/right arrow keys.
const MediaLightbox = ({ items, index, onClose, onPrev, onNext }) => {
	const closeButtonRef = useRef(null);
	const item = items[index];
	const hasMany = items.length > 1;

	useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === 'Escape') onClose();
			if (hasMany && event.key === 'ArrowLeft') onPrev();
			if (hasMany && event.key === 'ArrowRight') onNext();
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [hasMany, onClose, onPrev, onNext]);

	// Stop the page behind from scrolling while the viewer is open.
	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		closeButtonRef.current?.focus();
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, []);

	const stop = (event) => event.stopPropagation();

	return createPortal(
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.2 }}
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
			onClick={onClose}
			role="dialog"
			aria-modal="true"
			aria-label={item.title}
		>
			<button
				ref={closeButtonRef}
				type="button"
				onClick={onClose}
				className="absolute top-4 right-4 p-2 rounded-full text-white bg-white/10 hover:bg-white/25 duration-300"
				aria-label="Close"
			>
				<FiX className="w-7 h-7" />
			</button>

			{hasMany && (
				<button
					type="button"
					onClick={(event) => {
						stop(event);
						onPrev();
					}}
					className="absolute left-2 sm:left-6 z-10 p-2 rounded-full text-white bg-white/10 hover:bg-white/25 duration-300"
					aria-label="Previous"
				>
					<FiChevronLeft className="w-8 h-8" />
				</button>
			)}

			<motion.div
				key={index}
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.25 }}
				onClick={stop}
			>
				{item.type === 'video' ? (
					<VideoPlayer item={item} />
				) : (
					<img
						src={item.img}
						alt={item.title}
						className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
					/>
				)}
			</motion.div>

			{hasMany && (
				<button
					type="button"
					onClick={(event) => {
						stop(event);
						onNext();
					}}
					className="absolute right-2 sm:right-6 z-10 p-2 rounded-full text-white bg-white/10 hover:bg-white/25 duration-300"
					aria-label="Next"
				>
					<FiChevronRight className="w-8 h-8" />
				</button>
			)}

			{hasMany && (
				<p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
					{index + 1} / {items.length}
				</p>
			)}
		</motion.div>,
		document.body
	);
};

export default MediaLightbox;
