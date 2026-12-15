import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FiArrowUpRight, FiExternalLink, FiFileText, FiX } from 'react-icons/fi';

// Certificates, thesis files and slides live on Google Drive, not in this public repo.
// A link to a single Drive file (https://drive.google.com/file/d/<id>/view) opens here,
// in a viewer on top of the page, using Drive's embeddable preview. Any other link
// (GitHub, YouTube, Springer, Drive folders) still opens in a new tab.
const DRIVE_FILE = /^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/;

export const getDriveFileId = (url) => url?.match(DRIVE_FILE)?.[1] || null;

const Viewer = ({ title, fileId, url, onClose }) => {
	const closeRef = useRef(null);
	const [loaded, setLoaded] = useState(false);

	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const previousFocus = document.activeElement;
		closeRef.current?.focus();
		const onKey = (event) => {
			if (event.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', onKey);
			previousFocus?.focus?.();
		};
	}, [onClose]);

	return createPortal(
		<div
			className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
			onClick={onClose}
			role="dialog"
			aria-modal="true"
			aria-label={title}
		>
			<div
				className="flex h-full max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl"
				onClick={(event) => event.stopPropagation()}
			>
				<div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
					<p className="truncate font-medium text-slate-100">{title}</p>
					<div className="flex shrink-0 items-center gap-1">
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
						>
							<FiExternalLink className="h-4 w-4" />
							<span className="hidden sm:inline">Open in Google Drive</span>
						</a>
						<button
							ref={closeRef}
							type="button"
							onClick={onClose}
							aria-label="Close"
							className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
						>
							<FiX className="h-5 w-5" />
						</button>
					</div>
				</div>
				<div className="relative flex-1 bg-slate-950">
					{!loaded && (
						<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400" role="status">
							<span className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white/80"></span>
							<span className="text-sm">Loading document…</span>
						</div>
					)}
					<iframe
						src={`https://drive.google.com/file/d/${fileId}/preview`}
						title={title}
						allow="autoplay"
						onLoad={() => setLoaded(true)}
						className="relative h-full w-full"
					></iframe>
				</div>
			</div>
		</div>,
		document.body
	);
};

// A link that opens Drive files in the viewer and everything else in a new tab.
// `title` names the document in the viewer header.
// `tooltip` (optional) shows on hover, useful when the link is only an icon.
export const DocLink = ({ url, title, className, ariaLabel, tooltip, children }) => {
	const [open, setOpen] = useState(false);
	const fileId = getDriveFileId(url);

	if (!fileId) {
		return (
			<a href={url} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel} title={tooltip} className={className}>
				{children}
			</a>
		);
	}

	return (
		<>
			<a
				href={url}
				onClick={(event) => {
					// Ctrl/Cmd/middle click still opens Drive in a new tab.
					if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
					event.preventDefault();
					setOpen(true);
				}}
				aria-haspopup="dialog"
				aria-label={ariaLabel}
				title={tooltip}
				className={className}
			>
				{children}
			</a>
			{open && <Viewer title={title} fileId={fileId} url={url} onClose={() => setOpen(false)} />}
		</>
	);
};

// Document icon for files that open in the viewer, an outward arrow for links that leave the site.
export const LinkIcon = ({ url, className = '' }) =>
	getDriveFileId(url) ? <FiFileText className={className} /> : <FiArrowUpRight className={className} />;
