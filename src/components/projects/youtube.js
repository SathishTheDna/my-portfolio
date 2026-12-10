// Helpers for the YouTube links stored in the project data,
// e.g. 'https://www.youtube.com/watch?v=ZlqbBMvFOp8?start=872'.

export const getYouTubeId = (url) => {
	const match = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
	return match ? match[1] : null;
};

export const getYouTubeStart = (url) => {
	const match = url.match(/[?&](?:start|t)=(\d+)/);
	return match ? Number(match[1]) : 0;
};

// YouTube's own preview image for a video.
export const getYouTubeThumbnail = (videoId) =>
	`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

export const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com';

// Privacy-enhanced embed that starts playing as soon as it opens.
// enablejsapi lets the player tell this page when playback actually starts.
export const getYouTubeEmbedUrl = (videoId, start = 0) =>
	`${YOUTUBE_EMBED_ORIGIN}/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1` +
	`&origin=${encodeURIComponent(window.location.origin)}` +
	(start ? `&start=${start}` : '');

// Player states YouTube reports: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued.
export const YT_PLAYING = 1;
export const YT_BUFFERING = 3;
